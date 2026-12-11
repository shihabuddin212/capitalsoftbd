import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { getProducts } from "@/lib/content-service";
import { buildMetadata } from "@/lib/seo";
import { CtaBanner } from "@/components/CtaBanner";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Enterprise Software Products & Platforms",
  description:
    "Explore Capital Soft BD ready-to-deploy digital products across Fintech, Healthcare, LMS, Conversational AI, and Cyber Security.",
  path: "/products",
});

const CATEGORY_ORDER: Array<{
  name: "Fintech" | "Healthcare" | "LMS" | "AI Solution" | "Cyber Security";
  subtitle: string;
}> = [
  {
    name: "Fintech",
    subtitle: "Compliant digital banking, mobile wallets, lending, insurance, and cross-border payment suites.",
  },
  {
    name: "Healthcare",
    subtitle: "Connected hospital, diagnostic, and scientific publishing workflows built for reliability.",
  },
  {
    name: "LMS",
    subtitle: "AI-monitored online assessment and remote exam integrity platforms.",
  },
  {
    name: "AI Solution",
    subtitle: "Enterprise conversational AI agents grounded in private company knowledge.",
  },
  {
    name: "Cyber Security",
    subtitle: "Continuous threat telemetry, credential monitoring, and OWASP posture protection.",
  },
];

export default function ProductsPage() {
  const products = getProducts();
  return (
    <>
      <section className="bg-[#060e24] text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="dark-grid-pattern absolute inset-0 opacity-60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00a6ff]">
              <Sparkles className="h-3.5 w-3.5 text-[#ffa800]" /> Product Suite
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Tailored Digital Products{" "}
              <span className="text-flame-gradient">Ready to Deploy</span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              Capital Soft BD delivers modular, enterprise-ready software platforms across fintech, healthcare, education, conversational AI, and cybersecurity—customizable to your exact compliance and brand requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {CATEGORY_ORDER.map((category) => {
            const items = products.filter((p) => p.category === category.name);
            return (
              <div key={category.name} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#e2eaf6]">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0062e6]">
                      <span className="h-2 w-2 rounded-[2px] bg-[#0062e6]" />
                      <span>{category.name}</span>
                    </div>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
                      {category.subtitle}
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002884] hover:text-[#ff5e00] transition-colors shrink-0"
                  >
                    Request Demo <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((product) => (
                    <div
                      key={product.id}
                      id={product.id}
                      className="scroll-mt-28 flex flex-col justify-between rounded-3xl border border-[#e2eaf6] bg-[#f9fbff] p-7 hover:bg-white hover:shadow-xl transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                              product.accent === "blue"
                                ? "bg-[#eef4ff] text-[#0062e6]"
                                : "bg-[#fff2e8] text-[#ff5e00]"
                            }`}
                          >
                            <Layers className="h-5 w-5" />
                          </div>
                          <span className="rounded-full bg-white border border-[#e2eaf6] px-3 py-1 text-xs font-bold text-slate-600">
                            {product.category}
                          </span>
                        </div>
                        <h2 className="text-xl font-extrabold text-[#0b1528]">
                          {product.name}
                        </h2>
                        <p className="mt-1 text-xs font-bold text-[#0062e6]">
                          {product.tagline}
                        </p>
                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                          {product.description}
                        </p>
                        <ul className="mt-5 space-y-2">
                          {product.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#0062e6] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-5 border-t border-slate-200/80">
                        <Link
                          href={`/contact?product=${product.id}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#002884] hover:text-[#ff5e00] transition-colors"
                        >
                          Schedule Product Walkthrough <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
