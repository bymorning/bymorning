# Offline checks of what the module asks AWS for. The aws provider is mocked, so
# no credentials are used and nothing is created.

mock_provider "aws" {
  override_data {
    target = data.aws_caller_identity.current
    values = { account_id = "123456789012" }
  }
  override_data {
    target = data.aws_partition.current
    values = { partition = "aws-us-gov", dns_suffix = "amazonaws.com" }
  }
  override_data {
    target = data.aws_region.current
    values = { region = "us-gov-west-1" }
  }
  override_data {
    target = data.aws_vpc.this
    values = { cidr_block = "10.20.0.0/16" }
  }
  # Arguments that take an ARN are validated, so the mocked ARNs must look like ARNs.
  mock_resource "aws_iam_role" {
    defaults = { arn = "arn:aws-us-gov:iam::123456789012:role/bymorning-mock" }
  }
  mock_resource "aws_kms_key" {
    defaults = { arn = "arn:aws-us-gov:kms:us-gov-west-1:123456789012:key/00000000-0000-4000-8000-000000000000" }
  }
  mock_resource "aws_lb" {
    defaults = { arn = "arn:aws-us-gov:elasticloadbalancing:us-gov-west-1:123456789012:loadbalancer/app/bymorning-alb/0123456789abcdef" }
  }
  mock_resource "aws_lb_target_group" {
    defaults = { arn = "arn:aws-us-gov:elasticloadbalancing:us-gov-west-1:123456789012:targetgroup/bm-mock/0123456789abcdef" }
  }
  mock_resource "aws_secretsmanager_secret" {
    defaults = { arn = "arn:aws-us-gov:secretsmanager:us-gov-west-1:123456789012:secret:bymorning-runtime-AbCdEf" }
  }
  mock_resource "aws_s3_bucket" {
    defaults = { arn = "arn:aws-us-gov:s3:::bymorning-storage-mock", id = "bymorning-storage-mock" }
  }
  mock_resource "aws_bedrockagentcore_gateway" {
    defaults = {
      gateway_arn = "arn:aws-us-gov:bedrock-agentcore:us-gov-west-1:123456789012:gateway/bymorning-web-search-abc123"
      gateway_id  = "bymorning-web-search-abc123"
      gateway_url = "https://bymorning-web-search-abc123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp"
    }
  }
  mock_resource "aws_bedrockagentcore_code_interpreter" {
    defaults = {
      code_interpreter_arn = "arn:aws-us-gov:bedrock-agentcore:us-gov-west-1:123456789012:code-interpreter/bymorning-mock"
      code_interpreter_id  = "bymorning-mock"
    }
  }
}

mock_provider "random" {}
mock_provider "tls" {}

variables {
  image                    = "ghcr.io/bymorning/bymorning@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
  hostname                 = "bymorning.example.com"
  certificate_arn          = "arn:aws-us-gov:acm:us-gov-west-1:123456789012:certificate/00000000-0000-0000-0000-000000000000"
  vpc_id                   = "vpc-0123456789abcdef0"
  service_subnet_ids       = ["subnet-1", "subnet-2"]
  load_balancer_subnet_ids = ["subnet-1", "subnet-2"]
  allowed_cidrs            = ["10.0.0.0/8"]
  bedrock_model_arns       = ["arn:aws-us-gov:bedrock:us-gov-west-1::foundation-model/anthropic.claude-sonnet-4-5-20250929-v1:0"]
}

