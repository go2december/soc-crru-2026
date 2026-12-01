import Link from "next/link";
import {
  ChevronRight,
  Building2,
  UserCheck,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";
import { getAssetUrl } from "@/lib/api-config";
import { LucideIcon } from "@/components/LucideIcon";
import { MotionHero, MotionSection, MotionItem } from "@/components/MotionReveal";

export const revalidate = 60;

export const metadata = {
  title: "เกี่ยวกับคณะ | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
  description:
    "ประวัติความเป็นมา ปรัชญา วิสัยทัศน์ เอกลักษณ์ อัตลักษณ์ ค่านิยม และพันธกิจของคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const missions = settings.missions || [];
  const coreValues = settings.coreValues || [];
  const foundedYear = settings.historyFoundedYear || "2546";
  const yearsCount =
    new Date().getFullYear() + 543 - (parseInt(foundedYear, 10) || 2546);
  const programsCount = settings.computedMetrics?.programsCount ?? 7;
  const aboutImageSrc = getAssetUrl(settings.aboutImageUrl);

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
              <li className="text-amber-400 font-semibold" aria-current="page">
                เกี่ยวกับคณะ
              </li>
            </ol>
          </nav>

          <MotionHero>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left Editorial Title (8 cols) */}
            <div className="lg:col-span-8">
              <div className="border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
                Faculty of Social Sciences &bull; CRRU
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.15] mb-5">
                เกี่ยวกับคณะสังคมศาสตร์{" "}
                <span className="block text-amber-400 mt-1">
                  มหาวิทยาลัยราชภัฏเชียงราย
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                องค์กรแห่งการบูรณาการองค์ความรู้ เพื่อผลิตบัณฑิตนวัตกรสังคม
                และขับเคลื่อนการพัฒนาท้องถิ่นล้านนาสู่อนุภูมิภาคลุ่มน้ำโขงอย่างยั่งยืน
              </p>
            </div>

            {/* Right Archival Fact Strip (4 cols) */}
            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 pt-6 lg:pt-0 border-t border-white/15 lg:border-t-0">
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-6">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    ก่อตั้งเมื่อ พ.ศ.
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {foundedYear}
                    </span>
                    <span className="text-xs font-medium text-amber-400">
                      ({yearsCount}+ ปี)
                    </span>
                  </dd>
                </div>

                <div className="lg:border-t lg:border-white/10 lg:pt-5">
                  <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    หลักสูตรที่เปิดสอน
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {programsCount}
                    </span>
                    <span className="text-xs text-slate-300">
                      หลักสูตร (ตรี &ndash; โท &ndash; เอก)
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
            <div className="flex items-center gap-5 sm:gap-7">
              <a
                href="#history"
                className="py-3.5 border-b-2 border-transparent text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                ประวัติความเป็นมา
              </a>
              <a
                href="#philosophy-vision"
                className="py-3.5 border-b-2 border-transparent text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                ปรัชญา &amp; วิสัยทัศน์
              </a>
              <a
                href="#identity"
                className="py-3.5 border-b-2 border-transparent text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                อัตลักษณ์ &amp; ค่านิยม
              </a>
              <a
                href="#missions"
                className="py-3.5 border-b-2 border-transparent text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
              >
                พันธกิจ
              </a>
            </div>

            <div className="hidden md:flex items-center gap-3 border-l border-border pl-5 text-xs text-muted-foreground">
              <Link
                href="/about/structure"
                className="hover:text-primary transition-colors"
              >
                โครงสร้างบริหาร
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/strategy"
                className="hover:text-primary transition-colors"
              >
                แผนยุทธศาสตร์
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-20 sm:space-y-24">
        {/* ================= 3. HISTORY MONOGRAPH SPLIT ================= */}
        <MotionSection>
        <section id="history" className="scroll-mt-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Sticky Header */}
            <div className="lg:col-span-4 lg:sticky lg:top-36 space-y-5">
              <div>
                <div className="text-xs font-bold text-primary tracking-widest uppercase mb-2">
                  01 &mdash; History
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  ประวัติความเป็นมา
                </h2>
              </div>

              <div className="p-5 rounded-sm bg-card border border-border border-l-4 border-l-primary">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  ปีก่อตั้งคณะ
                </div>
                <div className="text-3xl font-extrabold text-primary tabular-nums mt-1">
                  พ.ศ. {foundedYear}
                </div>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                  กว่าสองทศวรรษแห่งการบ่มเพาะบัณฑิตนักปฏิบัติและงานวิชาการรับใช้สังคมล้านนา
                </p>
              </div>
            </div>

            {/* Right Photo + Narrative */}
            <div className="lg:col-span-8 space-y-8">
              {aboutImageSrc && (
                <figure className="rounded-sm border border-border bg-card overflow-hidden">
                  <div className="aspect-16/9 w-full overflow-hidden bg-muted">
                    <img
                      src={aboutImageSrc}
                      alt="คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="px-4 py-2.5 border-t border-border text-xs text-muted-foreground flex items-center justify-between">
                    <span>คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย</span>
                    <span className="tabular-nums">CRRU &bull; {foundedYear}</span>
                  </figcaption>
                </figure>
              )}

              <div className="rounded-sm bg-card border border-border p-7 sm:p-10">
                <div className="prose prose-slate max-w-none leading-relaxed text-base sm:text-[1.0625rem] text-slate-700 space-y-4 whitespace-pre-line">
                  {settings.historyContentTh ? (
                    settings.historyContentTh
                  ) : (
                    <p>
                      <strong className="text-foreground font-bold">
                        คณะสังคมศาสตร์
                      </strong>{" "}
                      ได้ก่อตั้งมาตั้งแต่ปี พ.ศ. 2546
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
        </MotionSection>

        {/* ================= 4. PHILOSOPHY & VISION CONTRAST SPLIT ================= */}
        <MotionSection>
        <section id="philosophy-vision" className="scroll-mt-32">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border pb-4">
            <div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                02 &mdash; Philosophy &amp; Vision
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                ปรัชญาและวิสัยทัศน์
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              เข็มทิศนำทางการดำเนินงานเพื่อสร้างผลกระทบเชิงบวกต่อสังคม
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-border rounded-sm overflow-hidden">
            {/* Philosophy — Midnight Slate */}
            <div className="p-8 sm:p-12 bg-[#0B132B] text-white flex flex-col justify-between min-h-[240px]">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-6">
                ปรัชญา (Philosophy)
              </div>
              <blockquote className="text-xl sm:text-2xl font-bold leading-snug text-white">
                &ldquo;
                {settings.philosophyTh ||
                  "องค์กรแห่งการบูรณาการองค์ความรู้เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน"}
                &rdquo;
              </blockquote>
            </div>

            {/* Vision — Mist Card */}
            <div className="p-8 sm:p-12 bg-card text-foreground border-t md:border-t-0 md:border-l border-border flex flex-col justify-between min-h-[240px]">
              <div className="text-xs font-bold text-primary uppercase tracking-widest mb-6">
                วิสัยทัศน์ (Vision)
              </div>
              <blockquote className="text-xl sm:text-2xl font-bold leading-snug text-foreground">
                &ldquo;
                {settings.visionTh ||
                  "บูรณาการองค์ความรู้ในการผลิตบัณฑิตสู่การเป็นนวัตกรสังคม เพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน"}
                &rdquo;
              </blockquote>
            </div>
          </div>
        </section>
        </MotionSection>

        {/* ================= 5. IDENTITY & CORE VALUES (EDITORIAL LEDGER) ================= */}
        <MotionSection>
        <section id="identity" className="scroll-mt-32 space-y-12">
          <div className="border-b border-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                03 &mdash; Identity &amp; Core Values
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                เอกลักษณ์ อัตลักษณ์ และค่านิยม
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              หล่อหลอมวัฒนธรรมการทำงานและคุณลักษณะของชาวสังคมศาสตร์
            </p>
          </div>

          {/* Uniqueness & Identity — Hairline Divided Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border pb-10 gap-8 md:gap-0 md:divide-x md:divide-border">
            <div className="md:pr-10">
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                เอกลักษณ์ (Uniqueness)
              </div>
              <p className="text-lg sm:text-xl font-bold text-foreground leading-relaxed">
                &ldquo;
                {settings.uniquenessTh ||
                  "องค์กรแห่งการเรียนรู้สู่การพัฒนาชุมชน ท้องถิ่น สังคม ประเทศ และนานาชาติ"}
                &rdquo;
              </p>
            </div>

            <div className="md:pl-10">
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                อัตลักษณ์ (Identity)
              </div>
              <p className="text-lg sm:text-xl font-bold text-foreground leading-relaxed">
                &ldquo;
                {settings.identityTh ||
                  "มีคุณธรรม ความรู้ ความคิดสร้างสรรค์ ทักษะทางสังคม เป็นที่ยอมรับในศตวรรษที่ 21"}
                &rdquo;
              </p>
            </div>
          </div>

          {/* Core Values — Numbered Grid */}
          {coreValues.length > 0 && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-foreground">
                  ค่านิยมหลักขององค์กร (Core Values)
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  หลักยึดเหนี่ยวและแนวทางประพฤติปฏิบัติของบุคลากรและนักศึกษา
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {coreValues.map((cv, i) => (
                  <MotionItem
                    key={i}
                    index={i}
                    className="p-6 rounded-sm bg-card border border-border hover:border-primary/60 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/70">
                        <span className="text-xs font-bold text-primary tabular-nums tracking-widest">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <LucideIcon
                          name={cv.icon}
                          className="size-4 text-muted-foreground"
                        />
                      </div>
                      <h4 className="text-base font-bold text-foreground mb-2">
                        {cv.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {cv.desc}
                      </p>
                    </div>
                  </MotionItem>
                ))}
              </div>
            </div>
          )}
        </section>
        </MotionSection>

        {/* ================= 6. MISSIONS ACADEMIC CHARTER ================= */}
        <MotionSection>
        <section id="missions" className="scroll-mt-32">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                04 &mdash; Missions
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                พันธกิจของคณะ
              </h2>
            </div>
            <p className="text-sm text-muted-foreground">
              ภารกิจหลักเพื่อประโยชน์ของชุมชนและประเทศชาติ
            </p>
          </div>

          <div className="rounded-sm bg-card border border-border divide-y divide-border">
            {missions.map((m) => (
              <div
                key={m.id}
                className="p-5 sm:p-7 flex items-start gap-5 sm:gap-8 hover:bg-muted/30 transition-colors"
              >
                <div className="text-lg sm:text-xl font-extrabold text-primary tabular-nums shrink-0 pt-0.5">
                  {String(m.id).padStart(2, "0")}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-1">
                    {m.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {m.desc}
                  </p>
                </div>

                <div className="hidden sm:flex shrink-0 text-muted-foreground/70 pt-1">
                  <LucideIcon name={m.icon} className="size-5" />
                </div>
              </div>
            ))}
          </div>
        </section>
        </MotionSection>

        {/* ================= 7. CONNECTED PORTALS DIRECTORY ================= */}
        <MotionSection>
        <section className="pt-2">
          <div className="border-t border-border pt-10 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              ข้อมูลการบริหารและบุคลากร
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              เข้าถึงโครงสร้างการทำงาน ทำเนียบผู้บริหาร และคณาจารย์
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href="/about/structure"
              className="p-5 rounded-sm bg-card border border-border hover:border-primary transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-muted-foreground mb-3">
                  <Building2 className="size-4 group-hover:text-primary transition-colors" />
                  <ArrowUpRight className="size-4 opacity-50 group-hover:opacity-100 group-hover:text-primary transition-all" />
                </div>
                <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  โครงสร้างการบริหาร
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  แผนผังสายการบังคับบัญชาและการบริหารงานภายในคณะ
                </p>
              </div>
            </Link>

            <Link
              href="/about/executive"
              className="p-5 rounded-sm bg-card border border-border hover:border-primary transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-muted-foreground mb-3">
                  <UserCheck className="size-4 group-hover:text-primary transition-colors" />
                  <ArrowUpRight className="size-4 opacity-50 group-hover:opacity-100 group-hover:text-primary transition-all" />
                </div>
                <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  คณะผู้บริหาร
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  ทำเนียบคณบดี รองคณบดี และผู้ช่วยคณบดี
                </p>
              </div>
            </Link>

            <Link
              href="/about/staff"
              className="p-5 rounded-sm bg-card border border-border hover:border-primary transition-colors group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-muted-foreground mb-3">
                  <Users className="size-4 group-hover:text-primary transition-colors" />
                  <ArrowUpRight className="size-4 opacity-50 group-hover:opacity-100 group-hover:text-primary transition-all" />
                </div>
                <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                  ทำเนียบบุคลากร
                </h4>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  คณาจารย์ประจำสาขาวิชา และเจ้าหน้าที่สายสนับสนุน
                </p>
              </div>
            </Link>
          </div>
        </section>
        </MotionSection>
      </div>
    </main>
  );
}
