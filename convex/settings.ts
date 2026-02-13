import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getSettings = query({
  args: { userId: v.id("users") },
  returns: v.object({
    autoReport: v.boolean(),
    notifications: v.boolean(),
    smmApiKey: v.optional(v.string()),
  }),
  async handler(ctx, args) {
    const settings = await ctx.db
      .query("settings")
      .withIndex("by_userId", (q: any) => q.eq("userId", args.userId))
      .first();

    if (!settings) {
      return {
        autoReport: false,
        notifications: true,
        smmApiKey: null,
      };
    }
    return settings;
  },
});

export const updateSettings = mutation({
  args: {
    userId: v.id("users"),
    autoReport: v.optional(v.boolean()),
    notifications: v.optional(v.boolean()),
    smmApiKey: v.optional(v.string()),
  },
  returns: v.id("settings"),
  async handler(ctx, args) {
    const existing = await ctx.db
      .query("settings")
      .withIndex("by_userId", (q: any) => q.eq("userId", args.userId))
      .first();

    const updateData: any = { updatedAt: Date.now() };
    if (args.autoReport !== undefined) updateData.autoReport = args.autoReport;
    if (args.notifications !== undefined) updateData.notifications = args.notifications;
    if (args.smmApiKey !== undefined) updateData.smmApiKey = args.smmApiKey;

    if (existing) {
      await ctx.db.patch(existing._id, updateData);
      return existing._id;
    }

    return await ctx.db.insert("settings", {
      userId: args.userId,
      autoReport: args.autoReport || false,
      notifications: args.notifications !== false,
      smmApiKey: args.smmApiKey,
      updatedAt: Date.now(),
    });
  },
});