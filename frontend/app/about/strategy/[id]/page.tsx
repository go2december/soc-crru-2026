import { notFound } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  Lightbulb,
  Landmark,
  Cog,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FolderGit2,
} from "lucide-react";
import { getSiteSettings } from "@/lib/site-settings";
import { LucideIcon } from "@/components/LucideIcon";
import { MotionHero, MotionSection } from "@/components/MotionReveal";

export const revalidate = 60;

// Data from the Strategic Plan (Verbatim Preserved Fallback)
const strategies = [
  {
    id: "1",
    number: "01",
    title: "ยุทธศาสตร์ที่ 1",
    name: "การยกระดับคุณภาพการศึกษา",
    subtitle: "Elevating Education Quality",
    icon: GraduationCap,
    goals: [
      "มุ่งเน้นการผลิตบัณฑิตที่เป็นนวัตกรมืออาชีพ มีทักษะสูง และตอบสนองต่อการพัฒนาท้องถิ่นอย่างยั่งยืน",
    ],
    tactics: [
      "ผลิตกำลังคนเพื่อสร้างบัณฑิตที่มีทักษะสูง ตอบโจทย์การพัฒนาพื้นที่โดยเน้นการมีส่วนร่วมของท้องถิ่น (โครงการ Flagship)",
      "ส่งเสริมและพัฒนาคุณภาพนักศึกษาให้เป็นนวัตกรสังคมที่พร้อมรองรับการเปลี่ยนแปลงในอนาคต (โครงการ Flagship)",
      "พัฒนาบุคลากรและส่งเสริมความก้าวหน้าในอาชีพ",
      "จัดหาและเพิ่มประสิทธิภาพทรัพยากรสนับสนุนการเรียนรู้ให้ทันสมัย",
    ],
    projects: [
      "การพัฒนาหลักสูตรเชิงพื้นที่ (Degree) และหลักสูตรคลังหน่วยกิต (Credit Bank)",
      "การจัดการเรียนการสอนรูปแบบสหกิจศึกษาและการศึกษาเชิงบูรณาการกับการทำงาน (CWIE)",
      "โครงการ SMART Faculty of Social Sciences",
    ],
  },
  {
    id: "2",
    number: "02",
    title: "ยุทธศาสตร์ที่ 2",
    name: "การพัฒนางานวิจัย นวัตกรรม และงานสร้างสรรค์",
    subtitle: "Research, Innovation, and Creative Works",
    icon: Lightbulb,
    goals: [
      "มุ่งผลิตผลงานวิจัยเพื่อนำไปใช้ประโยชน์ในชุมชน ท้องถิ่น และระดับภูมิภาคอาเซียน",
    ],
    tactics: [
      "ส่งเสริมและสนับสนุนงานวิจัยและนวัตกรรมเชิงสร้างสรรค์ เพื่อพัฒนาท้องถิ่นอย่างมีส่วนร่วม (โครงการ Flagship)",
    ],
    projects: [
      "พัฒนาระบบบริหารจัดการงานวิจัยและนวัตกรรมที่มุ่งแก้ปัญหาและตอบสนองความต้องการของชุมชน",
      "การพัฒนาและส่งเสริมคุณภาพงานวิจัยเพื่อถ่ายทอดความรู้และเทคโนโลยีสู่ชุมชน",
      "ส่งเสริมศักยภาพนักวิจัยเพื่อเพิ่มขีดความสามารถในการแข่งขัน (Talent Mobility)",
    ],
  },
  {
    id: "3",
    number: "03",
    title: "ยุทธศาสตร์ที่ 3",
    name: "การพัฒนาท้องถิ่น",
    subtitle: "Local Development",
    icon: Landmark,
    goals: [
      "มุ่งเป็นผู้นำในการพัฒนาชุมชนและสังคมให้เข้มแข็ง รวมถึงการอนุรักษ์สืบสานศิลปวัฒนธรรม",
    ],
    tactics: [
      "ส่งเสริมการเรียนรู้ตลอดชีวิต (Lifelong Learning) โดยเน้นทักษะในศตวรรษที่ 21 บนพื้นฐานภูมิปัญญาท้องถิ่น",
      "สร้างแพลตฟอร์มความร่วมมือในรูปแบบจตุรภาคี (คณะ ภาครัฐ ภาคเอกชน และชุมชน) (โครงการ Flagship)",
      "ยกระดับคุณภาพชีวิตของประชาชนในท้องถิ่น",
      "ส่งเสริมและสืบสานศิลปวัฒนธรรมและเอกลักษณ์ของชาติพันธุ์",
    ],
    projects: [
      "การพัฒนา Up-skill / Re-skill / Non-degree",
      "การสร้างผู้ประกอบการท้องถิ่น (Local Startups) ผ่านการถ่ายทอดเทคโนโลยี",
      "การสร้างเครือข่ายความร่วมมือกับหน่วยงานภายนอก",
    ],
  },
  {
    id: "4",
    number: "04",
    title: "ยุทธศาสตร์ที่ 4",
    name: "การพัฒนาระบบ กลไก และการบริหารจัดการ",
    subtitle: "System, Mechanism, and Management Development",
    icon: Cog,
    goals: [
      "มุ่งพัฒนาคณะให้เป็นองค์กรแห่งการเรียนรู้ที่มีคุณภาพ มีธรรมาภิบาล และมีประสิทธิภาพระดับชาติ",
    ],
    tactics: [
      "ปฏิรูประบบบริหารจัดการที่เอื้อต่อการเป็นคณะเพื่อการพัฒนาท้องถิ่นที่มีธรรมาภิบาล (Flagship)",
      "สร้างองค์กรให้เป็นองค์กรแห่งความสุข (Happy Organization)",
      "แสวงหารายได้เพื่อความมั่นคงของหน่วยงาน",
    ],
    projects: [
      "ปรับปรุงการบริหารจัดการมุ่งสู่การพัฒนาชุมชนเชิงพื้นที่ (Area-Based and Community)",
      "ปรับระบบการประกันคุณภาพการศึกษาเข้าสู่มาตรฐานสากล (AUN-QA)",
      "โครงการ Happy Faculty of Social Sciences",
    ],
  },
];

