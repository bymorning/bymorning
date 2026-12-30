# ByMorning on AWS

This installer deploys ByMorning into a VPC you already have, in commercial AWS or AWS GovCloud (US), with Terraform.
It creates:

```text
Browser ─► Application Load Balancer (HTTPS, your ACM certificate; internal by default)
             └─► ECS Fargate: one task          migrate (runs first, exits) ─► gateway (UI + API)
                   ├─► RDS PostgreSQL 17         encrypted, private, TLS 1.3, verify-full
                   ├─► S3 bucket                 KMS-encrypted, private, TLS-only, versioned
                   ├─► KMS key                   database, bucket, secrets, logs, and stored Credentials
                   ├─► Secrets Manager           database URL, cookie key, listener key, Setup token
                   ├─► Amazon Bedrock            only the model ARNs you list (optional)
                   ├─► AgentCore Code Interpreter no network connections (optional)
                   └─► AgentCore Gateway          AWS Web Search, IAM-authorized (optional)
```

The Region selects the partition. In AWS GovCloud the task always uses FIPS endpoints and the load balancer a FIPS TLS
policy. In US commercial Regions both are on by default (`fips_endpoints = false` turns them off); outside the US
they are off, because FIPS endpoints don't exist there.

## What you need

- **Terraform** 1.9 or later, the **AWS CLI**, and credentials that can create the resources above.
- **A VPC** with private subnets for the task and the database (two Availability Zones), and subnets for the load
  balancer in two Availability Zones. The task subnets need HTTPS out to ECR or `ghcr.io`, S3, KMS, Secrets Manager,
  CloudWatch Logs, Bedrock, and your identity provider: a NAT gateway, or VPC endpoints plus an approved route to your
  identity provider. In GovCloud these are the FIPS hostnames (`kms-fips`, `s3-fips`, `bedrock-runtime-fips`,
  `bedrock-agentcore-fips`). Bedrock Mantle and AgentCore gateways (`web_search`) have no FIPS hostname.
