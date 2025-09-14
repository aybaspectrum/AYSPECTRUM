"use client";
import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ScenarioCard({
  title,
  description,
  icon,
  className,
  children,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Card className={cn("h-full", className)}>
      <CardHeader className="flex flex-row items-start gap-3">
        {icon ? <div className="mt-0.5 text-white/80">{icon}</div> : null}
        <div>
          <CardTitle className="text-base">{title}</CardTitle>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </div>
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
}
