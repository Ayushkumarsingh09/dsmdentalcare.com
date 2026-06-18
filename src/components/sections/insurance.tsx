"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, CreditCard, Shield, Search } from "lucide-react";
import {
  insuranceProviders,
  financingOptions,
} from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/fade-in";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function InsuranceSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [checkResult, setCheckResult] = useState<string | null>(null);

  const checkInsurance = () => {
    if (!searchQuery.trim()) return;
    const match = insuranceProviders.find((p) =>
      p.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setCheckResult(
      match
        ? `Great news! We are in-network with ${match}. Call us to verify your specific plan benefits.`
        : `We accept and bill any dental insurance plan. Contact us at (515) 288-3543 to verify coverage for "${searchQuery}".`
    );
  };

  return (
    <section id="insurance" className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Insurance & Financing
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Flexible Payment{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Options
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We can accept and bill any dental insurance plan. Our team handles
            the paperwork so you can focus on your smile.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-12">
          <FadeIn>
            <div className="p-8 rounded-3xl bg-card border border-border/50 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">In-Network Providers</h3>
                  <p className="text-sm text-muted-foreground">
                    Major insurance plans accepted
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                {insuranceProviders.map((provider) => (
                  <div
                    key={provider}
                    className="flex items-center gap-2 p-3 rounded-xl bg-muted/50 text-sm"
                  >
                    <Check className="h-4 w-4 text-secondary shrink-0" />
                    <span className="truncate">{provider}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Search className="h-5 w-5 text-primary" />
                  Insurance Checker
                </h4>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter your insurance provider..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCheckResult(null);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && checkInsurance()}
                  />
                  <Button onClick={checkInsurance}>Check</Button>
                </div>
                {checkResult && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 text-sm text-muted-foreground leading-relaxed"
                  >
                    {checkResult}
                  </motion.p>
                )}
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <StaggerContainer className="space-y-6">
              {financingOptions.map((option) => (
                <StaggerItem key={option.title}>
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                        <CreditCard className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          {option.title}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {option.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
