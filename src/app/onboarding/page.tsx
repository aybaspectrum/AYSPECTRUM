"use client";
import { useState, useCallback, useEffect } from "react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { PlaceholdersAndVanishInput } from "@/components/ui/placeholders-and-vanish-input";
import { TracingBeam } from "@/components/ui/tracing-beam";
import { motion, AnimatePresence } from "framer-motion";
import Boxes from "@/components/ui/boxes";

// Stage configuration for the onboarding flow
const STAGES = [
  {
    key: "intent" as const,
    title: "What brings you clarity?",
    placeholders: [
      "What question keeps you awake at night?",
      "What decision feels just out of reach?", 
      "What pattern do you need to understand?",
      "What insight would unlock your next chapter?"
    ] as string[],
    narrative: "Every journey begins with a question that matters..."
  },
  {
    key: "friction" as const,
    title: "What creates tension?",
    placeholders: [
      "What feels stuck or overwhelming?",
      "What pattern keeps repeating?",
      "What assumption might be limiting you?",
      "What complexity needs untangling?"
    ] as string[],
    narrative: "Tension reveals the edges where growth happens..."
  },
  {
    key: "desired_change" as const,
    title: "What would shift feel like?",
    placeholders: [
      "What would clarity unlock for you?",
      "How would resolution change your approach?",
      "What becomes possible when this resolves?",
      "What would this transformation enable?"
    ] as string[],
    narrative: "Vision crystallizes when we imagine what's possible..."
  },
  {
    key: "leverage" as const,
    title: "What strengths do you bring?",
    placeholders: [
      "What resources do you already have?",
      "What past successes inform this challenge?",
      "What skills or perspectives give you an edge?",
      "What support systems can you activate?"
    ] as string[],
    narrative: "Your unique combination of strengths is your path forward..."
  }
];

type StageKey = typeof STAGES[number]["key"];

interface OnboardingData {
  intent: string;
  friction: string;
  desired_change: string;
  leverage: string;
}

interface MicroInsight {
  text: string;
  method: "heuristic" | "ai" | "hybrid";
}