export function generateStaticParams() {
  return strategies.map((strategy) => ({
    id: strategy.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const settings = await getSiteSettings();
  const dbStrat = settings.strategicPlans?.find((s) => s.id === id);
  const fallbackStrat = strategies.find((s) => s.id === id);
  const strategy = dbStrat || fallbackStrat;

  if (!strategy) {
    return {
      title: "ไม่พบยุทธศาสตร์ | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย",
    };
  }

  const title =
    (strategy as any).badge || (strategy as any).title || `ยุทธศาสตร์ที่ ${id}`;
  return {
    title: `${title}: ${strategy.name} | แผนยุทธศาสตร์ คณะสังคมศาสตร์ มร.ชร.`,
    description: `เป้าประสงค์ กลยุทธ์ และโครงการสำคัญ Flagship ของ ${title} (${strategy.name}) แผนยุทธศาสตร์ 5 ปี คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย`,
  };
}

export default async function StrategyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const settings = await getSiteSettings();
  const dbStrategy = settings.strategicPlans?.find((s) => s.id === id);
  const fallbackStrategy = strategies.find((s) => s.id === id);

  if (!dbStrategy && !fallbackStrategy) {
    notFound();
  }

  const strategy = {
    ...fallbackStrategy,
    ...dbStrategy,
    number: dbStrategy?.number || fallbackStrategy?.number || String(id).padStart(2, "0"),
    title: dbStrategy?.badge || fallbackStrategy?.title || `ยุทธศาสตร์ที่ ${id}`,
    name: dbStrategy?.name || fallbackStrategy?.name,
    subtitle: dbStrategy?.desc || fallbackStrategy?.subtitle,
    goals: dbStrategy?.objectives?.length
      ? dbStrategy.objectives
      : fallbackStrategy?.goals || [],
    tactics: fallbackStrategy?.tactics || [],
    projects: fallbackStrategy?.projects || [],
    kpis: dbStrategy?.kpis || [],
  };

  const currentIndex = strategies.findIndex((s) => s.id === id);
  const prevStrategy = currentIndex > 0 ? strategies[currentIndex - 1] : null;
  const nextStrategy =
    currentIndex < strategies.length - 1 ? strategies[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-background font-sans text-foreground pb-24">
      {/* ================= 1. EDITORIAL MASTHEAD HERO (#0B132B) ================= */}
      <section className="bg-[#0B132B] text-white border-b-4 border-primary pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <li>
                <Link
                  href="/about/strategy"
                  className="hover:text-white transition-colors"
                >
                  แผนยุทธศาสตร์
                </Link>
              </li>
              <li>
                <ChevronRight className="size-3 text-slate-600" />
              </li>
              <li
                className="text-amber-400 font-semibold truncate max-w-[200px] sm:max-w-none"
                aria-current="page"
              >
                {strategy.title}
              </li>
            </ol>
          </nav>

          <MotionHero className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-3">
                {strategy.title} &bull; Strategic Issue {strategy.number}
              </div>

              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
                {strategy.name}
              </h1>

              {strategy.subtitle && (
                <p className="text-slate-300 text-sm sm:text-base mt-3">
                  {strategy.subtitle}
                </p>
              )}
            </div>

            <div className="hidden sm:flex items-center justify-center size-16 rounded-sm bg-white/5 border border-white/15 text-amber-400 shrink-0">
              <LucideIcon
                name={strategy.icon as any}
                className="size-7"
                strokeWidth={1.75}
              />
            </div>
          </MotionHero>
        </div>
      </section>

      {/* ================= 2. CHARTER CONTENT SECTIONS ================= */}
      <MotionSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-12 sm:space-y-14">
        {/* Back Link */}
        <div>
          <Link
            href="/about/strategy"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>ย้อนกลับไปหน้าแผนยุทธศาสตร์ภาพรวม</span>
          </Link>
        </div>

        {/* 1. Goals (เป้าประสงค์) */}
        <section>
          <div className="mb-5 border-b border-border pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                01 &mdash; Goals
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                เป้าประสงค์
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              เป้าหมายหลักที่ต้องการให้เกิดขึ้นตามประเด็นยุทธศาสตร์
            </p>
          </div>

          <ul className="rounded-sm bg-card border border-border divide-y divide-border">
            {strategy.goals.map((goal, idx) => (
              <li
                key={idx}
                className="p-5 sm:p-6 flex items-start gap-4"
              >
                <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  {goal}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2. Tactics (กลยุทธ์ / แนวทางการพัฒนา) */}
        <section>
          <div className="mb-5 border-b border-border pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                02 &mdash; Tactics
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                กลยุทธ์และแนวทางการพัฒนา
              </h2>
            </div>
            <p className="text-xs text-muted-foreground">
              มาตรการและกลไกขับเคลื่อนการปฏิบัติงานสู่ความสำเร็จ
            </p>
          </div>

          <div className="rounded-sm bg-card border border-border divide-y divide-border">
            {strategy.tactics.map((tactic, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 flex items-start gap-5 hover:bg-muted/30 transition-colors"
              >
                <span className="text-base font-extrabold text-primary tabular-nums shrink-0 pt-0.5">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {tactic}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Flagship Projects (โครงการสำคัญ) */}
        {strategy.projects && strategy.projects.length > 0 && (
          <section className="p-7 sm:p-10 rounded-sm bg-[#0B132B] text-white border border-border">
            <div className="mb-6 pb-4 border-b border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-1">
                  03 &mdash; Flagship Projects
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  โครงการสำคัญ (Flagship)
                </h2>
              </div>
              <p className="text-xs text-slate-300">
                โครงการเรือธงที่เป็นรูปธรรมเพื่อขับเคลื่อนยุทธศาสตร์
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {strategy.projects.map((project, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-sm bg-white/5 border border-white/15 flex items-start gap-3.5 hover:border-amber-400/60 transition-colors"
                >
                  <FolderGit2 className="size-4 text-amber-400 shrink-0 mt-1" />
                  <span className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {project}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. KPIs (if configured in CMS) */}
        {strategy.kpis && strategy.kpis.length > 0 && (
          <section>
            <div className="mb-5 border-b border-border pb-3">
              <div className="text-xs font-bold text-primary tracking-widest uppercase mb-1">
                04 &mdash; Key Performance Indicators
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-foreground">
                ตัวชี้วัดความสำเร็จ (KPIs)
              </h2>
            </div>

            <ul className="rounded-sm bg-card border border-border divide-y divide-border">
              {strategy.kpis.map((kpi, idx) => (
                <li
                  key={idx}
                  className="p-4 sm:p-5 flex items-start gap-4 text-sm sm:text-base text-slate-700"
                >
                  <span className="text-xs font-bold text-primary tabular-nums pt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{kpi}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* ================= 3. STRATEGY NAVIGATION SWITCHER ================= */}
        <section className="pt-8 border-t border-border">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevStrategy ? (
              <Link
                href={`/about/strategy/${prevStrategy.id}`}
                className="p-5 rounded-sm bg-card border border-border hover:border-primary transition-colors flex items-center gap-4 group"
              >
                <ArrowLeft className="size-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
                <div className="min-w-0">
                  <div className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider">
                    ยุทธศาสตร์ก่อนหน้า
                  </div>
                  <div className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors mt-0.5">
                    {prevStrategy.title}: {prevStrategy.name}
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextStrategy ? (
              <Link
                href={`/about/strategy/${nextStrategy.id}`}
                className="p-5 rounded-sm bg-card border border-border hover:border-primary transition-colors flex items-center justify-between text-right gap-4 group sm:col-start-2"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider">
                    ยุทธศาสตร์ถัดไป
                  </div>
                  <div className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors mt-0.5">
                    {nextStrategy.title}: {nextStrategy.name}
                  </div>
                </div>
                <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary shrink-0 transition-colors" />
              </Link>
            ) : null}
          </div>
        </section>
      </MotionSection>
    </main>
  );
}
