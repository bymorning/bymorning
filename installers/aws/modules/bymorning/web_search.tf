# Optional: an AgentCore Gateway with the AWS Web Search connector, so the
# websearch Tool can search an index AWS runs itself instead of a third-party
# search engine. The gateway authorizes callers with AWS_IAM: the task signs
# with its role, which may invoke only this gateway.

resource "aws_iam_role" "web_search" {
  count       = var.web_search ? 1 : 0
  name_prefix = "${var.name}-web-search-"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "bedrock-agentcore.amazonaws.com" }
      Condition = {
        StringEquals = { "aws:SourceAccount" = local.account }
        ArnLike      = { "aws:SourceArn" = "arn:${local.partition}:bedrock-agentcore:${local.region}:${local.account}:gateway/*" }
      }
    }]
  })
}

# The permissions AWS documents for a gateway with a web-search connector target.
# InvokeWebSearch is checked against the AWS-owned tool ARN.
resource "aws_iam_role_policy" "web_search" {
  count = var.web_search ? 1 : 0
  name  = "web-search"
  role  = aws_iam_role.web_search[0].id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid      = "InvokeGateway"
        Effect   = "Allow"
        Action   = ["bedrock-agentcore:InvokeGateway"]
        Resource = ["arn:${local.partition}:bedrock-agentcore:${local.region}:${local.account}:gateway/*"]
      },
      {
        Sid      = "InvokeWebSearch"
        Effect   = "Allow"
        Action   = ["bedrock-agentcore:InvokeWebSearch"]
        Resource = ["arn:${local.partition}:bedrock-agentcore:${local.region}:aws:tool/web-search.v1"]
      },
    ]
  })
}

resource "aws_bedrockagentcore_gateway" "web_search" {
  count           = var.web_search ? 1 : 0
  name            = "${var.name}-web-search"
  description     = "${var.name} web search"
  protocol_type   = "MCP"
  authorizer_type = "AWS_IAM"
  role_arn        = aws_iam_role.web_search[0].arn
}

# The plugin calls the tool "<target>___WebSearch"; "web-search-tool" is its default target name.
resource "aws_bedrockagentcore_gateway_target" "web_search" {
  count              = var.web_search ? 1 : 0
  gateway_identifier = aws_bedrockagentcore_gateway.web_search[0].gateway_id
  name               = "web-search-tool"
  description        = "AgentCore Web Search connector"
  credential_provider_configuration {
    gateway_iam_role {}
  }
  target_configuration {
    mcp {
      connector {
        source {
          connector_id = "web-search"
          # 1.3.0 is the newest version AWS GovCloud (US) offers.
          version = "1.3.0"
        }
        # CreateGatewayTarget refuses a connector target without a configuration.
        configuration {
          name             = "WebSearch"
          parameter_values = jsonencode({})
        }
      }
    }
  }
}

locals {
  # The plugin accepts only the gateway's MCP URL; "off" registers no provider.
  web_search_gateway_url = var.web_search ? "${trimsuffix(trimsuffix(aws_bedrockagentcore_gateway.web_search[0].gateway_url, "/"), "/mcp")}/mcp" : "off"
}
