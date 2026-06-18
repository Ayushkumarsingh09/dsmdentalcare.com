"use client";

import { getIcon } from "@/lib/icons";
import { trustItems } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/fade-in";

export function TrustBar() {
  return (
    <section className="py-8 bg-gradient-to-r from-primary via-primary/95 to-secondary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {trustItems.map((item) => {
            const Icon = getIcon(item.icon);
            return (
              <StaggerItem key={item.title}>
                <FadeIn>
                  <div className="flex flex-col items-center text-center group">
                    <div className="h-14 w-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center mb-3 group-hover:bg-white/25 group-hover:scale-110 transition-all duration-300">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-white font-semibold text-sm mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
