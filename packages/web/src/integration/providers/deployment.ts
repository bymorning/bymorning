import type { IntegrationInfo } from "@bymorning/client"

/** How a Provider is enabled with the deployment's own identity, when its Installation offers one. */
export interface DeploymentActivation {
  readonly description: string
  readonly action: string
  readonly failure: string
}

/**
 * Bedrock offers the deployment's AWS credential chain; Vertex offers the
 * Installation's workload identity federation only when the Installation
 * configures it. Any other Provider has no deployment identity.
 */
export const deploymentActivation = (
  provider: string,
  methods: ReadonlyArray<IntegrationInfo["methods"][number]>,
): DeploymentActivation | undefined => {
  if (provider === "amazon-bedrock" && methods.some((method) => method.type === "aws-sigv4"))
    return {
      description:
        "Enable Bedrock using this deployment's AWS credential chain. Credentials are resolved when a model is invoked.",
      action: "Use deployment AWS credentials",
      failure: "Could not enable deployment AWS credentials.",
    }
  if (provider === "google-vertex" && methods.some((method) => method.type === "google-key" && method.federation))
    return {
      description:
        "Enable Vertex AI using this Installation's workload identity federation. Tokens are exchanged when a model is invoked.",
      action: "Use deployment identity",
      failure: "Could not enable the deployment identity.",
    }
  return undefined
}
