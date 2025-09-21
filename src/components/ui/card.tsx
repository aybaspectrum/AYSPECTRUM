"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children?: React.ReactNode }) {
	return (
		<div className={cn("rounded-xl border border-white/15 bg-[#0B0B0B]/90 backdrop-blur-xl shadow-2xl", className)}>
			{children}
		</div>
	);
}

export function CardHeader({ className, children }: { className?: string; children?: React.ReactNode }) {
	return <div className={cn("px-5 pt-5 pb-3", className)}>{children}</div>;
}

export function CardTitle({ className, children, ...rest }: React.HTMLAttributes<HTMLHeadingElement>) {
	return <h3 className={cn("text-sm font-semibold text-white", className)} {...rest}>{children}</h3>;
}

export function CardDescription({ className, children }: { className?: string; children?: React.ReactNode }) {
	return <p className={cn("text-sm text-gray-400", className)}>{children}</p>;
}

export function CardContent({ className, children }: { className?: string; children?: React.ReactNode }) {
	return <div className={cn("px-5 pb-5", className)}>{children}</div>;
}
