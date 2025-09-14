import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ParallaxLinks, type ParallaxLink } from "@/components/ui/parallax-links";
import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { Callout } from "@/components/ui/callout";

export const metadata: Metadata = {
  title: "SpectrumX Whitepaper",
  description: "Overview of Spectrum’s strategic orchestration platform and market positioning.",
  openGraph: {
    title: "SpectrumX Whitepaper",
    description: "The Spectrum layer: visualization, workflow design, and observability for agentic systems.",
    type: "article",
    images: [
      { url: "/spectrumx/whitepaper/opengraph-image", width: 1200, height: 630, alt: "SpectrumX Whitepaper" },
    ],
  },
};

export default function SpectrumXWhitepaperPage() {
  const references: ParallaxLink[] = [
    { href: "https://milvus.io/ai-quick-reference/what-are-the-challenges-of-designing-multiagent-systems", title: "Milvus: MAS Challenges", image: "/logo2.PNG" },
    { href: "https://www.ibm.com/think/insights/top-ai-agent-frameworks", title: "IBM: Agent Frameworks", image: "/logo1.png" },
    { href: "https://blog.langchain.com/how-to-think-about-agent-frameworks/", title: "LangChain Blog", image: "/logo1.png" },
    { href: "https://galileo.ai/blog/challenges-monitoring-multi-agent-systems", title: "Galileo: Monitoring MAS", image: "/logo1.png" },
    { href: "https://cloud.google.com/products/agent-builder", title: "Vertex Agent Builder", image: "/logo1.png" },
    { href: "https://www.salesforce.com/agentforce/ai-agents/platform/", title: "Salesforce Agent Platform", image: "/logo1.png" },
  ];

  return (
    <section className="space-y-8 container mx-auto px-4">
      <BrandSectionHeader
        eyebrow="Whitepaper"
        title="The Spectrum Layer"
        subtitle="A strategy‑first layer that turns intent into governed, observable, multi‑agent execution."
      />

      <Tabs defaultValue="summary" className="space-y-6 max-w-4xl">
        <Callout>
          This is an overview for quick scanning. For deeper technical detail and examples, see the docs and templates.
        </Callout>
        <TabsList>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="complexity">Complexity Crisis</TabsTrigger>
          <TabsTrigger value="spectrum-layer">Spectrum Layer</TabsTrigger>
          <TabsTrigger value="market">Market & Compete</TabsTrigger>
          <TabsTrigger value="industries">Industries</TabsTrigger>
          <TabsTrigger value="flywheel">X ↔ V Flywheel</TabsTrigger>
          <TabsTrigger value="roadmap">Roadmap</TabsTrigger>
          <TabsTrigger value="references">References</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <p className="text-gray-300">
            A human‑centric orchestration layer that maps strategy (why/what) to agentic execution (how) — with clarity, control, and feedback.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h3 className="font-semibold mb-1">Why now</h3>
              <p className="text-gray-400 text-sm">Agent adoption is rising fast; observability and governance lag behind.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h3 className="font-semibold mb-1">What Spectrum does</h3>
              <p className="text-gray-400 text-sm">Strategic visualization, agentic workflow design, and runtime observability.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h3 className="font-semibold mb-1">Outcomes</h3>
              <p className="text-gray-400 text-sm">Ship faster with less risk — measurable cost, quality, and compliance gains.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="complexity" className="space-y-3">
          <h3 className="text-xl font-semibold">The Coming Storm</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            <li>Contextual overload and observability gaps</li>
            <li>Coordination overhead and resource conflict</li>
            <li>Emergent behavior and unpredictability</li>
            <li>Strategic drift and ROI erosion</li>
          </ul>
        </TabsContent>

        <TabsContent value="spectrum-layer" className="space-y-3">
          <h3 className="text-xl font-semibold">The Spectrum Layer</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Strategic Visualization</h4>
              <p className="text-gray-400 text-sm">Drag-and-drop maps/roadmaps that express strategic intent.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Agentic Designer</h4>
              <p className="text-gray-400 text-sm">Templates, roles, tools, goals—abstracting low-level frameworks.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Observability</h4>
              <p className="text-gray-400 text-sm">Dashboards, cost tracking, and human-in-the-loop checkpoints.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="market" className="space-y-3">
          <h3 className="text-xl font-semibold">Market & Competitive Position</h3>
          <p className="text-gray-400 text-sm">Bridging dev frameworks and enterprise platforms with a strategy-first, vendor-agnostic layer.</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Opportunity</h4>
              <p className="text-gray-400 text-sm">Riding AI, MLOps, Low-Code, and Agent Ops growth curves.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Differentiation</h4>
              <p className="text-gray-400 text-sm">“Low floor, high ceiling” builder with deep governance and observability.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="industries" className="space-y-3">
          <h3 className="text-xl font-semibold">Shared Value: Essential Industries</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Food</h4>
              <p className="text-gray-400 text-sm">Agridata Global & Local Harvest Co-op: precision decisions and waste reduction.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Power</h4>
              <p className="text-gray-400 text-sm">Voltara Energy & Main Street Microgrid: resilient, efficient grids.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Systems</h4>
              <p className="text-gray-400 text-sm">Global Logistics Corp & City Cycles: predictive routing and dispatch.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Education</h4>
              <p className="text-gray-400 text-sm">GLU & Ms. Davis: personalized paths with human oversight.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="flywheel" className="space-y-3">
          <h3 className="text-xl font-semibold">SpectrumX ↔ SpectrumV Flywheel</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            <li>Enterprise revenue funds core R&D</li>
            <li>Community drives adoption, templates, and feedback</li>
            <li>Product hardening cycles accelerate</li>
          </ul>
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-3">
          <h3 className="text-xl font-semibold">Roadmap</h3>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            <li>Deepen intelligence: suggestions and risk surfacing</li>
            <li>Expand ecosystem: more integrations and templates</li>
            <li>Democratize access: simpler UX and education</li>
          </ul>
        </TabsContent>

        <TabsContent value="references" className="space-y-3">
          <h3 className="text-xl font-semibold">References</h3>
          <ParallaxLinks items={references} />
        </TabsContent>
      </Tabs>
    </section>
  );
}
