variable "name" {
  description = "Prefix for every resource. Lowercase letters, digits, and hyphens; at most 20 characters."
  type        = string
  default     = "bymorning"
  validation {
    condition     = can(regex("^[a-z][a-z0-9-]{0,19}$", var.name))
    error_message = "name must start with a letter and use at most 20 lowercase letters, digits, and hyphens."
  }
}

variable "image" {
  description = "The Gateway image pinned by digest: ghcr.io/bymorning/bymorning@sha256:... or your ECR mirror of it."
  type        = string
  validation {
    condition     = can(regex("^[^\\s@]+@sha256:[0-9a-f]{64}$", var.image))
    error_message = "image must be pinned by digest (<repository>@sha256:<64 hex>), never by tag alone."
  }
}

variable "hostname" {
  description = "The DNS name people use to reach ByMorning, for example bymorning.example.com. Point it at the load balancer."
  type        = string
  validation {
    condition     = can(regex("^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$", var.hostname))
    error_message = "hostname must be a lowercase DNS name with no scheme, port, or path."
  }
}

variable "certificate_arn" {
  description = "ACM certificate for hostname, in the same Region."
  type        = string
}

variable "vpc_id" {
  description = "The existing VPC to deploy into."
  type        = string
}

variable "service_subnet_ids" {
  description = "Private subnets for the ByMorning task (and the Code Interpreter). They need a route to the AWS service endpoints and your identity provider: a NAT gateway or VPC endpoints."
  type        = list(string)
  validation {
    condition     = length(var.service_subnet_ids) > 0
    error_message = "service_subnet_ids needs at least one subnet."
  }
}

variable "load_balancer_subnet_ids" {
  description = "Subnets for the load balancer, in at least two Availability Zones. Private subnets for an internal load balancer, public ones for an internet-facing one."
  type        = list(string)
  validation {
    condition     = length(var.load_balancer_subnet_ids) >= 2
    error_message = "load_balancer_subnet_ids needs subnets in at least two Availability Zones."
  }
}

variable "database_subnet_ids" {
  description = "Subnets for PostgreSQL, in at least two Availability Zones. Defaults to service_subnet_ids."
  type        = list(string)
  default     = null
}

variable "internal" {
  description = "Whether the load balancer is internal (reachable only from inside your network)."
  type        = bool
  default     = true
}

variable "allowed_cidrs" {
  description = "CIDR ranges allowed to reach the load balancer on ports 80 and 443, for example your VPN or office ranges."
  type        = list(string)
  validation {
    condition     = length(var.allowed_cidrs) > 0 && alltrue([for cidr in var.allowed_cidrs : can(cidrhost(cidr, 0))])
    error_message = "allowed_cidrs needs at least one valid CIDR range."
  }
}

variable "assign_public_ip" {
  description = "Give the task a public IP. Only for subnets that reach the internet through an internet gateway instead of a NAT gateway."
  type        = bool
  default     = false
}

variable "bedrock_model_arns" {
  description = "Amazon Bedrock model and inference-profile ARNs the task may invoke. Wildcards are refused. Empty means no Bedrock access."
  type        = list(string)
  default     = []
  validation {
    condition     = alltrue([for arn in var.bedrock_model_arns : can(regex("^arn:aws(-us-gov)?:bedrock:", arn)) && !strcontains(arn, "*")])
    error_message = "bedrock_model_arns must be explicit Bedrock ARNs without wildcards."
  }
}

variable "code_interpreter" {
  description = "Create a Bedrock AgentCore Code Interpreter with no network access, so Sessions can run code. Check that AgentCore is available in your Region first."
  type        = bool
  default     = false
}

variable "web_search" {
  description = "Create a Bedrock AgentCore Gateway with the AWS Web Search connector and point the AgentCore Web Search plugin at it. Requires code_interpreter, whose installation documents load the plugin, or an installation_config that loads it. Check that AgentCore Web Search is available in your Region first."
  type        = bool
  default     = false
  validation {
    condition     = !var.web_search || var.code_interpreter || var.installation_config != null
    error_message = "web_search requires code_interpreter = true or an installation_config: of the image's installation documents, only the AgentCore ones load the web search plugin."
  }
}

variable "claude_transport" {
  description = "The Bedrock endpoint for Anthropic Messages requests to Claude: \"invoke\" (InvokeModel on bedrock-runtime, the Gateway's default) or \"mantle\" (Bedrock Mantle). Mantle has no FIPS endpoint, and Bedrock model invocation logging does not record its calls. Null leaves BEDROCK_CLAUDE_TRANSPORT unset."
  type        = string
  default     = null
  validation {
    condition     = var.claude_transport == null || contains(["invoke", "mantle"], coalesce(var.claude_transport, "invoke"))
    error_message = "claude_transport must be \"invoke\" or \"mantle\"."
  }
}

