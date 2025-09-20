import { sql } from "@vercel/postgres";
import { drizzle } from "drizzle-orm/vercel-postgres";
import { portfolios } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

export const db = drizzle(sql);

export async function getPortfolioData() {
  try {
    const result = await db.select().from(portfolios).where(eq(portfolios.id, "default")).limit(1);
    
    if (result.length === 0) {
      // Return default portfolio data if none exists
      return getDefaultPortfolioData();
    }
    
    return result[0]?.data || getDefaultPortfolioData();
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return getDefaultPortfolioData();
  }
}

export async function savePortfolioData(data: any) {
  try {
    const now = new Date().toISOString();
    
    // Try to update first
    const updated = await db
      .update(portfolios)
      .set({ 
        data, 
        updatedAt: now 
      })
      .where(eq(portfolios.id, "default"))
      .returning();
    
    // If no rows were updated, insert a new record
    if (updated.length === 0) {
      await db.insert(portfolios).values({
        id: "default",
        data,
        createdAt: now,
        updatedAt: now,
      });
    }
    
    return { success: true };
  } catch (error) {
    console.error("Error saving portfolio data:", error);
    throw new Error("Failed to save portfolio data");
  }
}

function getDefaultPortfolioData() {
  return {
    site: { 
      brand: "AY", 
      tagline: "PRODUCT  x  STRATEGY  x  OUTCOMES", 
      title: "Ahmad Yousuf", 
      description: "Product Manager with a decade of experience across multiple industries—focused on discovery, strategy, and delivering outcomes.", 
      footerYear: new Date().getFullYear() 
    },
    hero: { 
      eyebrow: "IN PRODUCT MANAGEMENT", 
      phrases: ["Building Products with Purpose", "From Discovery to Outcomes", "Strategy × Execution × People"], 
      subline: "in Product Management", 
      typeScalePct: 100, 
      sublineScalePct: 100, 
      ctas: [
        { label: "View Projects", href: "#projects", primary: true }, 
        { label: "Contact Me", href: "#contact" }
      ] 
    },
    about: { title: "", paragraphs: [] },
    stats: [],
    education: [],
    skills: [],
    social: { linkedin: "", github: "" },
    embed: { 
      enabled: true, 
      url: "/api/portfolio/html", 
      helperText: "If the embedded page doesn't load,", 
      helperLinkLabel: "open it in a new tab", 
      helperHref: "/api/portfolio/html", 
      profileName: "Ahmad Yousuf", 
      profileTitle: "Product Manager", 
      profileAvatar: "/logo1.png" 
    },
    projects: [],
    experiences: [],
    contact: { email: "", description: "", calendly: "" },
  };
}