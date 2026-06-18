"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Phone, Send, CheckCircle } from "lucide-react";
import { clinic } from "@/lib/data";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

export function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date();
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i + 1);
    return d;
  });

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-secondary" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <span className="text-white/80 font-semibold text-sm uppercase tracking-wider">
              Book Your Visit
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-white">
              Ready For Your Best Smile?
            </h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              Schedule your appointment today and experience the difference of
              patient-centered dental care. New patients are always welcome.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href={clinic.phoneHref}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  {clinic.phone}
                </Button>
              </a>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="bg-white dark:bg-card rounded-3xl p-8 shadow-2xl">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Request Received!</h3>
                  <p className="text-muted-foreground">
                    We&apos;ll contact you shortly to confirm your appointment.
                    For immediate assistance, call {clinic.phone}.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Request an Appointment
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" required placeholder="John" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" required placeholder="Doe" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      placeholder="(515) 555-0123"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <Label>Preferred Date</Label>
                    <div className="flex gap-2 overflow-x-auto pb-2 mt-2">
                      {dates.slice(0, 7).map((date) => {
                        const value = date.toISOString().split("T")[0];
                        const isSelected = selectedDate === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setSelectedDate(value)}
                            className={`shrink-0 px-4 py-3 rounded-xl text-center transition-all ${
                              isSelected
                                ? "bg-primary text-white"
                                : "bg-muted hover:bg-muted/80"
                            }`}
                          >
                            <p className="text-xs opacity-70">
                              {date.toLocaleDateString("en-US", {
                                weekday: "short",
                              })}
                            </p>
                            <p className="font-semibold">{date.getDate()}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <Label>Preferred Time</Label>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          type="button"
                          onClick={() => setSelectedTime(time)}
                          className={`px-3 py-2 rounded-lg text-sm transition-all ${
                            selectedTime === time
                              ? "bg-primary text-white"
                              : "bg-muted hover:bg-muted/80"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Message (Optional)</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your dental needs..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2">
                    <Send className="h-5 w-5" />
                    Submit Request
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
