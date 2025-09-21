'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Download, Share, Trash2 } from 'lucide-react';

interface PortfolioData {
  id: string;
  type: 'VersionKAZ' | 'VersionN1';
  data: any;
  createdAt: string;
  isActive: boolean;
}

interface PortfolioPreviewProps {
  portfolios: PortfolioData[];
  onPreview: (portfolio: PortfolioData) => void;
  onDelete: (portfolioId: string) => void;
  onSelect: (portfolio: PortfolioData) => void;
}

export function PortfolioPreview({ 
  portfolios, 
  onPreview, 
  onDelete, 
  onSelect 
}: PortfolioPreviewProps) {
  const [selectedPortfolio, setSelectedPortfolio] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getPortfolioTitle = (portfolio: PortfolioData) => {
    if (portfolio.type === 'VersionKAZ') {
      return portfolio.data.site?.title || 'Creative Portfolio';
    } else {
      return portfolio.data.header?.name || 'Professional Portfolio';
    }
  };

  const getPortfolioDescription = (portfolio: PortfolioData) => {
    if (portfolio.type === 'VersionKAZ') {
      return portfolio.data.site?.description || 'A creative showcase of professional work';
    } else {
      return portfolio.data.meta?.description || 'A clean, professional portfolio';
    }
  };

  const handleSelect = (portfolio: PortfolioData) => {
    setSelectedPortfolio(portfolio.id);
    onSelect(portfolio);
  };

  if (portfolios.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 mb-4">
          <Eye className="mx-auto h-12 w-12" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Portfolios Generated</h3>
        <p className="text-gray-500">Upload your CV to generate portfolio previews</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Generated Portfolios</h3>
        <p className="text-gray-600">
          Choose from different portfolio styles created from your uploaded files
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {portfolios.map((portfolio) => (
          <div
            key={portfolio.id} 
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg
              ${selectedPortfolio === portfolio.id 
                ? 'ring-2 ring-blue-500 shadow-lg' 
                : 'hover:shadow-md'
              }
            `}
            onClick={() => handleSelect(portfolio)}
          >
            <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">
                    {getPortfolioTitle(portfolio)}
                  </CardTitle>
                  <CardDescription>
                    {getPortfolioDescription(portfolio)}
                  </CardDescription>
                </div>
                <Badge 
                  variant={portfolio.type === 'VersionKAZ' ? 'default' : 'secondary'}
                  className="ml-2"
                >
                  {portfolio.type}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Portfolio Stats */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Created:</span>
                  <p className="font-medium">{formatDate(portfolio.createdAt)}</p>
                </div>
                <div>
                  <span className="text-gray-500">Style:</span>
                  <p className="font-medium">
                    {portfolio.type === 'VersionKAZ' ? 'Creative' : 'Minimal'}
                  </p>
                </div>
              </div>

              {/* Portfolio Preview Data */}
              {portfolio.type === 'VersionKAZ' && portfolio.data.experiences && (
                <div className="text-sm">
                  <span className="text-gray-500">Contains:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    <Badge variant="outline" className="text-xs">
                      {portfolio.data.experiences.length} Experience{portfolio.data.experiences.length !== 1 ? 's' : ''}
                    </Badge>
                    {portfolio.data.education && (
                      <Badge variant="outline" className="text-xs">
                        {portfolio.data.education.length} Education
                      </Badge>
                    )}
                    {portfolio.data.skills && (
                      <Badge variant="outline" className="text-xs">
                        {portfolio.data.skills.length} Skills
                      </Badge>
                    )}
                  </div>
                </div>
              )}

              {portfolio.type === 'VersionN1' && portfolio.data.sections && (
                <div className="text-sm">
                  <span className="text-gray-500">Sections:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {Object.keys(portfolio.data.sections).map((section) => (
                      <Badge key={section} variant="outline" className="text-xs">
                        {section.charAt(0).toUpperCase() + section.slice(1)}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    onPreview(portfolio);
                  }}
                  className="flex-1"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Preview
                </Button>
                
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    // TODO: Implement download functionality
                  }}
                >
                  <Download className="h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    // TODO: Implement share functionality
                  }}
                >
                  <Share className="h-4 w-4" />
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    onDelete(portfolio.id);
                  }}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
            </Card>
          </div>
        ))}
      </div>

      {selectedPortfolio && (
        <div className="text-center py-4">
          <p className="text-sm text-gray-600 mb-4">
            Selected portfolio will be used as your active portfolio
          </p>
          <Button 
            onClick={() => {
              const selected = portfolios.find(p => p.id === selectedPortfolio);
              if (selected) {
                onSelect(selected);
              }
            }}
            size="lg"
          >
            Use Selected Portfolio
          </Button>
        </div>
      )}
    </div>
  );
}