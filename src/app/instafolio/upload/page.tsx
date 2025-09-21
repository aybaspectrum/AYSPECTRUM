import React from "react";
import { EnhancedInstafolio } from "@/components/EnhancedInstafolio";

export const dynamic = "force-dynamic";

export default function UploadPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gradient bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🚀 Enhanced CV Upload
          </h1>
          <p className="text-gray-600 mt-2">
            Upload your CV and let AI generate a professional portfolio for you
          </p>
        </div>
        
        {/* Direct Enhanced Instafolio Component */}
        <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-blue-500">
          <EnhancedInstafolio />
        </div>
      </div>
    </div>
  );
}