run "govcloud" {
  command = apply

  assert {
    condition     = output.fips_endpoints == true && aws_lb_listener.https.ssl_policy == "ELBSecurityPolicy-TLS13-1-2-FIPS-2023-04"
    error_message = "GovCloud must use FIPS endpoints and the FIPS TLS policy."
  }
  assert {
    condition = alltrue([
      local.environment.AWS_USE_FIPS_ENDPOINT == "true",
      local.environment.STORAGE_PROVIDER == "s3",
      local.environment.CIPHER_BACKEND == "kms",
      local.environment.APP_ORIGIN == "https://bymorning.example.com",
      local.environment.AWS_REGION == "us-gov-west-1",
      local.environment.TRUSTED_PROXIES == "10.20.0.0/16",
      local.environment.BYMORNING_CONFIG == "/app/bymorning.azure.jsonc",
      !contains(keys(local.environment), "CODE_INTERPRETER_ID"),
      local.environment.WEB_SEARCH_GATEWAY_URL == "off",
      length(aws_bedrockagentcore_gateway.web_search) == 0,
      length([for name in keys(local.environment) : name if startswith(name, "BYMORNING_VERTEX_")]) == 0,
    ])
    error_message = "The task environment binds the image to S3 and KMS with FIPS endpoints, no Code Interpreter, no web search gateway, and no Vertex settings."
  }
  assert {
    # Secrets travel only as container secrets, never as environment.
    condition = alltrue([
      for name in ["DATABASE_URL", "WEB_COOKIE_KEY", "TLS_KEY", "SETUP_TOKEN", "BYMORNING_EVALUATION", "CIPHER_KEY"] :
      !contains(keys(local.environment), name)
    ]) && toset([for s in jsondecode(aws_ecs_task_definition.gateway.container_definitions)[1].secrets : s.name]) == toset(["DATABASE_URL", "WEB_COOKIE_KEY", "TLS_KEY", "SETUP_TOKEN"])
    error_message = "Secrets must reach the task through Secrets Manager only, and evaluation settings never appear."
  }
  assert {
    condition = alltrue([
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[0].command == ["node", "/app/bymorning.mjs", "migrate"],
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[1].dependsOn[0].condition == "SUCCESS",
      aws_ecs_service.gateway.desired_count == 1,
      aws_ecs_service.gateway.deployment_maximum_percent == 100,
      aws_ecs_service.gateway.enable_execute_command == false,
    ])
    error_message = "migrate runs first, and exactly one Gateway task runs with no ECS Exec."
  }
  assert {
    condition = alltrue([
      aws_db_instance.main.storage_encrypted,
      !aws_db_instance.main.publicly_accessible,
      aws_db_instance.main.deletion_protection,
      !aws_db_instance.main.skip_final_snapshot,
      aws_db_instance.main.engine_version == "17",
      strcontains(local.database_url, "sslmode=verify-full"),
    ])
    error_message = "PostgreSQL 17 is encrypted, private, protected from deletion, and verified over TLS."
  }
  assert {
    condition = alltrue([
      aws_s3_bucket_public_access_block.storage.block_public_acls,
      aws_s3_bucket_public_access_block.storage.block_public_policy,
      aws_s3_bucket_public_access_block.storage.ignore_public_acls,
      aws_s3_bucket_public_access_block.storage.restrict_public_buckets,
      strcontains(aws_s3_bucket_policy.storage.policy, "aws:SecureTransport"),
    ])
    error_message = "The bucket is private and refuses requests without TLS."
  }
  assert {
    condition = alltrue([
      aws_lb.main.internal,
      aws_lb.main.drop_invalid_header_fields,
      length(aws_vpc_security_group_ingress_rule.load_balancer) == 2,
    ])
    error_message = "The load balancer is internal by default and admits only allowed_cidrs on 80 and 443."
  }
  assert {
    # No wildcard resources, and the Credential key use is bound to ByMorning's encryption context.
    condition = alltrue([
      for statement in jsondecode(aws_iam_role_policy.task.policy).Statement : !contains(statement.Resource, "*")
      ]) && one([
      for statement in jsondecode(aws_iam_role_policy.task.policy).Statement : statement.Condition
      if statement.Sid == "CredentialKey"
    ]) == { StringEquals = { "kms:EncryptionContext:bymorning" = "cipher" } }
    error_message = "The task role names every resource and scopes the Credential key to its encryption context."
  }
  assert {
    condition     = length(aws_bedrockagentcore_code_interpreter.main) == 0
    error_message = "The Code Interpreter is off by default."
  }
  assert {
    condition = alltrue([
      length(aws_ecs_task_definition.gateway.volume) == 0,
      [for container in jsondecode(aws_ecs_task_definition.gateway.container_definitions) : container.name] == ["migrate", "gateway"],
      !contains(keys(jsondecode(aws_ecs_task_definition.gateway.container_definitions)[1]), "mountPoints"),
    ])
    error_message = "Without installation_config the task has no volume and no configure container."
  }
}

run "govcloud_fips_cannot_be_disabled" {
  command = plan
  variables {
    fips_endpoints = false
  }
  assert {
    condition     = local.fips == true
    error_message = "The Gateway refuses a GovCloud Region without FIPS endpoints, so the module never disables them there."
  }
}

run "commercial_us" {
  command = plan
  override_data {
    target = data.aws_partition.current
    values = { partition = "aws", dns_suffix = "amazonaws.com" }
  }
  override_data {
    target = data.aws_region.current
    values = { region = "us-east-1" }
  }
  variables {
    certificate_arn    = "arn:aws:acm:us-east-1:123456789012:certificate/00000000-0000-0000-0000-000000000000"
    bedrock_model_arns = []
  }
  assert {
    condition     = local.fips == true && local.environment.AWS_USE_FIPS_ENDPOINT == "true"
    error_message = "US commercial Regions default to FIPS endpoints."
  }
  assert {
    condition     = !anytrue([for statement in local.task_statements : startswith(statement.Sid, "Bedrock")])
    error_message = "No Bedrock statements without bedrock_model_arns."
  }
}

