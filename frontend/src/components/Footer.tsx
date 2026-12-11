import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site-data";
import { SITE_CONFIG } from "@/lib/seo";
import type { SiteSettingsData } from "@/lib/content-service";

interface FooterProps {
  siteSettings?: SiteSettingsData;
  services?: ServiceItem[];
}

export function Footer({ siteSettings, services }: FooterProps) {
  const email = siteSettings?.email || SITE_CONFIG.email;
  const salesEmail = siteSettings?.salesEmail || SITE_CONFIG.salesEmail;
  const phone = siteSettings?.phone || SITE_CONFIG.phone;
  const whatsappUrl = siteSettings?.whatsappUrl || SITE_CONFIG.whatsappUrl;
  const location = siteSettings?.location || SITE_CONFIG.location;
  const legalName = siteSettings?.legalName || SITE_CONFIG.legalName;

  const activeServices = services && services.length > 0 ? services : SERVICES;

  const socialPlatforms = [
    {
      name: "LinkedIn",
      href: siteSettings?.linkedinUrl || SITE_CONFIG.socialLinks.linkedin,
      icon: (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: "Twitter",
      href: siteSettings?.twitterUrl || SITE_CONFIG.socialLinks.twitter,
      icon: (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: siteSettings?.youtubeUrl || SITE_CONFIG.socialLinks.youtube,
      icon: (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: siteSettings?.facebookUrl || SITE_CONFIG.socialLinks.facebook,
      icon: (
        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#060e24] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-2xl bg-white px-4 py-2.5 shadow-lg"
              aria-label="Capital Soft BD Home"
            >
              <Image
                src="/images/capital-soft-bd-logo.png"
                alt="Capital Soft BD"
                width={190}
                height={56}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Capital Soft BD is an enterprise software engineering, AI automation, and dedicated technology partner—empowering organizations in Bangladesh and worldwide to ship faster and scale safely.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-slate-300">
                <MapPin className="h-4 w-4 text-[#ffa800] shrink-0 mt-0.5" />
                <span>{location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#00a6ff] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors">
                  {email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#00a6ff] shrink-0" />
                <a href={`mailto:${salesEmail}`} className="hover:text-white transition-colors">
                  {salesEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <svg
                  className="h-4 w-4 text-[#25D366] shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.344c1.469.797 3.141 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375h.578c.188 0 .438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.313.328-.141.641.172.313.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
                </svg>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  aria-label={`Chat on WhatsApp ${phone}`}
                >
                  <span>{phone}</span>
                  <span className="rounded-full bg-[#25D366]/15 border border-[#25D366]/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#25D366]">
                    WhatsApp
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {activeServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-slate-300 hover:text-[#00a6ff] transition-colors"
                  >
                    <span>{service.shortTitle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#00a6ff] transition-colors">
                  About Capital Soft BD
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-[#00a6ff] transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#00a6ff] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/technologies" className="hover:text-[#00a6ff] transition-colors">
                  Tech Stack
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-[#00a6ff] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-[#00a6ff] transition-colors">
                  Engineering Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#ffa800] font-semibold transition-colors">
                  Schedule a Call
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Platform Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Social Platform
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Connect with Capital Soft BD across our official channels for engineering updates and insights.
            </p>
            <ul className="space-y-2.5">
              {socialPlatforms.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/10 hover:border-[#00a6ff]/50 hover:text-white transition-all"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <span className="text-[#00a6ff] group-hover:text-[#ffa800] transition-colors">
                        {social.icon}
                      </span>
                      <span>{social.name}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-white transition-colors" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {legalName} All rights reserved. Engineered in Dhaka, Bangladesh.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
