import { openai } from "@ai-sdk/openai";
import { Agent } from "@voltagent/core";
import {
  getAboutTool,
  getProjectsTool,
  getAchievementsTool,
  getSkillsTool,
  getSocialsTool,
  getExperienceTool,
  getEducationTool,
} from "./tools";
import { readFileSync } from "fs";
import { join } from "path";

const systemPrompt = readFileSync(
  join(process.cwd(), "lib/agent/system_prompt.md"),
  "utf-8"
);

export const agent = new Agent({
  name: "Garv's Portfolio Assistant",
  instructions: systemPrompt,
  // Reads OPENAI_API_KEY. Tool calling on this model requires the Responses API.
  model: openai.responses("gpt-6.1-terra"),
  tools: [
    getAboutTool,
    getProjectsTool,
    getAchievementsTool,
    getSkillsTool,
    getSocialsTool,
    getExperienceTool,
    getEducationTool,
  ],
});
