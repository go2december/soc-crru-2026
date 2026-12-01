import Link from "next/link";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { getSiteSettings, DEFAULT_SITE_SETTINGS } from "@/lib/site-settings";
import { LucideIcon } from "@/components/LucideIcon";
import { MotionHero, MotionItem } from "@/components/MotionReveal";

export const revalidate = 60;

export const metadata = {
  title:
    "แผนยุทธศาสตร์ 5 ปี (พ.ศ. 2565 - 2569) | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
  description:
    "4 ประเด็นยุทธศาสตร์หลัก แผนยุทธศาสตร์ 5 ปี (พ.ศ. 2565 - 2569) ฉบับทบทวน พ.ศ. 2566 คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
};

export default async function StrategicPlanPage() {
  const settings = await getSiteSettings();
  const strategies = settings.strategicPlans?.length
    ? settings.strategicPlans
    : DEFAULT_SITE_SETTINGS.strategicPlans;

  return (
    <main className="min-h-screen bg-background font-sans text-foreground pb-24">
      {/* ================= 1. EDITORIAL MASTHEAD HERO (#0B132B) ================= */}
      <section className="bg-[#0B132B] text-white border-b-4 border-primary pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-medium text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <ChevronRight className="size-3 text-slate-600" />
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  เกี่ยวกับคณะ
                </Link>
              </li>
              <li>
                <ChevronRight className="size-3 text-slate-600" />
              </li>
              <li className="text-amber-400 font-semibold" aria-current="page">
                แผนยุทธศาสตร์
              </li>
            </ol>
          </nav>

          <MotionHero>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left Editorial Title (8 cols) */}
            <div className="lg:col-span-8">
              <div className="border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
                Strategic Issues &bull; พ.ศ. 2565 &ndash; 2569
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.15] mb-5">
                แผนยุทธศาสตร์ 5 ปี{" "}
                <span className="block text-amber-400 mt-1">
                  {strategies.length} ประเด็นยุทธศาสตร์หลัก
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                กรอบการดำเนินงานตามแผนยุทธศาสตร์ 5 ปี
                เพื่อขับเคลื่อนคณะสังคมศาสตร์สู่ความเป็นเลิศทางวิชาการและนวัตกรรมเพื่อท้องถิ่น
              </p>
            </div>

            {/* Right Archival Fact Strip (4 cols) */}
            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 pt-6 lg:pt-0 border-t border-white/15 lg:border-t-0">
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-6">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    ระยะเวลาแผนยุทธศาสตร์
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      2565&ndash;2569
                    </span>
                    <span className="text-xs text-amber-400 font-medium">
                      (ฉบับทบทวน 2566)
                    </span>
                  </dd>
                </div>

                <div className="lg:border-t lg:border-white/10 lg:pt-5">
                  <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    ประเด็นยุทธศาสตร์หลัก
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {strategies.length}
                    </span>
                    <span className="text-xs text-slate-300">
                      ยุทธศาสตร์ขับเคลื่อนคณะ
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          </MotionHero>
        </div>
      </section>

      {/* ================= 2. STICKY HAIRLINE INDEX BAR ================= */}
      <div className="sticky top-18 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-6 text-xs sm:text-sm font-semibold whitespace-nowrap">
            <div className="flex items-center gap-2 py-3.5 text-foreground">
              <span className="w-2 h-2 bg-primary inline-block" />
              <span>{strategies.length} ประเด็นยุทธศาสตร์</span>
            </div>

            <div className="flex items-center gap-3 border-l border-border pl-5 text-xs text-muted-foreground">
              <Link href="/about" className="hover:text-primary transition-colors">
                ภาพรวมคณะ
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/structure"
                className="hover:text-primary transition-colors"
              >
                โครงสร้างบริหาร
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/executive"
                className="hover:text-primary transition-colors"
              >
                ผู้บริหาร
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/staff"
                className="hover:text-primary transition-colors"
              >
                บุคลากร
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3. STRATEGIC ISSUES ARCHITECTURAL GRID ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border pb-4">
          <div>
            <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
              Strategic Pillars
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              ประเด็นยุทธศาสตร์การพัฒนาคณะ
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            เลือกประเด็นยุทธศาสตร์เพื่อดูเป้าประสงค์ กลยุทธ์ และโครงการสำคัญ
          </p>
        </div>

        <section id="strategic-issues">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {strategies.map((strat, idx) => (
              <MotionItem key={strat.id} index={idx} className="flex">
              <Link
                href={`/about/strategy/${strat.id}`}
                className="group flex-1 flex flex-col justify-between p-6 sm:p-7 rounded-sm bg-card border border-border hover:border-primary transition-colors"
              >
                <div>
                  {/* Top Index Row */}
                  <div className="flex items-center justify-between pb-4 mb-5 border-b border-border/80">
                    <span className="text-2xl font-extrabold text-primary tabular-nums tracking-tight">
                      {strat.number || String(strat.id).padStart(2, "0")}
                    </span>
                    <LucideIcon
                      name={strat.icon}
                      className="size-5 text-muted-foreground group-hover:text-primary transition-colors"
                      strokeWidth={1.75}
                    />
                  </div>

                  <div className="text-[11px] font-bold text-primary uppercase tracking-widest mb-1.5">
                    {strat.badge}
                  </div>

                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors leading-snug mb-2">
                    {strat.name}
                  </h3>

                  <p className="text-xs font-medium text-muted-foreground mb-3">
                    {strat.desc}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {strat.summary}
                  </p>
                </div>

                {/* Bottom CTA */}
                <div className="mt-7 pt-4 border-t border-border flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                  <span>ดูรายละเอียด &amp; โครงการ</span>
                  <ArrowUpRight className="size-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
              </MotionItem>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
