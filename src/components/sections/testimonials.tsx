"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { testimonials } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [autoplay]);

  const next = () => {
    setAutoplay(false);
    setActiveIndex((i) => (i + 1) % testimonials.length);
  };

  const prev = () => {
    setAutoplay(false);
    setActiveIndex(
      (i) => (i - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Patients Say
            </span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FadeIn className="lg:col-span-2">
            <div className="relative bg-card rounded-3xl border border-border/50 p-8 lg:p-12 shadow-xl min-h-[320px] flex flex-col justify-center">
              <Quote className="h-12 w-12 text-primary/20 absolute top-8 left-8" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="relative z-10"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-lg lg:text-xl leading-relaxed mb-8">
                    &ldquo;{testimonials[activeIndex].text}&rdquo;
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-lg">
                        {testimonials[activeIndex].name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Verified Patient
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon" onClick={prev}>
                        <ChevronLeft className="h-5 w-5" />
                      </Button>
                      <Button variant="outline" size="icon" onClick={next}>
                        <ChevronRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="left">
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white">
                <p className="text-4xl font-bold mb-1">{testimonials.length}+</p>
                <p className="text-white/80 text-sm">Patient Stories</p>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <h3 className="font-semibold mb-4">More Reviews</h3>
                <div className="space-y-3 max-h-[200px] overflow-y-auto">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.name}
                      onClick={() => {
                        setAutoplay(false);
                        setActiveIndex(i);
                      }}
                      className={`w-full text-left p-3 rounded-xl transition-colors ${
                        i === activeIndex
                          ? "bg-primary/10 border border-primary/20"
                          : "hover:bg-muted"
                      }`}
                    >
                      <p className="font-medium text-sm">{t.name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {t.text}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-card border border-border/50 aspect-video flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                <div className="relative z-10 text-center">
                  <div className="h-14 w-14 rounded-full bg-white/90 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg">
                    <Play className="h-6 w-6 text-primary ml-1" />
                  </div>
                  <p className="text-sm font-medium">Video Testimonial</p>
                  <p className="text-xs text-muted-foreground">Coming Soon</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