- **A DNS name** and an **ACM certificate** for it in the same Region.
- **Bedrock model access** for the models you'll list, if you use Bedrock.
- **An OpenID Connect identity provider**, such as Microsoft Entra ID or Okta, where you can register an application.
- [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) to verify the image, and
  [crane](https://github.com/google/go-containerregistry/blob/main/cmd/crane/README.md) if you mirror it into ECR.

## Install

The module is also published to the Terraform Registry as `bymorning/bymorning/aws` (source
`github.com/bymorning/terraform-aws-bymorning`, a mirror of this directory), so a root module can use
`source = "bymorning/bymorning/aws"` with a `version`. The steps below use the copy in this repository.

### 1. Choose and verify the image

Every release image is published to `ghcr.io/bymorning/bymorning` and signed by the release workflow. Look up the
digest of the version you want and verify it:

```sh
version=<version>
crane digest "ghcr.io/bymorning/bymorning:$version"      # sha256:...
cosign verify "ghcr.io/bymorning/bymorning:$version" \
  --certificate-identity "https://github.com/bymorning/bymorning/.github/workflows/full-gate.yml@refs/tags/v$version" \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

The task can pull `ghcr.io/bymorning/bymorning@sha256:<digest>` directly when its subnets reach the internet.
Otherwise mirror the image into ECR; copying by digest keeps the digest:

```sh
registry=<account>.dkr.ecr.<region>.amazonaws.com
aws ecr create-repository --repository-name bymorning --image-tag-mutability IMMUTABLE
aws ecr get-login-password | crane auth login "$registry" --username AWS --password-stdin
crane copy "ghcr.io/bymorning/bymorning@sha256:<digest>" "$registry/bymorning:$version"
```

With no internet access at all, download the release files on another machine (see
[the download page](https://bymorning.ai/download)), verify them there, and push the tarball's OCI layout instead:

```sh
mkdir layout && tar -xf bymorning-<commit>.tar -C layout
crane push layout "$registry/bymorning:$version"
crane digest "$registry/bymorning:$version"    # must equal the digest in manifest.json
```

### 2. Apply

```sh
cp -r installers/aws/environments/example installers/aws/environments/<name>
cd installers/aws/environments/<name>
cp terraform.tfvars.example terraform.tfvars    # fill in your values; image is the digest-pinned reference
terraform init
terraform apply
```

The first apply takes 15 to 30 minutes, almost all of it for the database. Terraform waits until the task is healthy behind
the load balancer. Terraform state holds the generated secrets, so use a private, encrypted backend (`main.tf` shows
an S3 example).

### 3. Point DNS at the load balancer

Create a CNAME from your hostname to `terraform output -raw load_balancer_dns_name`, or a Route 53 alias using
`load_balancer_zone_id`. Then, from inside your network:

```sh
curl -fsS "$(terraform output -raw origin)/system/health"    # ok
```

### 4. Sign in for the first time

```sh
terraform output -raw setup_token
```

Open the address, enter the Setup token, and register your identity provider. Setup shows the redirect URI to add to
the provider. The first person to sign in becomes the Installation Admin. See
[First sign-in](https://bymorning.ai/docs/deploy/first-run).

## Settings

The example's `terraform.tfvars.example` lists every setting. The ones you are most likely to change:

| Variable                       | Default        | Effect                                                                                     |
| ------------------------------ | -------------- | ------------------------------------------------------------------------------------------ |
| `internal`                     | `true`         | `false` makes the load balancer internet-facing; give it public subnets.                   |
| `allowed_cidrs`                | required       | Who may reach the load balancer on 80 and 443.                                             |
| `bedrock_model_arns`           | `[]`           | Models and inference profiles the task may invoke. No wildcards.                           |
| `code_interpreter`             | `false`        | Adds an AgentCore Code Interpreter that opens no network connections (DNS still resolves). |
| `web_search`                   | `false`        | AgentCore Web Search; needs `code_interpreter` or an `installation_config` that loads it.  |
| `claude_transport`             | `invoke`       | `mantle` sends Claude's Anthropic Messages requests to Bedrock Mantle; see below.          |
| `oauth_clients`                | `[]`           | Configured Clients that may act as the member on the Protocol API; see below.              |
| `vertex`                       | none           | Gemini on Google Vertex AI in one Google Cloud project and location; see below.            |
| `cui_profile`                  | `false`        | The CUI profile: AgentCore only, no public Session links or Google plugin.                 |
| `installation_config`          | none           | Your own installation document instead of the image's. Not with `cui_profile`.             |
| `database.multi_az`            | `false`        | A standby in a second Availability Zone.                                                   |
| `database.instance_class`      | `db.t4g.small` | The RDS instance size.                                                                     |
| `database.deletion_protection` | `true`         | Set `false` and apply before destroying.                                                   |
| `task.cpu`, `task.memory`      | `1024`, `2048` | The Fargate task size.                                                                     |
| `log_retention_days`           | `90`           | How long CloudWatch keeps the application logs.                                            |
| `fips_endpoints`               | by Region      | On in GovCloud and US commercial Regions, off elsewhere; `false` turns it off in the US.   |
| `login_banner`                 | none           | A system use notification acknowledged before sign-in.                                     |
| `setup_token`                  | generated      | Your own Setup token instead of the generated one.                                         |

### Your own installation document

The image ships three installation documents, and `code_interpreter` and `cui_profile` choose one. To load another set
of plugins, set `installation_config` to the full text of an installation document, as the Helm chart's
`installationConfig` does. For example, Google and Slack with the AgentCore Code Interpreter, and without public Session
links:

```hcl
code_interpreter    = true
installation_config = <<-EOT
  {
    "plugins": [
      "@bymorning/plugin-google",
      "@bymorning/plugin-slack",
      {
        "package": "@bymorning/plugin-code-interpreter-agentcore",
        "options": {
          "identifier": { "env": "CODE_INTERPRETER_ID" },
          "region": { "env": "AWS_REGION" }
        }
      }
    ],
    "code_interpreter": { "implementation": "agentcore" }
  }
  EOT
```

In `terraform.tfvars` the document is a heredoc as above. In a module block, `file("bymorning.jsonc")` or
`jsonencode({ ... })` works too.

A `configure` container writes the document to `/config/bymorning.jsonc` in the task and exits, and the Gateway starts
with `BYMORNING_CONFIG` pointing there. Plugins load only if the image bundles them and the Installation Policy admits
them. The document is stored in the task definition and in Terraform state, so reference secrets with
`{ "env": "NAME" }` and never put them in the document, including as a reference's `default`. Changing the document starts a new task, as an upgrade does.
Use an image from the same release as the installer: older images do not declare the `/config` volume, and `configure`
then fails, so the Gateway never starts.

### Web search

`web_search = true` creates an AgentCore Gateway (MCP, `AWS_IAM` authorization) with the AWS Web Search connector
(`web-search`, version 1.3.0) and points the image's AgentCore Web Search plugin at it through
`WEB_SEARCH_GATEWAY_URL`. AWS serves the search from its own index; queries do not reach a third-party search engine.
The task role may invoke only this gateway. Without `web_search`, the module sets `WEB_SEARCH_GATEWAY_URL = "off"` and
the plugin registers no provider. Check that AgentCore Web Search is available in your Region first.

The built-in web search providers (Exa, Firecrawl, Parallel, Tavily) stay registered and are third-party services.
To keep every query in AWS, the Installation Admin sets the Installation Policy's web search allowlist to `agentcore`
(Console, Installation Policy, Web search: Allowlist).

With `installation_config`, add the plugin to your document as the image's documents do:

```json
{
  "package": "@bymorning/plugin-websearch-agentcore",
  "options": { "gateway": { "env": "WEB_SEARCH_GATEWAY_URL", "default": "off" } }
}
```

### Google Vertex AI

`vertex` offers Gemini on Vertex AI as the Google Vertex AI Model Provider. Every Workspace uses the one Google Cloud
project and location you set here; a Workspace cannot choose another.

ByMorning calls it Vertex AI, as the API, IAM roles, and organization policy constraints you set below do (the
`aiplatform` and `vertexai` names), to avoid confusion with the Gemini API (the separate Google Provider).

```hcl
vertex = {
  project         = "my-vertex-project"
  location        = "us-east4"
  audience        = "//iam.googleapis.com/projects/123456789012/locations/global/workloadIdentityPools/bymorning/providers/aws-task"
  sts_location    = "us-east4"
  service_account = "bymorning-vertex@my-vertex-project.iam.gserviceaccount.com"
}
```

With `audience`, the task federates its own role through Google workload identity federation, so no Google key is
stored. Create the pool and an AWS provider in Google Cloud, and set the provider's attribute condition to the
module's `vertex_attribute_condition` output. The condition admits only sessions of this task role in this partition
and account; without it, any AWS principal that the provider trusts can get a Google token. With `sts_location`, a
single Google Cloud region, the exchange uses that region's Security Token Service endpoint
(`sts.<region>.rep.googleapis.com`) instead of the global `sts.googleapis.com`.

```bash
gcloud iam workload-identity-pools providers create-aws aws-task --location=global --workload-identity-pool=bymorning --account-id=123456789012 --attribute-condition="$(terraform output -raw vertex_attribute_condition)"
```

Grant the Vertex AI User role (`roles/aiplatform.user`) on the project to the `service_account`, and the Workload
Identity User role (`roles/iam.workloadIdentityUser`) on that service account to the task role's principal set. Without
`service_account`, grant Vertex AI User to the principal set directly. With the provider's default attribute mapping,
the principal set is
`principalSet://iam.googleapis.com/projects/<number>/locations/global/workloadIdentityPools/<pool>/attribute.aws_role/arn:<partition>:sts::<account>:assumed-role/<task role>`.

A Workspace admin then enables the Google Vertex AI Provider in that Workspace's Console (Provider Activation
`enabled`); federation is not used until then. Workspaces can also store service-account keys, with or without
`audience`, unless the Installation Policy turns stored keys off.

