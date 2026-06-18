import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Share2,
  Clock,
} from "lucide-react";
import { clinic, navLinks, services, insuranceProviders } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 pointer-events-none" />
      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white font-bold text-lg">
                DSM
              </div>
              <div>
                <p className="font-bold text-white text-lg">{clinic.shortName}</p>
                <p className="text-sm text-white/60">P.C.</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {clinic.description.slice(0, 150)}...
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Facebook"
              >
                <Share2 className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
                aria-label="Social media"
              >
                <Share2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href="#services"
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">{clinic.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a
                  href={clinic.phoneHref}
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  {clinic.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-accent shrink-0" />
                <a
                  href={clinic.emailHref}
                  className="text-white/70 hover:text-white text-sm transition-colors"
                >
                  {clinic.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">
                  Call for office hours
                  <br />
                  <span className="text-accent">Emergency: {clinic.phone}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} {clinic.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {insuranceProviders.slice(0, 5).map((provider) => (
                <span
                  key={provider}
                  className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full"
                >
                  {provider.replace("®", "")}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
