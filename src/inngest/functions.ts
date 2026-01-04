import {
  openai,
  createAgent,
  createNetwork,
} from "@inngest/agent-kit";

import { inngest } from "./client";
import { lastAssistantTextMessageContent } from "./utils";
import { CORE_ASSISTANT } from "@/prompt";
import { prisma } from "@/lib/db";
import {
  ASSISTANT,
  BLINK_AGENT,
  BLINK_AGENT_RUN,
  ERROR,
  RESULT,
} from "@/config/constants";

const ollamaEndpoint = "http://localhost:11434/v1";

interface AgentState {
  summary: string;
  parsedResponse?: {
    response: string;
    questions?: string[];
    summary?: string;
  };
}

export const blinkAgentFn = inngest.createFunction(
  { id: BLINK_AGENT },
  { event: BLINK_AGENT_RUN },
  async ({ event, step }) => {
    // The title is already set when creating the project, so we skip that step
    // Just run the conversational agent
    const blinkAgent = createAgent<AgentState>({
      name: BLINK_AGENT,
      description: "The main agent for BlinkTutorials",
      system: CORE_ASSISTANT,
      model: openai({
        model: "gemma3:12b",
        baseUrl: ollamaEndpoint,
        defaultParameters: {
          temperature: 0.1,
        },
      }),
      tools: [],
      lifecycle: {
        onResponse: async ({ result, network }) => {
          const lastAssistantMessageText =
            lastAssistantTextMessageContent(result);

          if (lastAssistantMessageText && network) {
            console.log("Raw agent response:", lastAssistantMessageText);

            // Try to parse JSON response
            try {
              // Remove markdown code blocks if present
              const cleanContent = lastAssistantMessageText
                .replace(/```json\n?|\n?```/g, "")
                .trim();

              const parsedResponse = JSON.parse(cleanContent);
              console.log("Parsed agent response:", parsedResponse);

              // Store the parsed response
              network.state.data.parsedResponse = parsedResponse;

              // Mark as complete if we have a response
              if (parsedResponse.response) {
                network.state.data.summary = JSON.stringify(parsedResponse);
              }
            } catch (parseError) {
              console.error("Failed to parse agent JSON:", parseError);
              // Fallback: use raw content
              network.state.data.summary = lastAssistantMessageText;
            }
          }

          return result;
        },
      },
    });

    const network = createNetwork<AgentState>({
      name: "blinkAgentNetwork",
      agents: [blinkAgent],
      maxIter: 15,
      router: async ({ network }) => {
        const summary = network.state.data.summary;

        if (summary) return;

        return blinkAgent;
      },
    });

    const result = await network.run(event.data.value);

    console.log("Agent result:", JSON.stringify(result, null, 2));
    console.log("Summary:", result.state.data.summary);

    const isError = !result.state.data.summary;

    await step.run("save-results", async () => {
      // Verify project exists first
      const project = await prisma.project.findUnique({
        where: { id: event.data.projectId },
      });

      if (!project) {
        console.error(`Project ${event.data.projectId} not found in database`);
        throw new Error(`Project ${event.data.projectId} not found`);
      }

      if (isError) {
        console.log("Agent failed, saving error message");
        return await prisma.message.create({
          data: {
            projectId: event.data.projectId,
            content: "Something went wrong please try again",
            role: ASSISTANT,
            type: ERROR,
          },
        });
      }

      console.log("Agent succeeded, saving summary");
      return await prisma.message.create({
        data: {
          projectId: event.data.projectId,
          content: result.state.data.summary,
          role: ASSISTANT,
          type: RESULT,
        },
      });
    });

    return {
      title: "blink-agent-result",
      summary: result.state.data.summary,
    };
  }
);
