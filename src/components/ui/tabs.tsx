"use client";
import * as React from "react";
import { cn } from "@/lib/utils";

type TabsContextType = {
	value: string;
	setValue: (v: string) => void;
};

const TabsContext = React.createContext<TabsContextType | null>(null);

export function Tabs({
	defaultValue,
	value: controlled,
	onValueChange,
	className,
	children,
}: {
	defaultValue?: string;
	value?: string;
	onValueChange?: (v: string) => void;
	className?: string;
	children: React.ReactNode;
}) {
	const [uncontrolled, setUncontrolled] = React.useState(defaultValue ?? "");
	const isControlled = controlled !== undefined;
	const value = isControlled ? (controlled as string) : uncontrolled;
	const setValue = (v: string) => {
		if (!isControlled) setUncontrolled(v);
		onValueChange?.(v);
	};

	return (
		<TabsContext.Provider value={{ value, setValue }}>
			<div className={cn("w-full", className)}>{children}</div>
		</TabsContext.Provider>
	);
}

export function TabsList({ className, children }: { className?: string; children: React.ReactNode }) {
	return (
		<div
			role="tablist"
			className={cn(
				"inline-flex flex-wrap items-center gap-1 rounded-lg border border-gray-800/60 bg-neutral-950/60 p-1",
				className
			)}
		>
			{children}
		</div>
	);
}

export function TabsTrigger({
	value,
	children,
	className,
}: {
	value: string;
	children: React.ReactNode;
	className?: string;
}) {
	const ctx = React.useContext(TabsContext);
	if (!ctx) throw new Error("TabsTrigger must be used within Tabs");
	const active = ctx.value === value;
	return (
		<button
			role="tab"
			aria-selected={active}
			onClick={() => ctx.setValue(value)}
			className={cn(
				"relative inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-xs sm:text-sm transition-colors",
				active
					? "bg-white/5 text-cyan-300 ring-1 ring-cyan-400/20"
					: "text-gray-300 hover:text-cyan-300 hover:bg-white/5",
				className
			)}
		>
			{children}
		</button>
	);
}

export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
	const ctx = React.useContext(TabsContext);
	if (!ctx) throw new Error("TabsContent must be used within Tabs");
	const active = ctx.value === value;
	return (
		<div role="tabpanel" hidden={!active} className={cn(active ? "block" : "hidden", className)}>
			{children}
		</div>
	);
}

export default Tabs;

