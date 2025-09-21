'use client';

import { useSession } from 'next-auth/react';
import { EnhancedInstafolio } from '@/components/EnhancedInstafolio';
import { FullAuthSection } from '@/components/auth/GoogleAuthButton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, FileText, Zap } from 'lucide-react';

interface InstafolioRouterProps {
  children?: React.ReactNode;
  forceEnhanced?: boolean;
}

export function InstafolioRouter({ children, forceEnhanced = false }: InstafolioRouterProps) {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Original Form-Based Instafolio - Only show if not forcing enhanced */}
      {!forceEnhanced && (
        <div className="bg-white">
          {children}
        </div>
      )}

      {/* Enhanced Upload Feature - Available for Demo */}
      <div className={forceEnhanced ? "" : "border-t-2 border-gray-200 my-8"}>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Feature Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Enhanced CV Upload Feature {!session?.user && "(Demo Mode)"}
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Upload your CV or resume to automatically generate multiple professional portfolios with AI-powered data extraction
                {!session?.user && " (Sign in for full functionality)"}
              </p>
            </div>

            {/* Feature Benefits */}
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <Card className="text-center">
                <CardHeader>
                  <Upload className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <CardTitle>Smart Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Upload PDF, DOC, Excel files or connect Google Docs/Sheets. Our AI extracts all relevant information automatically.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <FileText className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <CardTitle>Auto Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Generate both VersionKAZ (creative) and VersionN1 (minimal) portfolios from your data instantly.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardHeader>
                  <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                  <CardTitle>Multiple Versions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Create and manage multiple portfolio versions for different purposes and audiences.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Instafolio Component */}
            <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-blue-500">
              <h3 className="text-2xl font-bold text-center mb-6 text-blue-600">
                🚀 Enhanced CV Upload Feature {forceEnhanced ? "" : "- Test Version"}
              </h3>
              {forceEnhanced ? (
                <EnhancedInstafolio />
              ) : (
                <div className="text-center p-8 bg-blue-50 rounded-lg">
                  <p className="text-lg text-gray-700 mb-4">
                    This is the Enhanced Instafolio component area!
                  </p>
                  <p className="text-gray-600">
                    The CV upload interface would appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sign-in Prompt for Non-Auth Users */}
      {!session?.user && !forceEnhanced && (
        <div className="border-t-2 border-gray-200 my-8">
          <FullAuthSection />
        </div>
      )}
    </div>
  );
}