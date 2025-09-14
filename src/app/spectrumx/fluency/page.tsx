import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Metadata } from "next";
import BrandSectionHeader from "@/components/ui/brand-section-header";
import { Callout } from "@/components/ui/callout";

export const metadata: Metadata = {
  title: "AI Fluency | SpectrumX",
  description: "Competencies for effective human–AI collaboration across delegation, description, discernment, and diligence.",
  openGraph: {
    title: "AI Fluency | SpectrumX",
    description: "Collaborate effectively with AI across four competencies.",
    images: [
      { url: "/spectrumx/fluency/opengraph-image", width: 1200, height: 630, alt: "AI Fluency | SpectrumX" },
    ],
  },
};

export default function AIFluencyPage() {
  return (
    <section className="space-y-8 container mx-auto px-4">
      <BrandSectionHeader
        eyebrow="Fluency"
        title="AI Fluency Framework"
        subtitle="Work with AI effectively, efficiently, ethically, and safely across four core competencies."
      />

      <Tabs defaultValue="overview" className="space-y-6 max-w-4xl">
        <Callout variant="info">
          Fluency grows with practice. Start with examples, then iterate using description ↔ discernment.
        </Callout>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="delegation">Delegation</TabsTrigger>
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="discernment">Discernment</TabsTrigger>
          <TabsTrigger value="diligence">Diligence</TabsTrigger>
          <TabsTrigger value="foundations">Foundations</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h3 className="font-semibold mb-1">Definition</h3>
              <p className="text-gray-400 text-sm">Collaborating with AI to achieve outcomes that are effective, efficient, ethical, and safe.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h3 className="font-semibold mb-1">Collaboration modes</h3>
              <ul className="text-gray-400 text-sm list-disc list-inside space-y-1">
                <li><strong>Automation</strong>: AI completes specific tasks from your instructions.</li>
                <li><strong>Augmentation</strong>: You and AI co-create; thinking + execution partners.</li>
                <li><strong>Agency</strong>: You configure AI to operate independently on your behalf.</li>
              </ul>
            </div>
          </div>
          <div className="rounded-lg border border-gray-800/60 p-4">
            <h3 className="font-semibold mb-1">Why it matters</h3>
            <p className="text-gray-400 text-sm">Combine human strengths — judgment, creativity, ethics — with AI’s speed, scale, and pattern power.</p>
          </div>
        </TabsContent>

        <TabsContent value="delegation" className="space-y-3">
          <h3 className="text-xl font-semibold">Delegation</h3>
          <p className="text-gray-300">
            Thoughtfully decide what to do yourself, what to collaborate on with AI, and what to let AI handle.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Problem Awareness</h4>
              <p className="text-gray-400 text-sm">Clarify goals and the nature of the work before involving AI.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Platform Awareness</h4>
              <p className="text-gray-400 text-sm">Understand different AI systems’ capabilities and limits.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Task Delegation</h4>
              <p className="text-gray-400 text-sm">Distribute work to leverage human and AI strengths.</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            Effective delegation requires both domain expertise and understanding of AI. The goal isn’t full automation,
            but the best human–AI partnership for your outcome.
          </p>
        </TabsContent>

        <TabsContent value="description" className="space-y-3">
          <h3 className="text-xl font-semibold">Description</h3>
          <p className="text-gray-300">Communicate in ways that create a productive collaborative environment.</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Product Description</h4>
              <p className="text-gray-400 text-sm">Define outputs, format, audience, and style.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Process Description</h4>
              <p className="text-gray-400 text-sm">Guide how AI should approach the request.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Performance Description</h4>
              <p className="text-gray-400 text-sm">Set behavior: concise vs. detailed, challenging vs. supportive.</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            AI can’t read your mind. Clear communication up front saves time and improves results.
          </p>
        </TabsContent>

        <TabsContent value="discernment" className="space-y-3">
          <h3 className="text-xl font-semibold">Discernment</h3>
          <p className="text-gray-300">Thoughtfully evaluate AI outputs, processes, and behaviors.</p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Product Discernment</h4>
              <p className="text-gray-400 text-sm">Assess accuracy, appropriateness, coherence, relevance.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Process Discernment</h4>
              <p className="text-gray-400 text-sm">Check reasoning quality, logic, and attention to instructions.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Performance Discernment</h4>
              <p className="text-gray-400 text-sm">Evaluate interaction style and collaboration fit.</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">Description and Discernment form a continuous feedback loop.</p>
        </TabsContent>

        <TabsContent value="diligence" className="space-y-3">
          <h3 className="text-xl font-semibold">Diligence</h3>
          <p className="text-gray-300">Ensure interactions are responsible and aligned with standards.</p>
          <ul className="list-disc list-inside text-gray-400 space-y-1">
            <li>Protect privacy and sensitive data</li>
            <li>Cite sources and note uncertainty</li>
            <li>Monitor for bias, hallucinations, and drift</li>
            <li>Use human oversight for high-impact decisions</li>
          </ul>
        </TabsContent>

        <TabsContent value="foundations" className="space-y-3">
          <h3 className="text-xl font-semibold">Foundations: Generative AI</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">What it is</h4>
              <p className="text-gray-400 text-sm">Generates new content (text, images, code), not just analysis.</p>
              <p className="text-gray-400 text-sm mt-2">Enabled by transformers, massive data, and compute at scale.</p>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">How it learns</h4>
              <p className="text-gray-400 text-sm">Two stages: pre-training (pattern learning) and fine-tuning (instruction following).</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Capabilities</h4>
              <ul className="text-gray-400 text-sm list-disc list-inside space-y-1">
                <li>Versatile across tasks</li>
                <li>Conversational awareness</li>
                <li>Tool and data integrations</li>
              </ul>
            </div>
            <div className="rounded-lg border border-gray-800/60 p-4">
              <h4 className="font-semibold mb-1">Limitations</h4>
              <ul className="text-gray-400 text-sm list-disc list-inside space-y-1">
                <li>Knowledge cutoffs and hallucinations</li>
                <li>Context window constraints</li>
                <li>Challenges with complex reasoning</li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
