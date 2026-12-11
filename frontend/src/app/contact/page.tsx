import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings, getServices } from "@/lib/content-service";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Contact Us & Schedule a Discovery Call",
  description:
    "Start your software, AI, or dedicated team engagement with Capital Soft BD. Request a technical consultation or architecture estimate within 24 hours.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string }>;
}) {
  const { model } = await searchParams;
  const settings = getSiteSettings();
  const services = getServices(false);

  return (
    <>
      <section className="bg-[#060e24] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ffa800]">
              Start a Conversation
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight">
              Let&apos;s Architect Your{" "}
              <span className="text-flame-gradient">Next Software Milestone</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Share your project goals, timeline, or Node.js / frontend requirements. Our solutions architects reply within 1 business day.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#f5f8ff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <ContactForm defaultModel={model || ""} services={services} />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-[#e2eaf6] p-7 shadow-sm space-y-6">
              <h2 className="text-xl font-extrabold text-[#0b1528]">
                Direct Channels
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef4ff] text-[#0062e6]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0b1528]">Dhaka Engineering Hub</p>
                    <p className="text-slate-600 mt-0.5">{settings.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff2e8] text-[#ff5e00]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0b1528]">Email Solutions Desk</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[#0062e6] hover:underline mt-0.5 block"
                    >
                      {settings.email}
                    </a>
                    <a
                      href={`mailto:${settings.salesEmail}`}
                      className="text-[#0062e6] hover:underline mt-0.5 block"
                    >
                      {settings.salesEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef4ff] text-[#0062e6]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0b1528]">WhatsApp</p>
                    <a
                      href={settings.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0062e6] hover:underline mt-0.5 block font-medium"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff2e8] text-[#ff5e00]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-[#0b1528]">Operating Hours</p>
                    <p className="text-slate-600 mt-0.5">
                      Sun – Thu, 10:00 AM – 7:00 PM (GMT+6) • Global Overlap Available
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-[#060e24] text-white p-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
                What Happens Next?
              </p>
              <ol className="space-y-2.5 text-sm text-slate-300 list-decimal list-inside">
                <li>NDA &amp; quick discovery call with a Solutions Architect</li>
                <li>Scope breakdown, tech stack plan &amp; milestone estimate</li>
                <li>Kickoff sprint within 5 business days</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
