"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TracingBeamProps {
  children: React.ReactNode;
  className?: string;
}

export const TracingBeam: React.FC<TracingBeamProps> = ({
  children,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn("relative w-full max-w-4xl mx-auto antialiased", className)}
    >
      {/* Tracing beam line */}
      <div className="absolute left-4 md:left-8 top-3">
        <motion.div
          transition={{
            duration: 0.2,
            delay: 0.5,
          }}
          animate={{
            boxShadow:
              "0px 0px 4px 1px #00D4FF40, 0px 0px 36px 1px #00D4FF20, inset 0px 0px 24px 0px #00D4FF10",
          }}
          className="ml-[27px] h-4 w-[2px] rounded-full bg-gradient-to-t from-transparent via-slate-700 to-transparent dark:via-slate-400"
        />
        
        <motion.div
          transition={{
            duration: 0.2,
            delay: 0.5,
          }}
          animate={{
            boxShadow:
              "0px 0px 4px 1px #00D4FF40, 0px 0px 36px 1px #00D4FF20, inset 0px 0px 24px 0px #00D4FF10",
          }}
          className="ml-[27px] h-32 w-[2px] rounded-full bg-gradient-to-t from-transparent via-slate-700 to-slate-500 dark:via-slate-400 dark:to-slate-300"
        />
        
        <motion.div
          transition={{
            duration: 0.2,
            delay: 0.5,
          }}
          animate={{
            boxShadow:
              "0px 0px 4px 1px #00D4FF40, 0px 0px 36px 1px #00D4FF20, inset 0px 0px 24px 0px #00D4FF10",
          }}
          className="ml-[27px] h-32 w-[2px] rounded-full bg-gradient-to-t from-slate-500 via-slate-700 to-transparent dark:from-slate-300 dark:via-slate-400"
        />
      </div>
      
      {/* Content */}
      <div className="relative pl-20 md:pl-32">
        {children}
      </div>
    </motion.div>
  );
};