run "commercial_outside_us" {
  command = plan
  override_data {
    target = data.aws_partition.current
    values = { partition = "aws", dns_suffix = "amazonaws.com" }
  }
  override_data {
    target = data.aws_region.current
    values = { region = "eu-west-1" }
  }
  variables {
    bedrock_model_arns = []
  }
  assert {
    condition     = local.fips == false && aws_lb_listener.https.ssl_policy == "ELBSecurityPolicy-TLS13-1-2-2021-06"
    error_message = "FIPS endpoints don't exist outside the US, so they are off there by default."
  }
}

run "code_interpreter" {
  command = apply
  variables {
    code_interpreter = true
  }
  assert {
    condition = alltrue([
      length(aws_bedrockagentcore_code_interpreter.main) == 1,
      aws_bedrockagentcore_code_interpreter.main[0].network_configuration[0].network_mode == "VPC",
      local.environment.BYMORNING_CONFIG == "/app/bymorning.jsonc",
      contains(keys(local.environment), "CODE_INTERPRETER_ID"),
      anytrue([for statement in local.task_statements : statement.Sid == "CodeInterpreter"]),
    ])
    error_message = "The Code Interpreter runs in VPC mode, and the task is told about it and may call it."
  }
}

run "web_search" {
  command = apply
  variables {
    code_interpreter = true
    web_search       = true
  }
  assert {
    condition = alltrue([
      aws_bedrockagentcore_gateway.web_search[0].protocol_type == "MCP",
      aws_bedrockagentcore_gateway.web_search[0].authorizer_type == "AWS_IAM",
      aws_bedrockagentcore_gateway_target.web_search[0].name == "web-search-tool",
      aws_bedrockagentcore_gateway_target.web_search[0].target_configuration[0].mcp[0].connector[0].source[0].connector_id == "web-search",
      aws_bedrockagentcore_gateway_target.web_search[0].target_configuration[0].mcp[0].connector[0].source[0].version == "1.3.0",
      aws_bedrockagentcore_gateway_target.web_search[0].target_configuration[0].mcp[0].connector[0].configuration[0].name == "WebSearch",
    ])
    error_message = "The gateway authorizes with AWS_IAM and carries the web-search connector target the plugin calls."
  }
  assert {
    condition = alltrue([
      jsondecode(aws_iam_role.web_search[0].assume_role_policy).Statement[0].Principal.Service == "bedrock-agentcore.amazonaws.com",
      jsondecode(aws_iam_role.web_search[0].assume_role_policy).Statement[0].Condition.StringEquals["aws:SourceAccount"] == "123456789012",
      contains(
        [for statement in jsondecode(aws_iam_role_policy.web_search[0].policy).Statement : statement.Resource[0] if statement.Sid == "InvokeWebSearch"],
        "arn:aws-us-gov:bedrock-agentcore:us-gov-west-1:aws:tool/web-search.v1",
      ),
    ])
    error_message = "Only AgentCore in this account assumes the gateway role, which may run the AWS web search tool."
  }
  assert {
    condition = alltrue([
      local.environment.WEB_SEARCH_GATEWAY_URL == "https://bymorning-web-search-abc123.gateway.bedrock-agentcore.us-gov-west-1.amazonaws.com/mcp",
      [for statement in local.task_statements : statement.Resource if statement.Sid == "WebSearch"] == [
        ["arn:aws-us-gov:bedrock-agentcore:us-gov-west-1:123456789012:gateway/bymorning-web-search-abc123"],
      ],
      [for statement in local.task_statements : statement.Action if statement.Sid == "WebSearch"] == [["bedrock-agentcore:InvokeGateway"]],
    ])
    error_message = "The task is told the gateway's MCP URL and may invoke only that gateway."
  }
}

run "web_search_needs_the_code_interpreter" {
  command = plan
  variables {
    web_search = true
  }
  expect_failures = [var.web_search]
}

run "web_search_with_installation_config" {
  command = plan
  variables {
    web_search          = true
    installation_config = "{ \"plugins\": [{ \"package\": \"@bymorning/plugin-websearch-agentcore\", \"options\": { \"gateway\": { \"env\": \"WEB_SEARCH_GATEWAY_URL\" } } }] }"
  }
  assert {
    condition = alltrue([
      local.environment.BYMORNING_CONFIG == "/config/bymorning.jsonc",
      length(aws_bedrockagentcore_gateway.web_search) == 1,
      !contains(keys(local.environment), "CODE_INTERPRETER_ID"),
    ])
    error_message = "Your own installation document can load the web search plugin without the Code Interpreter."
  }
}

