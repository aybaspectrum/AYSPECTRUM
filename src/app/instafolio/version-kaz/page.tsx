export const dynamic = "force-dynamic";

export default function VersionKAZPage() {
	const embedUrl = "/api/portfolio/html";
	const snippet = `<iframe src="${embedUrl}" style="width:100%;min-height:800px;border:0;" loading="lazy" title="InstaFolio"></iframe>`;
	return (
		<div className="relative">
			{/* Top-right hover info */}
			<div className="absolute right-0 top-0 z-10">
				<div className="group relative">
					<button className="rounded-md border border-neutral-800 bg-[#121212] px-3 py-1.5 text-xs text-gray-300 hover:bg-[#171717]">
						Embed Info
					</button>
					<div className="pointer-events-none absolute right-0 mt-2 hidden w-[420px] max-w-[90vw] translate-y-1 rounded-md border border-neutral-800 bg-[#0f0f0f] p-3 shadow-xl group-hover:block">
						<div className="text-xs font-semibold text-gray-200">Embed this version</div>
						<div className="mt-2 rounded border border-neutral-800 bg-black/50 p-2">
							<pre className="whitespace-pre-wrap break-all text-[11px] text-gray-300">{snippet}</pre>
						</div>
						<div className="mt-2 text-[11px] text-gray-400">
							Source: <code className="text-gray-300">{embedUrl}</code>
						</div>
					</div>
				</div>
			</div>

			{/* Embedded view */}
			<div className="h-[75vh] w-full overflow-hidden rounded border border-neutral-800 bg-black/50">
				<iframe src={embedUrl} title="InstaFolio VersionKAZ" className="h-full w-full" style={{ border: 0 }} loading="lazy" />
			</div>
		</div>
	);
}
