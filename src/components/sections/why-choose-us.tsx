"use client";

import { motion } from "framer-motion";
import { DentalIcon, type DentalIconName } from "@/components/ui/dental-icon";
import { whyChooseUs } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/fade-in";

export function WhyChooseUs() {
  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Exceptional Care,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Every Visit
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            At Des Moines Dental Care, we combine advanced technology with
            compassionate care to deliver an experience that puts your comfort
            and confidence first.
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item) => (
            <StaggerItem key={item.title}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group h-full p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500"
              >
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/10 flex items-center justify-center mb-6 group-hover:from-primary group-hover:to-secondary group-hover:border-transparent transition-all duration-500">
                  <DentalIcon
                    name={item.icon as DentalIconName}
                    className="h-9 w-9 text-primary group-hover:text-white transition-colors duration-500"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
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