run "claude_transport_unset" {
  command = plan
  assert {
    condition = alltrue([
      !contains(keys(local.environment), "BEDROCK_CLAUDE_TRANSPORT"),
      !contains(keys(local.environment), "OAUTH_CLIENTS"),
    ])
    error_message = "By default the task leaves BEDROCK_CLAUDE_TRANSPORT and OAUTH_CLIENTS unset."
  }
}

run "claude_transport_mantle" {
  command = plan
  variables {
    claude_transport = "mantle"
  }
  assert {
    condition = alltrue([
      local.environment.BEDROCK_CLAUDE_TRANSPORT == "mantle",
      one([
        for statement in jsondecode(aws_iam_role_policy.task.policy).Statement : statement.Action
        if statement.Sid == "BedrockMantle"
      ]) == ["bedrock-mantle:CreateInference", "bedrock-mantle:CountTokens"],
    ])
    error_message = "mantle reaches the task, and the task role may create and count Mantle inferences."
  }
}

run "claude_transport_refused" {
  command = plan
  variables {
    claude_transport = "converse"
  }
  expect_failures = [var.claude_transport]
}

run "oauth_clients" {
  command = plan
  variables {
    oauth_clients = [
      { id = "ocl_terminal", name = "Terminal client", redirect_uris = ["http://127.0.0.1/callback", "http://[::1]/callback"] },
    ]
  }
  assert {
    condition = jsondecode(local.environment.OAUTH_CLIENTS) == [
      { id = "ocl_terminal", name = "Terminal client", redirectUris = ["http://127.0.0.1/callback", "http://[::1]/callback"] },
    ]
    error_message = "Configured Clients reach the task as the JSON array the Gateway reads."
  }
  assert {
    condition     = !contains([for s in jsondecode(aws_ecs_task_definition.gateway.container_definitions)[1].secrets : s.name], "OAUTH_CLIENTS")
    error_message = "Configured Clients hold no secret, so they are plain environment."
  }
}

run "oauth_clients_id_refused" {
  command = plan
  variables {
    oauth_clients = [{ id = "ocl_xxxxxxxxxxxxxxxxxxxxxxxxxxx", name = "Terminal client", redirect_uris = ["http://127.0.0.1/callback"] }]
  }
  expect_failures = [var.oauth_clients]
}

run "oauth_clients_declared_twice" {
  command = plan
  variables {
    oauth_clients = [
      { id = "ocl_terminal", name = "Terminal client", redirect_uris = ["http://127.0.0.1/callback"] },
      { id = "ocl_terminal", name = "Other client", redirect_uris = ["http://127.0.0.1/callback"] },
    ]
  }
  expect_failures = [var.oauth_clients]
}

run "oauth_clients_redirect_refused" {
  command = plan
  variables {
    oauth_clients = [{ id = "ocl_terminal", name = "Terminal client", redirect_uris = ["http://127.0.0.1/callback#done"] }]
  }
  expect_failures = [var.oauth_clients]
}

run "cui_profile" {
  command = plan
  variables {
    code_interpreter = true
    cui_profile      = true
  }
  assert {
    condition     = local.environment.BYMORNING_CONFIG == "/app/bymorning.cui.jsonc"
    error_message = "The CUI profile selects the image's CUI installation document."
  }
}

run "cui_profile_needs_the_code_interpreter" {
  command = plan
  variables {
    cui_profile = true
  }
  expect_failures = [var.cui_profile]
}

run "installation_config" {
  command = apply
  variables {
    code_interpreter    = true
    installation_config = "{ \"plugins\": [\"@bymorning/plugin-google\", \"@bymorning/plugin-slack\"] }"
  }
  assert {
    condition = alltrue([
      local.environment.BYMORNING_CONFIG == "/config/bymorning.jsonc",
      contains(keys(local.environment), "CODE_INTERPRETER_ID"),
      !contains(keys(local.environment), "INSTALLATION_CONFIG"),
    ])
    error_message = "The Gateway reads the supplied document, and is still told about the Code Interpreter."
  }
  assert {
    condition = alltrue([
      [for volume in aws_ecs_task_definition.gateway.volume : volume.name] == ["installation"],
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[1].dependsOn == [
        { containerName = "migrate", condition = "SUCCESS" },
        { containerName = "configure", condition = "SUCCESS" },
      ],
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[1].mountPoints == [
        { sourceVolume = "installation", containerPath = "/config", readOnly = true },
      ],
    ])
    error_message = "The Gateway starts after configure succeeds and mounts the installation volume read-only."
  }
  assert {
    condition = alltrue([
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[2].name == "configure",
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[2].image == var.image,
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[2].essential == false,
      !contains(keys(jsondecode(aws_ecs_task_definition.gateway.container_definitions)[2]), "user"),
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[2].environment == [
        { name = "INSTALLATION_CONFIG", value = var.installation_config },
      ],
      jsondecode(aws_ecs_task_definition.gateway.container_definitions)[2].mountPoints == [
        { sourceVolume = "installation", containerPath = "/config", readOnly = false },
      ],
    ])
    error_message = "configure runs the Gateway image as its runtime user and writes the document to the volume."
  }
}

