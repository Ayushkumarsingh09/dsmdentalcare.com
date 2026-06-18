"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { beforeAfterCases } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

export function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const current = beforeAfterCases[activeIndex];

  const next = () =>
    setActiveIndex((i) => (i + 1) % beforeAfterCases.length);
  const prev = () =>
    setActiveIndex(
      (i) => (i - 1 + beforeAfterCases.length) % beforeAfterCases.length
    );

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Transformations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Smile{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Transformations
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            See the difference quality dental care can make. Interactive examples
            of treatments we offer at our practice.
          </p>
        </FadeIn>

        <FadeIn>
          <div className="max-w-4xl mx-auto">
            <div
              className="relative aspect-[16/10] rounded-3xl overflow-hidden shadow-2xl cursor-ew-resize select-none"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                setSliderPosition(Math.min(Math.max(x, 5), 95));
              }}
              onTouchMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x =
                  ((e.touches[0].clientX - rect.left) / rect.width) * 100;
                setSliderPosition(Math.min(Math.max(x, 5), 95));
              }}
            >
              <Image
                src={current.after}
                alt={`After: ${current.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <Image
                  src={current.before}
                  alt={`Before: ${current.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white shadow-xl flex items-center justify-center">
                  <div className="flex gap-0.5">
                    <ChevronLeft className="h-4 w-4 text-primary" />
                    <ChevronRight className="h-4 w-4 text-primary" />
                  </div>
                </div>
              </div>

              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm font-medium">
                Before
              </div>
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-sm font-medium">
                After
              </div>
            </div>

            <div className="flex items-center justify-between mt-8">
              <Button variant="outline" size="icon" onClick={prev}>
                <ChevronLeft className="h-5 w-5" />
              </Button>

              <div className="text-center flex-1 px-4">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span className="text-primary text-sm font-medium">
                    {current.category}
                  </span>
                  <h3 className="text-xl font-semibold mt-1">{current.title}</h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {current.description}
                  </p>
                </motion.div>
              </div>

              <Button variant="outline" size="icon" onClick={next}>
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {beforeAfterCases.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === activeIndex ? "w-8 bg-primary" : "w-2 bg-primary/30"
                  }`}
                  aria-label={`View case ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
