import React from "react";
import { cn } from "@/lib/utils";

type Props = {
	className?: string;
	rows?: number;
	cols?: number;
};

// Subtle animated background grid of boxes for decorative purposes
export function BackgroundBoxes({ className, rows = 10, cols = 14 }: Props) {
	const total = rows * cols;
	const boxes = React.useMemo(() => Array.from({ length: total }, (_, i) => i), [total]);

	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute inset-0 z-0",
				// dark overlay to keep focus on foreground content
				className,
			)}
		>
			<div
				className="absolute inset-0 grid"
				style={{
					gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
					gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
				}}
			>
				{boxes.map((i) => (
					<div
						key={i}
						className={cn(
							"border border-white/5 bg-white/[0.02]",
							// soft shimmer using the built-in pulse animation with staggered delays
							"animate-pulse",
						)}
						style={{ animationDelay: `${(i % cols) * 0.04}s` }}
					/>
				))}
			</div>

			{/* edge fade + slight tint */}
			<div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
			<div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 via-transparent to-purple-500/5" />
		</div>
	);
}

export default BackgroundBoxes;

