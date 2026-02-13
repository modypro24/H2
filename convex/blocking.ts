import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const addBlockedAccount = mutation({
  args: {
    userId: v.id("users"),
    platform: v.union(
      v.literal("facebook"),
      v.literal("instagram"),
      v.literal("tiktok"),
      v.literal("whatsapp")
    ),
    accountIdentifier: v.string(),
    reason: v.string(),
  },
  returns: v.id("blockedAccounts"),
  async handler(ctx, args) {
    return await ctx.db.insert("blockedAccounts", {
      userId: args.userId,
      platform: args.platform,
      accountIdentifier: args.accountIdentifier,
      reason: args.reason,
      status: "pending",
      createdAt: Date.now(),
    });
  },
});

export const getBlockedAccounts = query({
  args: { userId: v.id("users") },
  returns: v.array(v.object({
    _id: v.id("blockedAccounts"),
    userId: v.id("users"),
    platform: v.string(),
    accountIdentifier: v.string(),
    reason: v.string(),
    status: v.string(),
    reportResponse: v.optional(v.string()),
    createdAt: v.number(),
    reportedAt: v.optional(v.number()),
  })),
  async handler(ctx, args) {
    return await ctx.db
      .query("blockedAccounts")
      .withIndex("by_userId", (q: any) => q.eq("userId", args.userId))
      .collect();
  },
});

export const reportAccount = mutation({
  args: {
    userId: v.id("users"),
    blockedAccountId: v.id("blockedAccounts"),
    platform: v.string(),
    smmApiResponse: v.optional(v.any()),
  },
  returns: v.id("reports"),
  async handler(ctx, args) {
    await ctx.db.patch(args.blockedAccountId, {
      status: "reported",
      reportedAt: Date.now(),
      reportResponse: args.smmApiResponse ? JSON.stringify(args.smmApiResponse) : undefined,
    });

    return await ctx.db.insert("reports", {
      userId: args.userId,
      blockedAccountId: args.blockedAccountId,
      platform: args.platform,
      smmApiResponse: args.smmApiResponse,
      status: "reported",
      createdAt: Date.now(),
    });
  },
});

export const getReports = query({
  args: { userId: v.id("users") },
  returns: v.array(v.object({
    _id: v.id("reports"),
    userId: v.id("users"),
    blockedAccountId: v.id("blockedAccounts"),
    platform: v.string(),
    smmApiResponse: v.optional(v.any()),
    status: v.string(),
    createdAt: v.number(),
  })),
  async handler(ctx, args) {
    return await ctx.db
      .query("reports")
      .withIndex("by_userId", (q: any) => q.eq("userId", args.userId))
      .collect();
  },
});