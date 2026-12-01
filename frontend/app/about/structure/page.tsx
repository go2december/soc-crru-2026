import Link from "next/link";
import {
  ChevronRight,
  ArrowUpRight,
  Building2,
  UserCheck,
  Users,
  GraduationCap,
  Landmark,
} from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";
import { MotionHero, MotionSection } from "@/components/MotionReveal";

export const revalidate = 60;

export const metadata = {
  title: "โครงสร้างการบริหาร | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
  description:
    "แผนผังโครงสร้างองค์กร สายการบังคับบัญชา คณะผู้บริหาร และหน่วยงานภายใน คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
};

const EXECUTIVE_LEFT = [
  {
    role: "รองคณบดี",
    title: "รองคณบดีด้านงานจัดการศึกษา",
    isDeputy: true,
  },
  {
    role: "ผู้ช่วยคณบดี",
    title: "ผู้ช่วยคณบดีด้านงานพัฒนานักศึกษา",
    isDeputy: false,
  },
  {
    role: "ผู้ช่วยคณบดี",
    title: "ผู้ช่วยคณบดีด้านงานทำนุบำรุงศิลปะและวัฒนธรรม",
    isDeputy: false,
  },
];

const EXECUTIVE_RIGHT = [
  {
    role: "รองคณบดี",
    title: "รองคณบดีด้านงานวิจัยและพัฒนา งานฝึกอบรมและบริการวิชาการ",
    isDeputy: true,
  },
  {
    role: "ผู้ช่วยคณบดี",
    title: "ผู้ช่วยคณบดีด้านงานจัดการศึกษา (ประกันคุณภาพการศึกษา)",
    isDeputy: false,
  },
];

const DIVISIONS = [
  {
    code: "01",
    title: "งานบริหารงานทั่วไป",
    subUnits: ["สำนักงานคณบดี"],
  },
  {
    code: "02",
    title: "งานจัดการศึกษา",
    subUnits: ["ระดับปริญญาตรี", "ระดับบัณฑิตศึกษา"],
  },
  {
    code: "03",
    title: "งานวิจัยและบริการวิชาการ",
    subUnits: [],
  },
  {
    code: "04",
    title: "งานพัฒนานักศึกษา",
    subUnits: [],
  },
  {
    code: "05",
    title: "งานทำนุบำรุงศิลปวัฒนธรรม",
    subUnits: [],
  },
];

const ACADEMIC_PROGRAMS = [
  {
    name: "สาขาวิชาสังคมศาสตร์",
    en: "Social Sciences",
  },
  {
    name: "สาขาวิชานวัตกรรมการพัฒนาสังคม",
    en: "Social Development Innovation",
  },
  {
    name: "สาขาวิชาจิตวิทยาสังคม",
    en: "Social Psychology",
  },
  {
    name: "สาขาวิชาภูมิศาสตร์และภูมิสารสนเทศ",
    en: "Geography & Geoinformatics",
  },
  {
    name: "สาขาวิชาคหกรรมศาสตร์",
    en: "Home Economics",
  },
  {
    name: "หลักสูตรระดับบัณฑิตศึกษา (ป.โท / ป.เอก)",
    en: "Graduate Studies (Master's & Doctoral)",
  },
];

