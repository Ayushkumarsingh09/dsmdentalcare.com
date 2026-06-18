"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Award,
  GraduationCap,
  Shield,
  CheckCircle,
  Stethoscope,
} from "lucide-react";
import { doctor } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";

export function DoctorSection() {
  return (
    <section id="doctor" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Meet Our Doctor
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Trusted Care from{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Dr. {doctor.lastName}
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A Navy-trained general dentist committed to comfortable, comprehensive
            care for patients across Des Moines.
          </p>
        </FadeIn>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <FadeIn direction="right" className="lg:col-span-5">
            <div className="max-w-md mx-auto lg:mx-0">
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="relative"
              >
                <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/20 blur-sm" />
                <div className="relative rounded-[1.75rem] overflow-hidden border border-border/60 bg-card shadow-2xl shadow-primary/10">
                  <div className="relative aspect-[4/5] bg-muted">
                    <Image
                      src={doctor.image}
                      alt={`Portrait of ${doctor.name}, ${doctor.title} at Des Moines Dental Care`}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 420px"
                      priority
                    />
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 px-4 py-3 rounded-2xl bg-card border border-border/60 shadow-lg hidden sm:flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Award className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">U.S. Navy Trained</p>
                    <p className="text-xs text-muted-foreground">
                      Advanced dental specialties
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="mt-8 space-y-3 text-center lg:text-left">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {doctor.name}
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    <Stethoscope className="h-3.5 w-3.5" />
                    {doctor.title}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium">
                    <Shield className="h-3.5 w-3.5" />
                    {doctor.licensed}
                  </span>
                </div>
                <p className="text-muted-foreground">{doctor.credentials}</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" className="lg:col-span-7">
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: "Practicing Since", value: String(doctor.practicingSince) },
                { label: "At This Practice", value: String(doctor.atPracticeSince) },
                { label: "Specialties", value: `${doctor.specialties.length}+` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-card border border-border/50 text-center sm:text-left"
                >
                  <p className="text-2xl font-bold text-primary">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
              {doctor.bio}
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-2 mb-4">
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold">Education</h4>
                </div>
                <ul className="space-y-2.5">
                  {doctor.education.map((edu) => (
                    <li
                      key={edu}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                      {edu}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-border/50">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold">Professional Memberships</h4>
                </div>
                <ul className="space-y-2.5">
                  {doctor.memberships.map((membership) => (
                    <li
                      key={membership}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <CheckCircle className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                      {membership}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10 mb-6">
              <h4 className="font-semibold mb-3">Clinical Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {doctor.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="px-3 py-1.5 rounded-full bg-background text-sm text-muted-foreground border border-border/50"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed italic border-l-2 border-primary/30 pl-4">
              {doctor.personal}
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
