export const DEFAULT_CHAT_MODEL = "google/gemini-3-flash-preview";

export type ChatModel = {
  id: string;
  name: string;
  provider: string;
  description: string;
};

export const chatModels: ChatModel[] = [
  // Google (via Vertex AI)
  {
    id: "google/gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "reasoning",
    description: "Capable reasoning model",
  },
  {
    id: "google/gemini-3-pro-preview",
    name: "Gemini 3 Pro",
    provider: "reasoning",
    description: "Most capable Google reasoning model",
  },
  {
    id: "google/gemini-3-pro-image-preview",
    name: "Gemini 3 Pro Image",
    provider: "google",
    description: "Multimodal image generation and understanding",
  },
  {
    id: "google/gemini-3-flash-preview",
    name: "Gemini 3 Flash",
    provider: "reasoning",
    description: "Fast reasoning model",
  },
  // Anthropic (via Vertex AI)
  {
    id: "anthropic/claude-opus-4-6",
    name: "Claude Opus 4.6",
    provider: "reasoning",
    description: "Most capable Anthropic model",
  },
  {
    id: "anthropic/claude-opus-4-5",
    name: "Claude Opus 4.5",
    provider: "reasoning",
    description: "Highly capable reasoning model",
  },
  {
    id: "anthropic/claude-sonnet-4-5",
    name: "Claude Sonnet 4.5",
    provider: "reasoning",
    description: "Balanced speed and reasoning capability",
  },
];

// Set of reasoning model IDs for detection in route/provider logic
export const reasoningModelIds = new Set(
  chatModels.filter((m) => m.provider === "reasoning").map((m) => m.id)
);

// Group models by provider for UI
export const modelsByProvider = chatModels.reduce(
  (acc, model) => {
    if (!acc[model.provider]) {
      acc[model.provider] = [];
    }
    acc[model.provider].push(model);
    return acc;
  },
  {} as Record<string, ChatModel[]>
);