export default async function StructurePage() {
  const settings = await getSiteSettings();
  const structureSections = settings.structureSections || [];

  return (
    <main className="min-h-screen bg-background font-sans text-foreground pb-24">
      {/* ================= 1. EDITORIAL MASTHEAD HERO (#0B132B) ================= */}
      <section className="bg-[#0B132B] text-white border-b-4 border-primary pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <Link href="/about" className="hover:text-white transition-colors">
                  เกี่ยวกับคณะ
                </Link>
              </li>
              <li>
                <ChevronRight className="size-3 text-slate-600" />
              </li>
              <li className="text-amber-400 font-semibold" aria-current="page">
                โครงสร้างการบริหาร
              </li>
            </ol>
          </nav>

          <MotionHero>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
                Faculty Organization Chart
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.15] mb-5">
                โครงสร้างการบริหาร{" "}
                <span className="block text-amber-400 mt-1">
                  คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                แผนผังโครงสร้างองค์กร สายการบังคับบัญชา
                การแบ่งส่วนงานบริหารและกลุ่มภารกิจภายในคณะสังคมศาสตร์
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 pt-6 lg:pt-0 border-t border-white/15 lg:border-t-0">
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-5">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    กลุ่มงานหลักภายในคณะ
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {DIVISIONS.length}
                    </span>
                    <span className="text-xs text-slate-300">กลุ่มงาน</span>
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
              <span>แผนผังโครงสร้างองค์กร</span>
            </div>

            <div className="flex items-center gap-3 border-l border-border pl-5 text-xs text-muted-foreground">
              <Link href="/about" className="hover:text-primary transition-colors">
                ภาพรวมคณะ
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

      {/* ================= 3. ORGANIZATION CHART ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 space-y-16">
        <MotionSection>
        <section aria-labelledby="org-chart-heading">
          <div className="mb-10 border-b border-border pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                01 &mdash; Organization Chart
              </div>
              <h2
                id="org-chart-heading"
                className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight"
              >
                แผนผังโครงสร้างองค์กร
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              สายการบังคับบัญชา คณะผู้บริหาร และกลุ่มงานปฏิบัติการ
            </p>
          </div>

          {/* Chart Canvas */}
          <div className="rounded-sm border border-border bg-card p-6 sm:p-10 lg:p-12 overflow-x-auto">
            <div className="min-w-0 lg:min-w-[860px]">
              {/* -------- TIER 1: DEAN + ADVISORY EXPERTS (DASHED LINE) -------- */}
              <div className="relative flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
                {/* Left spacer on desktop so Dean stays dead-center on the vertical spine */}
                <div className="hidden md:block md:w-1/3" />

                {/* Center: Dean */}
                <div className="w-full md:w-1/3 flex justify-center relative z-10">
                  <Link
                    href="/about/executive"
                    className="w-full max-w-[290px] p-5 rounded-sm bg-[#0B132B] text-white border-2 border-primary text-center hover:bg-[#0B132B]/95 transition-colors group"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-widest text-amber-400 mb-1">
                      Dean of Social Sciences
                    </div>
                    <div className="text-base sm:text-lg font-extrabold tracking-tight">
                      คณบดีคณะสังคมศาสตร์
                    </div>
                  </Link>
                </div>

                {/* Right: กรรมการผู้ทรงคุณวุฒิ (Dashed Connector) */}
                <div className="w-full md:w-1/3 flex items-center justify-center md:justify-start">
                  <div className="hidden md:block w-10 lg:w-14 border-t-2 border-dashed border-slate-400 shrink-0" />
                  <div className="w-full max-w-[240px] p-4 rounded-sm bg-muted/50 border border-dashed border-slate-400 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-0.5">
                      Advisory Board
                    </div>
                    <div className="text-sm font-bold text-foreground">
                      กรรมการผู้ทรงคุณวุฒิ
                    </div>
                  </div>
                </div>
              </div>

              {/* Vertical Spine Segment 1 */}
              <div className="flex justify-center">
                <div className="w-0.5 h-8 bg-slate-300" />
              </div>

              {/* -------- TIER 2: DEPUTY & ASSISTANT DEANS (LEFT & RIGHT OF SPINE) -------- */}
              <div className="relative">
                {/* Continuous center vertical spine on desktop */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-0.5 bg-slate-300" />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-14 lg:gap-20 py-2">
                  {/* Left Wing */}
                  <div className="space-y-4">
                    {EXECUTIVE_LEFT.map((exec, idx) => (
                      <div key={idx} className="relative flex items-center md:justify-end">
                        <div
                          className={`w-full md:max-w-[320px] p-4 rounded-sm bg-background border border-border border-l-4 ${
                            exec.isDeputy ? "border-l-primary" : "border-l-[#0B132B]"
                          }`}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-0.5">
                            {exec.role}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                            {exec.title}
                          </div>
                        </div>
                        {/* Horizontal connector from card to center spine */}
                        <div className="hidden md:block w-7 lg:w-10 h-0.5 bg-slate-300 shrink-0" />
                      </div>
                    ))}
                  </div>

                  {/* Right Wing */}
                  <div className="space-y-4 flex flex-col justify-center">
                    {EXECUTIVE_RIGHT.map((exec, idx) => (
                      <div key={idx} className="relative flex items-center md:justify-start">
                        {/* Horizontal connector from center spine to card */}
                        <div className="hidden md:block w-7 lg:w-10 h-0.5 bg-slate-300 shrink-0" />
                        <div
                          className={`w-full md:max-w-[340px] p-4 rounded-sm bg-background border border-border border-l-4 ${
                            exec.isDeputy ? "border-l-primary" : "border-l-[#0B132B]"
                          }`}
                        >
                          <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-0.5">
                            {exec.role}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-foreground leading-snug">
                            {exec.title}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Vertical Spine Segment 2 down to 5-Division Crossbar */}
              <div className="flex justify-center">
                <div className="w-0.5 h-8 bg-slate-300" />
              </div>

              {/* -------- TIER 3: 5 ADMINISTRATIVE DIVISIONS + SUB-UNITS -------- */}
              <div className="relative">
                {/* Horizontal Crossbar connecting the 5 columns (center of col 1 to center of col 5 = 10% to 90%) */}
                <div className="hidden md:block absolute top-0 left-[10%] right-[10%] h-0.5 bg-slate-300" />

                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-3">
                  {DIVISIONS.map((div) => (
                    <div key={div.code} className="flex flex-col items-center">
                      {/* Vertical drop from crossbar */}
                      <div className="hidden md:block w-0.5 h-6 bg-slate-300" />

                      {/* Division Box */}
                      <div className="w-full p-4 rounded-sm bg-[#0B132B] text-white border border-[#0B132B] text-center min-h-[76px] flex flex-col items-center justify-center">
                        <span className="text-[10px] font-bold text-amber-400 tabular-nums tracking-widest mb-1">
                          {div.code}
                        </span>
                        <h3 className="text-xs sm:text-[13px] font-bold leading-snug">
                          {div.title}
                        </h3>
                      </div>

                      {/* Sub-units (if any) */}
                      {div.subUnits.length > 0 && (
                        <div className="w-full pl-4 md:pl-3 mt-2 space-y-2 border-l-2 border-slate-300 ml-4 md:ml-3">
                          {div.subUnits.map((sub, sIdx) => (
                            <div key={sIdx} className="relative flex items-center">
                              <span className="w-3 h-0.5 bg-slate-300 -ml-4 md:-ml-3 mr-2 shrink-0" />
                              <div className="w-full p-2.5 rounded-sm bg-background border border-border text-xs font-semibold text-foreground">
                                {sub}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        </MotionSection>

        {/* ================= 4. DYNAMIC CMS STRUCTURE SECTIONS (IF CONFIGURED) ================= */}
        {structureSections.length > 0 && (
          <MotionSection>
          <section className="space-y-10">
            {structureSections.map((sec) => (
              <div key={sec.id}>
                <div className="mb-5 border-b border-border pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    {sec.titleEn && (
                      <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                        {sec.titleEn}
                      </div>
                    )}
                    <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                      {sec.title}
                    </h2>
                  </div>
                  {sec.description && (
                    <p className="text-xs text-muted-foreground">{sec.description}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {sec.items.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 rounded-sm bg-card border border-border border-t-2 border-t-primary"
                    >
                      {item.tag && (
                        <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-primary mb-1.5">
                          {item.tag}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-foreground mb-1">
                        {item.title}
                      </h3>
                      {item.subtitle && (
                        <p className="text-xs text-muted-foreground mb-2">
                          {item.subtitle}
                        </p>
                      )}
                      {item.description && (
                        <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
          </MotionSection>
        )}

        {/* ================= 5. ACADEMIC DEPARTMENTS & SPECIAL CENTER ================= */}
        <MotionSection>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="mb-5 border-b border-border pb-3 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                  02 &mdash; Academic Departments
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-foreground flex items-center gap-2">
                  <GraduationCap className="size-5 text-primary" />
                  กลุ่มหลักสูตรและสาขาวิชา
                </h2>
              </div>
            </div>

            <div className="rounded-sm bg-card border border-border divide-y divide-border">
              {ACADEMIC_PROGRAMS.map((prog, pIdx) => (
                <Link
                  href="/programs"
                  key={pIdx}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-muted/40 transition-colors group"
                >
                  <div>
                    <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      {prog.name}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {prog.en}
                    </div>
                  </div>
                  <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 sm:p-7 rounded-sm bg-[#0B132B] text-white border border-border">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">
                <Landmark className="size-4" />
                <span>Special Academic Center</span>
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                ศูนย์เชียงรายศึกษา (Chiang Rai Studies Center)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-5">
                ศูนย์กลางรวบรวมองค์ความรู้ งานวิจัย และสืบสานอัตลักษณ์ล้านนาและกลุ่มชาติพันธุ์ในอนุภูมิภาคลุ่มน้ำโขง
              </p>
              <Link
                href="/chiang-rai-studies"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-primary hover:bg-primary/90 text-white text-xs font-semibold transition-colors"
              >
                <span>เข้าสู่หน้าศูนย์เชียงรายศึกษา</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="p-6 sm:p-7 rounded-sm bg-card border border-border border-l-4 border-l-primary">
              <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-2">
                <Landmark className="size-4" />
                <span>Special Academic Center</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                ศูนย์สิ่งทอล้านนา มหาวิทยาลัยราชภัฏเชียงราย
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-5">
                ศูนย์อนุรักษ์ วิจัย และสืบสานภูมิปัญญาผ้าทอและสิ่งทอล้านนาเพื่อพัฒนาท้องถิ่นอย่างยั่งยืน
              </p>
              <a
                href="https://www.facebook.com/LannaTextileCenter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#0B132B] hover:bg-primary text-white text-xs font-semibold transition-colors"
              >
                <span>ติดตามผ่าน Facebook ศูนย์สิ่งทอล้านนา</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <Link
                href="/about/executive"
                className="p-4 rounded-sm bg-card border border-border hover:border-primary transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <UserCheck className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <div>
                    <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                      Leadership Directory
                    </div>
                    <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      ทำเนียบคณะผู้บริหาร
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" />
              </Link>

              <Link
                href="/about/staff"
                className="p-4 rounded-sm bg-card border border-border hover:border-primary transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Users className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <div>
                    <div className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                      Faculty &amp; Staff
                    </div>
                    <div className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                      ค้นหาคณาจารย์และบุคลากร
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" />
              </Link>
            </div>
          </div>
        </section>
        </MotionSection>
      </div>
    </main>
  );
}
