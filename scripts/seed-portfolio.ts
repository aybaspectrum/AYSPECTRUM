import { db, savePortfolioData } from "../src/lib/portfolio-db";
import portfolioData from "../src/data/portfolio.json";

async function seedPortfolio() {
  try {
    console.log("Seeding portfolio data...");
    await savePortfolioData(portfolioData);
    console.log("Portfolio data seeded successfully!");
  } catch (error) {
    console.error("Error seeding portfolio data:", error);
  }
}

seedPortfolio();