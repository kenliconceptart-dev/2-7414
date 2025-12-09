import { Hono } from "hono";
import { z } from "zod";
import { zValidator } from "@hono/zod-validator";
import { eq, like, or, desc, sql } from "drizzle-orm";
import type { HonoContext } from "../types";
import { prompts, categories } from "../db/schema";

export const promptsRoutes = new Hono<HonoContext>()
  .get("/categories", async (c) => {
    const db = c.get("db");
    const allCategories = await db.select().from(categories).orderBy(categories.name);
    return c.json({ categories: allCategories });
  })
  
  .get("/categories/:slug", async (c) => {
    const db = c.get("db");
    const { slug } = c.req.param();
    
    const category = await db.select().from(categories).where(eq(categories.slug, slug)).get();
    if (!category) {
      return c.json({ error: "Category not found" }, 404);
    }
    
    return c.json({ category });
  })
  
  .get("/", zValidator("query", z.object({
    categoryId: z.string().optional(),
    search: z.string().optional(),
    featured: z.string().optional(),
    limit: z.string().optional(),
    offset: z.string().optional(),
  })), async (c) => {
    const db = c.get("db");
    const { categoryId, search, featured, limit = "20", offset = "0" } = c.req.valid("query");
    
    const conditions = [];
    if (categoryId) {
      conditions.push(eq(prompts.categoryId, parseInt(categoryId)));
    }
    if (featured === "true") {
      conditions.push(eq(prompts.featured, true));
    }
    if (search) {
      conditions.push(
        or(
          like(prompts.title, `%${search}%`),
          like(prompts.description, `%${search}%`),
          like(prompts.tags, `%${search}%`)
        )
      );
    }
    
    let query = db.select().from(prompts);
    if (conditions.length > 0) {
      query = query.where(sql.join(conditions, sql` AND `)) as typeof query;
    }
    
    const allPrompts = await query
      .orderBy(desc(prompts.createdAt))
      .limit(parseInt(limit))
      .offset(parseInt(offset));
    
    const totalQuery = db.select({ count: sql<number>`count(*)` }).from(prompts);
    if (conditions.length > 0) {
      totalQuery.where(sql.join(conditions, sql` AND `));
    }
    const totalResult = await totalQuery.get();
    const total = totalResult?.count || 0;
    
    return c.json({ 
      prompts: allPrompts,
      total,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
  })
  
  .get("/:id", async (c) => {
    const db = c.get("db");
    const { id } = c.req.param();
    
    const prompt = await db.select().from(prompts).where(eq(prompts.id, parseInt(id))).get();
    if (!prompt) {
      return c.json({ error: "Prompt not found" }, 404);
    }
    
    await db.update(prompts)
      .set({ views: prompt.views + 1 })
      .where(eq(prompts.id, parseInt(id)));
    
    return c.json({ prompt: { ...prompt, views: prompt.views + 1 } });
  })
  
  .post("/:id/copy", async (c) => {
    const db = c.get("db");
    const { id } = c.req.param();
    
    const prompt = await db.select().from(prompts).where(eq(prompts.id, parseInt(id))).get();
    if (!prompt) {
      return c.json({ error: "Prompt not found" }, 404);
    }
    
    await db.update(prompts)
      .set({ copies: prompt.copies + 1 })
      .where(eq(prompts.id, parseInt(id)));
    
    return c.json({ success: true });
  })
  
  .get("/stats", async (c) => {
    const db = c.get("db");
    
    const totalPrompts = await db.select({ count: sql<number>`count(*)` }).from(prompts).get();
    const totalCategories = await db.select({ count: sql<number>`count(*)` }).from(categories).get();
    
    return c.json({
      totalPrompts: totalPrompts?.count || 0,
      totalCategories: totalCategories?.count || 0,
    });
  });