run "installation_config_excludes_cui_profile" {
  command = plan
  variables {
    code_interpreter    = true
    cui_profile         = true
    installation_config = "{ \"plugins\": [] }"
  }
  expect_failures = [var.installation_config]
}

run "installation_config_cannot_be_blank" {
  command = plan
  variables {
    installation_config = "  "
  }
  expect_failures = [var.installation_config]
}

run "vertex" {
  command = apply
  variables {
    vertex = {
      project         = "acme-vertex"
      location        = "us-east4"
      audience        = "//iam.googleapis.com/projects/123456789012/locations/global/workloadIdentityPools/bymorning/providers/aws-gov"
      sts_location    = "us-west1"
      service_account = "bymorning-vertex@acme-vertex.iam.gserviceaccount.com"
    }
  }
  assert {
    condition = alltrue([
      local.environment.BYMORNING_VERTEX_PROJECT == "acme-vertex",
      local.environment.BYMORNING_VERTEX_LOCATION == "us-east4",
      local.environment.BYMORNING_VERTEX_AUDIENCE == var.vertex.audience,
      local.environment.BYMORNING_VERTEX_STS_LOCATION == "us-west1",
      local.environment.BYMORNING_VERTEX_SERVICE_ACCOUNT == var.vertex.service_account,
      startswith(output.vertex_attribute_condition, "assertion.arn.startsWith('arn:aws-us-gov:sts::123456789012:assumed-role/"),
    ])
    error_message = "Vertex settings reach the task, and the attribute condition names this partition, account and task role."
  }
}

run "vertex_keys_only" {
  command = apply
  variables {
    vertex = { project = "acme-vertex", location = "global" }
  }
  assert {
    condition = alltrue([
      local.environment.BYMORNING_VERTEX_LOCATION == "global",
      !contains(keys(local.environment), "BYMORNING_VERTEX_AUDIENCE"),
      !contains(keys(local.environment), "BYMORNING_VERTEX_STS_LOCATION"),
      !contains(keys(local.environment), "BYMORNING_VERTEX_SERVICE_ACCOUNT"),
    ])
    error_message = "Without an audience the task gets no federation settings."
  }
}

run "vertex_location_refused" {
  command = plan
  variables {
    vertex = { project = "acme-vertex", location = "us-east4.attacker.example" }
  }
  expect_failures = [var.vertex]
}

run "vertex_service_account_needs_audience" {
  command = plan
  variables {
    vertex = {
      project         = "acme-vertex"
      location        = "us-east4"
      service_account = "bymorning-vertex@acme-vertex.iam.gserviceaccount.com"
    }
  }
  expect_failures = [var.vertex]
}

run "vertex_sts_location_needs_audience" {
  command = plan
  variables {
    vertex = { project = "acme-vertex", location = "us", sts_location = "us-west1" }
  }
  expect_failures = [var.vertex]
}

run "vertex_sts_location_must_be_a_region" {
  command = plan
  variables {
    vertex = {
      project      = "acme-vertex"
      location     = "us"
      audience     = "//iam.googleapis.com/projects/123456789012/locations/global/workloadIdentityPools/bymorning/providers/aws-gov"
      sts_location = "us"
    }
  }
  expect_failures = [var.vertex]
}

run "tag_only_image_refused" {
  command = plan
  variables {
    image = "ghcr.io/bymorning/bymorning:1.3.2"
  }
  expect_failures = [var.image]
}

run "wildcard_model_refused" {
  command = plan
  variables {
    bedrock_model_arns = ["arn:aws-us-gov:bedrock:us-gov-west-1::foundation-model/*"]
  }
  expect_failures = [var.bedrock_model_arns]
}

run "open_ingress_needs_a_cidr" {
  command = plan
  variables {
    allowed_cidrs = []
  }
  expect_failures = [var.allowed_cidrs]
}
