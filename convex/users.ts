import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createOrUpdateUser = mutation({
  args: {
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    googleId: v.optional(v.string()),
    avatar: v.optional(v.string()),
  },
  returns: v.id("users"),
  async handler(ctx, args) {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q: any) => q.eq("clerkId", args.clerkId))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        email: args.email,
        name: args.name,
        googleId: args.googleId || existing.googleId,
        avatar: args.avatar || existing.avatar,
      });
      return existing._id;
    }

    return await ctx.db.insert("users", {
      clerkId: args.clerkId,
      email: args.email,
      name: args.name,
      googleId: args.googleId,
      avatar: args.avatar,
      createdAt: Date.now(),
    });
  },
});

export const getCurrentUser = query({
  args: { clerkId: v.string() },
  returns: v.optional(v.object({
    _id: v.id("users"),
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    googleId: v.optional(v.string()),
    avatar: v.optional(v.string()),
    createdAt: v.number(),
  })),
  async handler(ctx, args) {
    return await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q: any) => q.eq("clerkId", args.clerkId))
      .first();
  },
});

export const loginWithEmail = mutation({
  args: {
    email: v.string(),
    password: v.string(),
  },
  returns: v.object({
    success: v.boolean(),
    userId: v.optional(v.id("users")),
    error: v.optional(v.string()),
  }),
  async handler(ctx, args) {
    const user = await ctx.db
      .query("users")
      .withIndex("by_email", (q: any) => q.eq("email", args.email))
      .first();

    if (!user) {
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
    }

    // Simple password check - في الإنتاج استخدم bcrypt
    const storedHash = (user as any).passwordHash;
    if (!storedHash || storedHash !== args.password) {
      return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" };
    }

    return { success: true, userId: user._id };
  },
});

export const signUpWithEmail = mutation({
  args: {
    email: v.string(),
    password: v.string(),
    name: v.string(),
  },
  returns: v.object({
    success: v.boolean(),
    userId: v.optional(v.id("users")),
    error: v.optional(v.string()),
  }),
  async handler(ctx, args) {
    // تحقق من أن البريد لم يتم استخدامه
    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q: any) => q.eq("email", args.email))
      .first();

    if (existing) {
      return { success: false, error: "البريد الإلكتروني مستخدم بالفعل" };
    }

    // إنشاء مستخدم جديد
    const userId = await ctx.db.insert("users", {
      email: args.email,
      name: args.name,
      passwordHash: args.password, // في الإنتاج استخدم bcrypt
      clerkId: `email_${args.email}_${Date.now()}`,
      createdAt: Date.now(),
    });

    return { success: true, userId };
  },
});