"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import OpenAIApi from "openai";
import { generateAiReportSchema, GenerateAiReportSchema } from "./schema";
import { getMonthTransactions } from "@/app/_data/get-month-transations-from-any-date";

const openAi = new OpenAIApi({ apiKey: process.env.OPENAI_API_KEY });

export const generateAiReport = async ({ date }: GenerateAiReportSchema) => {
  generateAiReportSchema.parse({ date });
  const { userId } = await auth();

  if (!userId) {
    throw new Error("User not found");
  }

  const user = await clerkClient().users.getUser(userId);
  const hasPremiumSubscription =
    user?.publicMetadata?.subscriptionPlan === "premium";

  if (!hasPremiumSubscription) {
    throw new Error("User does not have a premium subscription");
  }

  const transactions = await getMonthTransactions(date);
  console.log("TRANSACTIONS", transactions);

  const content = `Write a report in English with insights about my finances, including tips and guidance on how to improve my financial life. The transactions are separated by semicolons. Each one follows the structure {DATE}-{AMOUNT}-{TYPE}-{CATEGORY}. Here they are:
  ${transactions
    .map(
      (transaction) =>
        `${transaction.date.toLocaleDateString("en-US")}-R$${transaction.amount}-${transaction.type}-${transaction.category}`,
    )
    .join(";")}`;

  const completion = await openAi.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an expert in personal finance management and organization. You help people organize their finances better.",
      },
      {
        role: "user",
        content,
      },
    ],
  });

  return completion.choices[0].message.content;
};