export default function OnboardingPage() {
  const [currentStage, setCurrentStage] = useState(0);
  const [data, setData] = useState<Partial<OnboardingData>>({});
  const [insights, setInsights] = useState<Record<StageKey, MicroInsight | null>>({
    intent: null,
    friction: null,
    desired_change: null,
    leverage: null,
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [synthesis, setSynthesis] = useState<any>(null);
  const [currentInput, setCurrentInput] = useState("");

  const currentStageConfig = STAGES[currentStage];

  // Guard clause for invalid stage
  if (!currentStageConfig) {
    return <div>Invalid stage</div>;
  }

  // Clear input when stage changes
  useEffect(() => {
    setCurrentInput("");
  }, [currentStage]);

  // Generate heuristic micro-insight (placeholder for AI/hybrid approach)
  const generateMicroInsight = useCallback((stageKey: StageKey, input: string): MicroInsight => {
    const insights = {
      intent: [
        "Your curiosity suggests a pattern-seeking mind ready for deeper understanding.",
        "This question reveals your drive to move from confusion to clarity.",
        "You're optimizing for insight over action - a wisdom-oriented approach.",
      ],
      friction: [
        "Tension often signals the gap between current reality and desired state.",
        "What feels stuck may be revealing hidden assumptions worth questioning.",
        "Complexity can be a sign that multiple valuable perspectives are at play.",
      ],
      desired_change: [
        "Your vision shows alignment between personal growth and external impact.",
        "This shift would create new possibilities for both learning and contribution.",
        "You're thinking systemically about how change ripples outward.",
      ],
      leverage: [
        "You're building on proven strengths rather than fixing weaknesses - wise approach.",
        "Your resource awareness suggests strategic thinking about sustainable progress.",
        "These assets create a unique foundation others can't easily replicate.",
      ],
    };

    const stageInsights = insights[stageKey];
    const randomInsight = stageInsights[Math.floor(Math.random() * stageInsights.length)];
    
    return {
      text: randomInsight || "Processing your insight...",
      method: "heuristic" // TODO: Replace with hybrid approach
    };
  }, []);

  const handleStageSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!currentInput.trim() || !currentStageConfig) return;

    setIsProcessing(true);

    // Update data
    const stageKey = currentStageConfig.key;
    const newData = { ...data, [stageKey]: currentInput };
    setData(newData);

    // Generate micro-insight
    const insight = generateMicroInsight(stageKey, currentInput);
    setInsights(prev => ({ ...prev, [stageKey]: insight }));

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsProcessing(false);

    // Clear current input
    setCurrentInput("");

    // Move to next stage or synthesis
    if (currentStage < STAGES.length - 1) {
      setTimeout(() => {
        setCurrentStage(prev => prev + 1);
      }, 800);
    } else {
      // Generate synthesis
      setTimeout(() => generateSynthesis(newData as OnboardingData), 1000);
    }
  }, [currentStage, data, currentStageConfig, currentInput, generateMicroInsight]);

  const generateSynthesis = useCallback((completeData: OnboardingData) => {
    // Placeholder synthesis generation - TODO: Replace with actual synthesis logic
    const themes = ["clarity-seeking", "growth-oriented", "systems-thinking"];
    const randomTheme = themes[Math.floor(Math.random() * themes.length)];
    
    setSynthesis({
      theme: randomTheme,
      tensions: ["uncertainty vs action", "complexity vs simplicity"],
      leveragePoint: "Your reflective nature combined with strategic thinking",
      suggestedFirstPath: "Start with small experiments to test your assumptions",
      reflectionFrame: "You're in a discovery phase where questions matter more than immediate answers."
    });
  }, []);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentInput(e.target.value);
  }, []);

  return (
  <div className="relative min-h-[calc(100vh-4rem)] text-white overflow-hidden">
      {/* Decorative background */}
      <Boxes className="opacity-[0.15]" />
      <div className="relative z-10 flex min-h-[calc(100vh-4rem)]">
        {/* Left Pane - Narrative & Progress */}
        <div className="w-1/2 flex flex-col justify-center items-start px-12 py-16">
          <TracingBeam className="w-full">
            <div className="space-y-8">
              {/* Progress indicator */}
              <div className="flex items-center space-x-2 mb-8">
                {STAGES.map((_, index) => (
                  <div
                    key={index}
                    className={`h-2 w-8 rounded-full transition-all duration-500 ${
                      index <= currentStage
                        ? "bg-cyan-400 shadow-lg shadow-cyan-400/50"
                        : "bg-gray-700"
                    }`}
                  />
                ))}
              </div>

              {/* Narrative text */}
              <motion.div
                key={currentStage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  ThinkOS
                </h1>
                
                <div className="text-lg text-gray-300 leading-relaxed">
                  {currentStageConfig.narrative}
                </div>

                {/* Show previous insights */}
                <div className="space-y-4">
                  {STAGES.slice(0, currentStage).map((stage, index) => {
                    const insight = insights[stage.key];
                    if (!insight) return null;
                    
                    return (
                      <motion.div
                        key={stage.key}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="p-4 bg-white/5 rounded-lg border border-cyan-400/20"
                      >
                        <div className="text-sm text-cyan-400 mb-1">{stage.title}</div>
                        <div className="text-sm text-gray-400">{insight.text}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </TracingBeam>
        </div>

        {/* Right Pane - Input & Interaction */}
        <div className="w-1/2 flex flex-col justify-center items-center px-12 py-16">
          <AnimatePresence mode="wait">
            {!synthesis ? (
              <motion.div
                key={currentStage}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md space-y-8"
              >
                <div className="text-center space-y-4">
                  <h2 className="text-2xl font-semibold text-cyan-400">
                    {currentStageConfig.title}
                  </h2>
                  <p className="text-gray-400 text-sm">
                    Stage {currentStage + 1} of {STAGES.length}
                  </p>
                </div>

                <div className="space-y-6">
                  <PlaceholdersAndVanishInput
                    placeholders={currentStageConfig.placeholders}
                    onChange={handleInputChange}
                    onSubmit={handleStageSubmit}
                    value={currentInput}
                  />
                </div>

                {/* Current stage insight */}
                <AnimatePresence>
                  {insights[currentStageConfig.key] && !isProcessing && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="mt-6"
                    >
                      <TextGenerateEffect
                        words={insights[currentStageConfig.key]!.text}
                        className="text-sm text-cyan-300"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center space-x-2 text-cyan-400"
                  >
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                    <span className="ml-2 text-sm">Generating insight...</span>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-lg space-y-6"
              >
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    Your Cognitive Map Seed
                  </h2>
                </div>

                <div className="space-y-4 p-6 bg-white/5 rounded-lg border border-cyan-400/20">
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-2">Core Theme</h3>
                    <p className="text-gray-300">{synthesis.theme}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-2">Key Tensions</h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-1">
                      {synthesis.tensions.map((tension: string, index: number) => (
                        <li key={index}>{tension}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-2">Leverage Point</h3>
                    <p className="text-gray-300">{synthesis.leveragePoint}</p>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-cyan-400 mb-2">Suggested First Path</h3>
                    <p className="text-gray-300">{synthesis.suggestedFirstPath}</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                    <button className="flex-1 px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-md font-semibold hover:shadow-md hover:shadow-cyan-400/25 transition-all duration-200 text-sm">
                    Accept & Continue
                  </button>
                    <button className="px-3 py-1.5 border border-gray-600 text-gray-300 rounded-md hover:bg-white/5 transition-all duration-200 text-sm">
                    Refine
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Add display name for better debugging
OnboardingPage.displayName = "OnboardingPage";
