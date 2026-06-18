"use client";

import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Car, Wifi, Tv } from "lucide-react";
import { clinic, officeHours } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";

export function LocationSection() {
  return (
    <section id="location" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Visit Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Your Neighborhood{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Dental Home
            </span>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-8">
          <FadeIn>
            <div className="rounded-3xl overflow-hidden shadow-xl border border-border/50 h-full min-h-[400px] relative">
              <iframe
                title="Des Moines Dental Care Location"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.8!2d${clinic.address.lng}!3d${clinic.address.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ee9909d51d5297%3A0x48692f1a0c446c61!2sCasey%20J%20Gremore%20DDS!5e0!3m2!1sen!2sus!4v1`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="space-y-6">
              <div className="p-8 rounded-3xl bg-card border border-border/50">
                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">{clinic.address.street}</p>
                      <p className="text-muted-foreground">
                        {clinic.address.city}, {clinic.address.state}{" "}
                        {clinic.address.zip}
                      </p>
                      <a
                        href={clinic.address.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:underline mt-1 inline-block"
                      >
                        Get Directions →
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-primary shrink-0" />
                    <a
                      href={clinic.phoneHref}
                      className="font-medium hover:text-primary transition-colors"
                    >
                      {clinic.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="h-5 w-5 text-primary shrink-0" />
                    <a
                      href={clinic.emailHref}
                      className="hover:text-primary transition-colors"
                    >
                      {clinic.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-card border border-border/50">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Office Hours
                </h3>
                <div className="space-y-3">
                  {officeHours.map((schedule) => (
                    <div
                      key={schedule.day}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-muted-foreground">{schedule.day}</span>
                      <span className="font-medium">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10">
                <h3 className="text-xl font-semibold mb-4">Office Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Car, label: "Parking Available" },
                    { icon: Wifi, label: "Free WiFi" },
                    { icon: Tv, label: "Cable TV" },
                    { icon: MapPin, label: "Downtown Location" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Icon className="h-4 w-4 text-primary" />
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              <a href={clinic.phoneHref}>
                <Button size="lg" className="w-full">
                  <Phone className="h-5 w-5 mr-2" />
                  Call to Schedule
                </Button>
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn className="mt-12">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
              "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
              "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=600&q=80",
            ].map((src, i) => (
              <div
                key={i}
                className="relative aspect-video rounded-2xl overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Des Moines Dental Care office ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
