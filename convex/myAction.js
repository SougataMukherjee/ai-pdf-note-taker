"use node";
import { ConvexVectorStore } from "@langchain/community/vectorstores/convex";
import { action } from "./_generated/server.js";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { TaskType } from "@google/generative-ai";
import { v } from "convex/values";

const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: 'AIzaSyCMczYrQimmKzoAdqKHY0xsUZHX5FcaEd4',
  model: "text-embedding-004",
  taskType: TaskType.RETRIEVAL_DOCUMENT,
});

export const ingest = action({
  args: {splitText: v.any(),fileId:v.string()},
  handler: async (ctx,args) => {
     const metaData = args.splitText.map(() => ({
      fileId: args.fileId,
      createdAt: Date.now(),
    }));
    await ConvexVectorStore.fromTexts(
      args.splitText,
      metaData,
      embeddings,
      { ctx } 
    );
    return "Completed..."
  },
});

export const search = action({
  args: { query: v.string(), fileId: v.string() },
  handler: async (ctx, args) => {
    const vectorStore = new ConvexVectorStore(embeddings, { ctx });

    const results = await vectorStore.similaritySearch(args.query, 5);

  const filtered = results
      .filter((r) => r.metadata?.fileId === args.fileId)

    return JSON.stringify(filtered);
  },
});
