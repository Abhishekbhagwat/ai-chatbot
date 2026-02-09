import { createVertex } from "@ai-sdk/google-vertex";
import { createVertexAnthropic } from "@ai-sdk/google-vertex/anthropic";
import { customProvider } from "ai";
import { isTestEnvironment } from "../constants";

const vertex = createVertex();
const vertexAnthropic = createVertexAnthropic();

export const myProvider = isTestEnvironment
  ? (() => {
      const { artifactModel, chatModel, reasoningModel, titleModel } =
        require("./models.mock");
      return customProvider({
        languageModels: {
          "chat-model": chatModel,
          "chat-model-reasoning": reasoningModel,
          "title-model": titleModel,
          "artifact-model": artifactModel,
        },
      });
    })()
  : null;

function getVertexModel(modelId: string) {
  const [provider, ...rest] = modelId.split("/");
  const modelName = rest.join("/");

  if (provider === "anthropic") {
    return vertexAnthropic(modelName);
  }
  return vertex(modelName);
}

export function getLanguageModel(modelId: string) {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel(modelId);
  }
  return getVertexModel(modelId);
}

export function getTitleModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("title-model");
  }
  return vertex("gemini-2.5-flash-lite");
}

export function getArtifactModel() {
  if (isTestEnvironment && myProvider) {
    return myProvider.languageModel("artifact-model");
  }
  return vertexAnthropic("claude-sonnet-4-5");
}