variable "oauth_clients" {
  description = "Configured Clients: OAuth clients, such as a native desktop or terminal client, that may ask for API access (scope=api) and then act as the member on the Protocol API. Each id starts with ocl_, is at most 30 characters, and appears once; each redirect URI is absolute, without a fragment. Removing a client withdraws API access from its grants for good. No secrets: the list travels as plain environment."
  type = list(object({
    id            = string
    name          = string
    redirect_uris = list(string)
  }))
  default = []
  validation {
    condition     = alltrue([for client in var.oauth_clients : can(regex("^ocl_[^\\s]{0,26}$", client.id))])
    error_message = "Each oauth_clients id must start with ocl_ and be at most 30 characters, without spaces."
  }
  validation {
    condition     = length(distinct([for client in var.oauth_clients : client.id])) == length(var.oauth_clients)
    error_message = "Each oauth_clients id may appear only once."
  }
  validation {
    condition     = alltrue([for client in var.oauth_clients : trimspace(client.name) != ""])
    error_message = "Each oauth_clients entry needs a name."
  }
  validation {
    condition = alltrue([
      for client in var.oauth_clients : length(client.redirect_uris) > 0 && alltrue([
        for uri in client.redirect_uris : can(regex("^[A-Za-z][A-Za-z0-9+.-]*:[^#\\s]+$", uri))
      ])
    ])
    error_message = "Each oauth_clients entry needs at least one redirect URI, each absolute and without a fragment."
  }
}

variable "vertex" {
  description = "Offer Gemini on Google Vertex AI. project and location are the Google Cloud project and location every Workspace uses. Set audience (the workload identity pool provider) to federate the task role, sts_location (a single Google Cloud region) to exchange at that region's Security Token Service endpoint instead of the global one, and service_account to impersonate a service account. Workspaces may also store service-account keys unless the Installation Policy turns them off. Null offers no Vertex."
  type = object({
    project         = string
    location        = string
    audience        = optional(string)
    sts_location    = optional(string)
    service_account = optional(string)
  })
  default = null
  validation {
    condition     = var.vertex == null || can(regex("^[a-z][a-z0-9-]{4,28}[a-z0-9]$", var.vertex.project))
    error_message = "vertex.project must be a Google Cloud project ID."
  }
  validation {
    condition     = var.vertex == null || can(regex("^(global|us|eu|[a-z]+-[a-z]+[1-9][0-9]*)$", var.vertex.location))
    error_message = "vertex.location must be a Google Cloud location such as us-east4, us, or global."
  }
  validation {
    condition     = try(var.vertex.audience, null) == null || can(regex("^//iam\\.googleapis\\.com/projects/[0-9]+/locations/global/workloadIdentityPools/[a-z0-9-]{4,32}/providers/[a-z0-9-]{4,32}$", var.vertex.audience))
    error_message = "vertex.audience must be a workload identity pool provider: //iam.googleapis.com/projects/<number>/locations/global/workloadIdentityPools/<pool>/providers/<provider>."
  }
  validation {
    condition     = try(var.vertex.service_account, null) == null || (try(var.vertex.audience, null) != null && can(regex("^[a-z][a-z0-9-]{4,28}[a-z0-9]@[a-z][a-z0-9-]{4,28}[a-z0-9]\\.iam\\.gserviceaccount\\.com$", var.vertex.service_account)))
    error_message = "vertex.service_account must be a user-managed service account email, and needs vertex.audience."
  }
  validation {
    condition     = try(var.vertex.sts_location, null) == null || (try(var.vertex.audience, null) != null && can(regex("^[a-z]+-[a-z]+[1-9][0-9]*$", var.vertex.sts_location)))
    error_message = "vertex.sts_location must be a single Google Cloud region such as us-west1, and needs vertex.audience."
  }
}

variable "cui_profile" {
  description = "Load the CUI profile: only the AgentCore Code Interpreter, with no public Session links and no Google plugin. Requires code_interpreter. Pair it with an Installation Policy that admits only Amazon Bedrock."
  type        = bool
  default     = false
  validation {
    condition     = !var.cui_profile || var.code_interpreter
    error_message = "cui_profile requires code_interpreter = true: the CUI profile loads the AgentCore Code Interpreter."
  }
}

variable "installation_config" {
  description = "Your own installation document (JSONC text, for example from jsonencode), instead of one of the image's: which plugins load and with what options. Reference secrets with { env = \"NAME\" }, never inline them. Cannot be combined with cui_profile."
  type        = string
  default     = null
  validation {
    condition     = var.installation_config == null ? true : trimspace(var.installation_config) != ""
    error_message = "installation_config must be null or a non-empty installation document."
  }
  validation {
    condition     = var.installation_config == null || !var.cui_profile
    error_message = "installation_config and cui_profile both choose the installation document; set only one."
  }
}

variable "fips_endpoints" {
  description = "Route S3, KMS, and Bedrock calls to FIPS endpoints. Always on in AWS GovCloud; on by default in US commercial Regions; FIPS endpoints don't exist outside the US."
  type        = bool
  default     = null
}

variable "setup_token" {
  description = "A Setup token you choose. By default the module generates one; read it with `terraform output -raw setup_token`. Pass your own from a secret store; never commit it."
  type        = string
  default     = null
  sensitive   = true
}

variable "login_banner" {
  description = "System use notification people acknowledge before signing in. Empty for none."
  type        = string
  default     = ""
}

variable "task" {
  description = "Task size: cpu in units (1024 = 1 vCPU) and memory in MiB, a valid Fargate combination."
  type = object({
    cpu    = optional(number, 1024)
    memory = optional(number, 2048)
  })
  default = {}
}

variable "database" {
  description = "PostgreSQL 17 sizing and protection."
  type = object({
    instance_class        = optional(string, "db.t4g.small")
    allocated_storage     = optional(number, 20)
    max_allocated_storage = optional(number, 100)
    multi_az              = optional(bool, false)
    backup_retention_days = optional(number, 7)
    deletion_protection   = optional(bool, true)
  })
  default = {}
}

variable "log_retention_days" {
  description = "How long CloudWatch keeps the application logs."
  type        = number
  default     = 90
}
