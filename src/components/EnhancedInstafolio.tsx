'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { CVUploader } from './CVUploader';
import { PortfolioPreview } from './PortfolioPreview';
import { GoogleAuthButton, FullAuthSection } from '@/components/auth/GoogleAuthButton';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// Temporary Alert components until module resolution is fixed
const Alert = ({ children, variant, className = "" }: { children: React.ReactNode; variant?: string; className?: string }) => (
  <div className={`relative w-full rounded-lg border p-4 ${variant === 'destructive' ? 'border-red-500/50 text-red-400 bg-red-950/20' : 'border-white/20 text-white bg-white/5'} ${className}`}>
    {children}
  </div>
);

const AlertDescription = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`text-sm [&_p]:leading-relaxed ${className}`}>
    {children}
  </div>
);
import { Loader2, Upload, Eye, CheckCircle } from 'lucide-react';

interface ExtractedData {
  uuProfileId: string;
  extractedData: any;
  processedFiles: number;
}

interface PortfolioData {
  id: string;
  type: 'VersionKAZ' | 'VersionN1';
  data: any;
  createdAt: string;
  isActive: boolean;
}

export function EnhancedInstafolio() {
  const { data: session } = useSession();
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const [portfolios, setPortfolios] = useState<PortfolioData[]>([]);
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioData | null>(null);

  // Load existing portfolios on mount
  useEffect(() => {
    if (session?.user?.id) {
      loadPortfolios();
    }
  }, [session]);

  const loadPortfolios = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/portfolio/generate');
      if (response.ok) {
        const data = await response.json();
        setPortfolios(data.portfolios || []);
      }
    } catch (error) {
      console.error('Error loading portfolios:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDataExtracted = async (data: ExtractedData) => {
    setExtractedData(data);
    setGenerating(true);
    setError(null);

    try {
      // Generate portfolios from extracted data
      const response = await fetch('/api/portfolio/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          uuProfileId: data.uuProfileId,
          portfolioTypes: ['VersionKAZ', 'VersionN1']
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate portfolios');
      }

      const result = await response.json();
      setPortfolios(result.portfolios);

    } catch (error) {
      console.error('Portfolio generation error:', error);
      setError(error instanceof Error ? error.message : 'Failed to generate portfolios');
    } finally {
      setGenerating(false);
    }
  };

  const handlePreview = (portfolio: PortfolioData) => {
    // TODO: Open portfolio preview in modal or new tab
    console.log('Preview portfolio:', portfolio);
    setSelectedPortfolio(portfolio);
  };

  const handleDelete = async (portfolioId: string) => {
    if (!confirm('Are you sure you want to delete this portfolio?')) {
      return;
    }

    try {
      const response = await fetch(`/api/portfolio/generate?portfolioId=${portfolioId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setPortfolios(prev => prev.filter(p => p.id !== portfolioId));
      } else {
        const errorData = await response.json();
        setError(errorData.error || 'Failed to delete portfolio');
      }
    } catch (error) {
      console.error('Delete error:', error);
      setError('Failed to delete portfolio');
    }
  };

  const handleSelect = (portfolio: PortfolioData) => {
    setSelectedPortfolio(portfolio);
    // TODO: Set as active portfolio
    console.log('Selected portfolio:', portfolio);
  };

  if (!session?.user) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">🚀 Enhanced CV Upload</CardTitle>
          <CardDescription>
            Sign in with Google to access AI-powered portfolio generation with permanent storage
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div className="p-4 border rounded-lg">
              <Upload className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <h3 className="font-semibold">Smart Upload</h3>
              <p className="text-sm text-gray-600">Upload PDF, DOC, Excel files</p>
            </div>
            <div className="p-4 border rounded-lg">
              <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <h3 className="font-semibold">AI Processing</h3>
              <p className="text-sm text-gray-600">Extract data automatically</p>
            </div>
            <div className="p-4 border rounded-lg">
              <Eye className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <h3 className="font-semibold">Multiple Versions</h3>
              <p className="text-sm text-gray-600">Generate different portfolios</p>
            </div>
          </div>
          
          <div className="text-center">
            <GoogleAuthButton />
          </div>
          
          <div className="text-center text-sm text-gray-500">
            <p>Or use the basic form-based editor without signing in</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Authentication Header */}
      <div className="flex justify-between items-center bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Enhanced Instafolio</h1>
          <p className="text-lg text-gray-600">
            Upload your CV/Resume to automatically generate professional portfolios
          </p>
        </div>
        <div className="text-right">
          <GoogleAuthButton showUserInfo={true} variant="outline" />
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="upload" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="upload" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload & Generate
          </TabsTrigger>
          <TabsTrigger value="manage" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Manage Portfolios
            {portfolios.length > 0 && (
              <span className="ml-1 bg-blue-500 text-white text-xs rounded-full px-2 py-0.5">
                {portfolios.length}
              </span>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Upload Your Files</CardTitle>
              <CardDescription>
                Upload your CV, resume, or other professional documents
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CVUploader onDataExtracted={handleDataExtracted} />
            </CardContent>
          </Card>

          {extractedData && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Step 2: Data Extracted Successfully
                </CardTitle>
                <CardDescription>
                  Processed {extractedData.processedFiles} file(s) and extracted your profile information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Name:</span>
                    <p className="font-medium">{extractedData.extractedData.personal?.name || 'Not found'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Title:</span>
                    <p className="font-medium">{extractedData.extractedData.personal?.title || 'Not found'}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Experience:</span>
                    <p className="font-medium">{extractedData.extractedData.experience?.length || 0} entries</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Skills:</span>
                    <p className="font-medium">{extractedData.extractedData.skills?.length || 0} listed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {generating && (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Generating Portfolios</h3>
                  <p className="text-sm text-gray-600">Creating VersionKAZ and VersionN1 portfolios...</p>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="manage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Generated Portfolios</CardTitle>
              <CardDescription>
                Manage and preview your automatically generated portfolios
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mr-2" />
                  Loading portfolios...
                </div>
              ) : (
                <PortfolioPreview
                  portfolios={portfolios}
                  onPreview={handlePreview}
                  onDelete={handleDelete}
                  onSelect={handleSelect}
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}