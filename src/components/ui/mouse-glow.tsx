"use client";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MouseGlowProps {
	size?: number; // px
	intensity?: number; // 0..1
	className?: string;
}

export function MouseGlow({ size = 180, intensity = 0.55, className }: MouseGlowProps) {
	const ref = useRef<HTMLDivElement | null>(null);
	const [pos, setPos] = useState({ x: -9999, y: -9999 });

	useEffect(() => {
		function onMove(e: MouseEvent) {
			setPos({ x: e.clientX, y: e.clientY });
		}
		window.addEventListener("mousemove", onMove, { passive: true });
		return () => window.removeEventListener("mousemove", onMove);
	}, []);

	return (
		<div
			ref={ref}
			className={cn("pointer-events-none fixed inset-0 z-10", className)}
			aria-hidden
		>
			<div
				className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
				style={{
					left: pos.x,
					top: pos.y,
					width: size,
					height: size,
					background: `radial-gradient(closest-side, rgba(0, 200, 255, ${intensity}), rgba(0,0,0,0))`,
					filter: "blur(24px)",
					mixBlendMode: "screen",
				}}
			/>
		</div>
	);
}

export default MouseGlow;
