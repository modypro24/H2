import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    googleId: v.optional(v.string()),
    avatar: v.optional(v.string()),
    passwordHash: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_clerkId", ["clerkId"])
    .index("by_email", ["email"]),

  blockedAccounts: defineTable({
    userId: v.id("users"),
    platform: v.string(),
    accountName: v.string(),
    reason: v.string(),
    reportedAt: v.number(),
  })
    .index("by_userId", ["userId"]),

  reports: defineTable({
    userId: v.id("users"),
    accountId: v.id("blockedAccounts"),
    reason: v.string(),
    description: v.optional(v.string()),
    reportedAt: v.number(),
  })
    .index("by_userId", ["userId"]),

  settings: defineTable({
    userId: v.id("users"),
    autoReport: v.boolean(),
    notifications: v.boolean(),
    theme: v.optional(v.string()),
  })
    .index("by_userId", ["userId"]),
});