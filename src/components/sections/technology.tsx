"use client";

import { motion } from "framer-motion";
import { DentalIcon, type DentalIconName } from "@/components/ui/dental-icon";
import { technology } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/fade-in";

export function TechnologySection() {
  return (
    <section id="technology" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-primary/90" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">
            Advanced Technology
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-white">
            State-of-the-Art{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              Dental Technology
            </span>
          </h2>
          <p className="text-white/70 text-lg">
            Our office features modern equipment and comfort technology to make
            every visit efficient, precise, and stress-free.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technology.map((item, index) => (
            <StaggerItem key={item.title}>
              <motion.div
                whileHover={{ y: -8 }}
                className="group h-full p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-accent/30 hover:bg-white/10 transition-all duration-500"
              >
                <div className="relative mb-6">
                  <div className="h-16 w-16 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-500">
                    <DentalIcon
                      name={item.icon as DentalIconName}
                      className="h-10 w-10 text-accent group-hover:text-white transition-colors duration-500"
                    />
                  </div>
                  <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
