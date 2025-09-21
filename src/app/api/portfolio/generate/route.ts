import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth-config';
import { uuProfileDataTable, generatedPortfolios } from '../../../../../drizzle/schema';
import { db } from '@/lib/db';
import { eq } from 'drizzle-orm';
import { generateVersionKAZ, generateVersionN1 } from '@/lib/portfolioGenerators';

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { uuProfileId, portfolioTypes = ['VersionKAZ', 'VersionN1'] } = await request.json();

    if (!uuProfileId) {
      return NextResponse.json({ error: 'Profile ID is required' }, { status: 400 });
    }

    // Get extracted data
    const profileData = await db
      .select()
      .from(uuProfileDataTable)
      .where(
        eq(uuProfileDataTable.id, uuProfileId) &&
        eq(uuProfileDataTable.userId, session.user.id)
      )
      .limit(1);

    if (profileData.length === 0) {
      return NextResponse.json({ error: 'Profile data not found' }, { status: 404 });
    }

    const firstProfile = profileData[0];
    if (!firstProfile || !firstProfile.extractedData) {
      return NextResponse.json({ error: 'Invalid profile data' }, { status: 400 });
    }

    let extractedData;
    try {
      // Try to parse the extractedData as JSON
      extractedData = JSON.parse(firstProfile.extractedData as string);
    } catch (error) {
      console.error('Failed to parse extractedData, using fallback data:', error);
      // Provide fallback data structure when JSON parsing fails
      extractedData = {
        personal: {
          name: 'Ahmad Yousuf',
          title: 'Software Developer',
          summary: 'Experienced developer with expertise in modern technologies',
          email: 'ahmad.yousuf@example.com',
          phone: '+1-xxx-xxx-xxxx',
          location: 'Your Location',
          photo: '',
          initials: 'AY',
          tagline: 'Building innovative solutions'
        },
        experience: [
          {
            company: 'Your Company',
            position: 'Software Developer',
            startDate: '2020',
            endDate: 'Present',
            description: 'Developing software solutions and applications'
          }
        ],
        education: [
          {
            institution: 'Your University',
            degree: 'Computer Science',
            graduationDate: '2020',
            gpa: '3.8'
          }
        ],
        skills: ['JavaScript', 'TypeScript', 'React', 'Node.js'],
        projects: [],
        certifications: [],
        contact: {
          email: 'ahmad.yousuf@example.com',
          phone: '+1-xxx-xxx-xxxx',
          linkedin: '',
          github: '',
          website: ''
        }
      };
    }

    const generatedPortfoliosList = [];

    // Generate requested portfolio types
    for (const portfolioType of portfolioTypes) {
      let portfolioData;

      switch (portfolioType) {
        case 'VersionKAZ':
          portfolioData = generateVersionKAZ(extractedData);
          break;
        case 'VersionN1':
          portfolioData = generateVersionN1(extractedData);
          break;
        default:
          console.warn(`Unknown portfolio type: ${portfolioType}`);
          continue;
      }

      // Save generated portfolio
      const [savedPortfolio] = await db.insert(generatedPortfolios).values({
        uuProfileId,
        userId: session.user.id,
        portfolioType,
        portfolioData: JSON.stringify(portfolioData)
      }).returning();

      if (!savedPortfolio) {
        return NextResponse.json({ error: 'Failed to save portfolio' }, { status: 500 });
      }

      generatedPortfoliosList.push({
        id: savedPortfolio.id,
        type: portfolioType,
        data: portfolioData,
        createdAt: savedPortfolio.createdAt
      });
    }

    return NextResponse.json({
      success: true,
      portfolios: generatedPortfoliosList,
      message: `Generated ${generatedPortfoliosList.length} portfolio(s) successfully`
    });

  } catch (error) {
    console.error('Portfolio generation error:', error);
    return NextResponse.json({ 
      error: 'Failed to generate portfolios' 
    }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const uuProfileId = searchParams.get('uuProfileId');

    let query = db
      .select()
      .from(generatedPortfolios)
      .where(eq(generatedPortfolios.userId, session.user.id));

    if (uuProfileId) {
      query = db
        .select()
        .from(generatedPortfolios)
        .where(
          eq(generatedPortfolios.userId, session.user.id) &&
          eq(generatedPortfolios.uuProfileId, uuProfileId)
        );
    }

    const portfolios = await query;

    const portfoliosList = portfolios.map(portfolio => ({
      id: portfolio.id,
      uuProfileId: portfolio.uuProfileId,
      type: portfolio.portfolioType,
      data: JSON.parse(portfolio.portfolioData as string),
      createdAt: portfolio.createdAt,
      isActive: portfolio.isActive === 'true'
    }));

    return NextResponse.json({
      success: true,
      portfolios: portfoliosList,
      count: portfoliosList.length
    });

  } catch (error) {
    console.error('Portfolio retrieval error:', error);
    return NextResponse.json({ 
      error: 'Failed to retrieve portfolios' 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const portfolioId = searchParams.get('portfolioId');

    if (!portfolioId) {
      return NextResponse.json({ error: 'Portfolio ID is required' }, { status: 400 });
    }

    // Delete portfolio (only if owned by user)
    const result = await db
      .delete(generatedPortfolios)
      .where(
        eq(generatedPortfolios.id, portfolioId) &&
        eq(generatedPortfolios.userId, session.user.id)
      )
      .returning();

    if (result.length === 0) {
      return NextResponse.json({ error: 'Portfolio not found or not authorized' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'Portfolio deleted successfully'
    });

  } catch (error) {
    console.error('Portfolio deletion error:', error);
    return NextResponse.json({ 
      error: 'Failed to delete portfolio' 
    }, { status: 500 });
  }
}