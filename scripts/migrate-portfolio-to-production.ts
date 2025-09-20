#!/usr/bin/env tsx

import fs from 'fs';
import path from 'path';

/**
 * Script to migrate portfolio data from portfolio.json to production database
 * This populates the database with your actual portfolio information
 */

const PRODUCTION_API_URL = 'https://ayspectrum.vercel.app/api/portfolio';
const ADMIN_TOKEN = 'testingspectrum';

async function migratePortfolioData() {
  try {
    console.log('🚀 Starting portfolio data migration to production...');
    
    // Read the portfolio.json file
    const portfolioPath = path.join(process.cwd(), 'src', 'data', 'portfolio.json');
    const portfolioData = JSON.parse(fs.readFileSync(portfolioPath, 'utf-8'));
    
    console.log('📖 Read portfolio data from portfolio.json');
    console.log(`   Brand: ${portfolioData.site.brand}`);
    console.log(`   Projects: ${portfolioData.projects.length}`);
    console.log(`   Experiences: ${portfolioData.experiences.length}`);
    
    // Send to production database
    const response = await fetch(PRODUCTION_API_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ADMIN_TOKEN}`
      },
      body: JSON.stringify(portfolioData)
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to save to production: ${response.status} ${response.statusText}\n${errorText}`);
    }
    
    const result = await response.json();
    console.log('✅ Successfully migrated portfolio data to production database!');
    console.log('📊 Migration complete. Your portfolio data is now fully populated.');
    
    // Verify the data was saved correctly
    console.log('\n🔍 Verifying data was saved...');
    const verifyResponse = await fetch(PRODUCTION_API_URL, {
      method: 'GET'
    });
    
    if (verifyResponse.ok) {
      const savedData = await verifyResponse.json();
      console.log('✅ Verification successful!');
      console.log(`   Brand: ${savedData.site.brand}`);
      console.log(`   Title: ${savedData.site.title}`);
      console.log(`   Projects: ${savedData.projects.length}`);
      console.log(`   Experiences: ${savedData.experiences.length}`);
      console.log(`   Skills: ${savedData.skills.length}`);
      console.log(`   Education: ${savedData.education.length}`);
    }
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  }
}

// Run the migration
migratePortfolioData();