Federation from AWS GovCloud is verified from an assumed-role session, at the global and a regional STS endpoint, but
not yet from the task role. Google does not document the `aws-us-gov` partition. Before relying on it, run one
exchange from the GovCloud task role against a test pool.

The task reaches the Vertex endpoint (`<region>-aiplatform.googleapis.com`, `aiplatform.<us|eu>.rep.googleapis.com`
for a multi-region, or `aiplatform.googleapis.com` for `global`), `sts.googleapis.com` or
`sts.<sts_location>.rep.googleapis.com`, `iamcredentials.googleapis.com` and `oauth2.googleapis.com` over HTTPS. Google offers no FIPS
hostnames for these. For regulated data, route them over a private connection to your Google Cloud network, and keep
the project in an Assured Workloads folder; the security review package lists what that takes. In an ITAR folder, set
`location = "us"` and `sts_location` to a US region, and leave `service_account` unset, granting Vertex AI User to the
principal set: the [ITAR data boundary](https://docs.cloud.google.com/assured-workloads/docs/data-boundaries/itar)
covers Vertex only at `aiplatform.us.rep.googleapis.com` and workload identity federation only at the regional STS
endpoints, and does not list IAM Credentials.

### Claude on Bedrock

The Gateway sends Anthropic Messages requests for Claude (Claude Code's `/v1/messages`) to Bedrock InvokeModel on
`bedrock-runtime`, and counts their tokens with Bedrock CountTokens. `claude_transport = "mantle"` sends them, and their
token counts, to Bedrock Mantle (`bedrock-mantle.<region>.api.aws`) instead. Mantle has no FIPS hostname, so with
`fips_endpoints` on these requests leave the FIPS boundary, and Bedrock model invocation logging does not record them.
The task role already holds `bedrock-mantle:CreateInference` and `bedrock-mantle:CountTokens` on the `default`
project whenever `bedrock_model_arns` is set. Left unset, the module sets no `BEDROCK_CLAUDE_TRANSPORT` and the Gateway
uses InvokeModel.

### Configured Clients

`oauth_clients` declares the installation's Configured Clients: OAuth clients, such as a native desktop or terminal
client, that may ask for `scope=api` and, after the member consents, act as that member on the Protocol API in one
Workspace. Other clients reach only the LLM and Tool Gateways.

```hcl
oauth_clients = [
  { id = "ocl_terminal", name = "Terminal client", redirect_uris = ["http://127.0.0.1/callback"] },
]
```

Each `id` starts with `ocl_`, is at most 30 characters, and appears once. Redirect URIs are absolute and have no
fragment; a loopback redirect (`http://127.0.0.1` or `http://[::1]`) matches on any port. The list holds no secrets
and reaches the task as `OAUTH_CLIENTS` in plain environment. Removing a client withdraws API access from its grants for
good: declaring it again needs each member to consent again. See
[Server runtime](https://bymorning.ai/docs/configure/server-runtime).

## Upgrade

1. Read the release's upgrade notes in the [changelog](https://bymorning.ai/docs/changelog).
2. Snapshot the database:
   `aws rds create-db-snapshot --db-instance-identifier "$(terraform output -raw database_identifier)" --db-snapshot-identifier bymorning-before-<version>`
3. Verify the new image as in step 1, set `image` to its digest, and `terraform apply` with the installer from the
   same release.

Migrations only move forward. The task stops and the new one starts, so expect a short interruption; a task that never
becomes healthy is rolled back. To go back after a release that added migrations, restore the snapshot first.

## Remove it

Set `database.deletion_protection = false` and apply. Empty the storage bucket (the S3 console's **Empty** removes
every version), then `terraform destroy`. RDS keeps a final snapshot, and the KMS key waits 30 days before it is
deleted. Keep the key until you no longer need that snapshot.

With `code_interpreter = true`, `terraform destroy` can wait a long time on the Code Interpreter's security group:
AgentCore keeps its network interfaces attached after the interpreter is deleted and releases them on its own
schedule (more than 40 minutes in the sandbox test). Nothing else is left running while it waits, the interfaces cost
nothing, and the destroy finishes once AWS releases them. Re-run `terraform destroy` if it times out.

## What it leaves to you

- One task runs at a time; an upgrade or crash causes a short outage.
- No WAF, load balancer access logs, GuardDuty, or alarms are configured. Add them with your account's standards.
- The load balancer does not validate the task's self-signed listener certificate; the hop is encrypted, not
  authenticated.
- The task connects to PostgreSQL as the database's administrator.
- Secrets are also in Terraform state.

The security review package, a PDF attached to each [GitHub release](https://github.com/bymorning/bymorning/releases),
covers the controls and the shared responsibilities in detail.
