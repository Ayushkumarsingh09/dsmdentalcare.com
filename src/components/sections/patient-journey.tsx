"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getIcon } from "@/lib/icons";
import { patientJourney } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";

export function PatientJourney() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Your Experience
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Your Journey to a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Healthier Smile
            </span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            {patientJourney.map((step, index) => {
              const Icon = getIcon(step.icon);
              const isActive = activeStep === index;
              return (
                <motion.button
                  key={step.step}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "bg-primary/5 border-primary/30 shadow-lg shadow-primary/5"
                      : "bg-card border-border/50 hover:border-primary/20"
                  }`}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? "bg-primary text-white"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-primary">
                          Step {step.step}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                      <p
                        className={`text-sm leading-relaxed transition-all ${
                          isActive
                            ? "text-muted-foreground"
                            : "text-muted-foreground/70 line-clamp-2"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <FadeIn direction="left" className="relative">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-8 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(14,165,233,0.15),transparent_50%)]" />
              {patientJourney.map((step, index) => {
                const Icon = getIcon(step.icon);
                return (
                  <motion.div
                    key={step.step}
                    initial={false}
                    animate={{
                      opacity: activeStep === index ? 1 : 0,
                      scale: activeStep === index ? 1 : 0.8,
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center"
                  >
                    <div className="h-24 w-24 rounded-3xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 shadow-xl shadow-primary/25">
                      <Icon className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed max-w-sm">
                      {step.description}
                    </p>
                  </motion.div>
                );
              })}

              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
                {patientJourney.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveStep(index)}
                    className={`h-2 rounded-full transition-all ${
                      activeStep === index
                        ? "w-8 bg-primary"
                        : "w-2 bg-primary/30"
                    }`}
                    aria-label={`Go to step ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
