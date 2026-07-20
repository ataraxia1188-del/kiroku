import { Client } from "@notionhq/client";

let client: Client | null = null;

export function getNotionClient() {
  if (!client) {
    const apiKey = process.env.NOTION_API_KEY;
    if (!apiKey) {
      throw new Error("NOTION_API_KEY is not set");
    }
    client = new Client({ auth: apiKey });
  }
  return client;
}

export function getDatabaseId() {
  const databaseId = process.env.NOTION_DATABASE_ID;
  if (!databaseId) {
    throw new Error("NOTION_DATABASE_ID is not set");
  }
  return databaseId;
}

export const AGAIN_OPTIONS = ["◎", "○", "△"] as const;
export type AgainOption = (typeof AGAIN_OPTIONS)[number];
