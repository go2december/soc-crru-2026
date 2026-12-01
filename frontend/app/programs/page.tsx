import { fetchPrograms } from '@/lib/api';
import Breadcrumb from '@/components/Breadcrumb';
import ProgramsExplorerClient from '@/components/ProgramsExplorerClient';
import Link from 'next/link';
import { 
  GraduationCap, 
  Calendar, 
  PhoneCall, 
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MotionHero, MotionSection } from '@/components/MotionReveal';

interface Props {
  searchParams: Promise<{
    level?: string;
  }>;
}

export const metadata = {
  title: 'หลักสูตรการศึกษา | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  description: 'ข้อมูลหลักสูตรระดับปริญญาตรี ปริญญาโท และปริญญาเอก คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย ครอบคลุมทั้งภูมิศาสตร์ นวัตกรรมการพัฒนาสังคม จิตวิทยาสังคม คหกรรมศาสตร์ และยุทธศาสตร์การพัฒนาภูมิภาค',
};

export default async function ProgramsPage(props: Props) {
  const searchParams = await props.searchParams;
  const levelFilter = searchParams.level;

  // Fetch all active programs from database
  const allPrograms = await fetchPrograms();

  const bachelorCount = allPrograms.filter(p => p.degreeLevel === 'BACHELOR').length;
  const masterCount = allPrograms.filter(p => p.degreeLevel === 'MASTER').length;
  const doctoralCount = allPrograms.filter(p => p.degreeLevel === 'DOCTORAL' || p.degreeLevel === 'PHD').length;

  return (
    <div className="bg-[#F8FAFC] font-sans text-slate-800 min-h-screen">
      {/* =========================================================================
          1. HERO HEADER: Lanna Midnight Slate Editorial Masthead
          ========================================================================= */}
      <header className="bg-[#0B132B] text-white border-b-4 border-primary py-12 sm:py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <MotionHero>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-amber-400 mb-3">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>ACADEMIC PROGRAMS • คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 font-heading tracking-tight leading-tight">
                หลักสูตรการศึกษา
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-light">
                ข้อมูลหลักสูตรระดับปริญญาตรี และระดับบัณฑิตศึกษา (ปริญญาโท–ปริญญาเอก)
                ที่เปิดสอนตามมาตรฐานคุณวุฒิระดับอุดมศึกษา มุ่งผลิตบัณฑิตเพื่อการพัฒนาท้องถิ่นและสากล
              </p>
            </div>

            {/* 4-cell Ledger Breakdown */}
            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 border border-white/15 bg-white/[0.03] rounded-sm divide-x divide-y divide-white/15">
                <div className="p-3.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    ทั้งหมด
                  </span>
                  <span className="text-2xl font-bold text-white font-heading tabular-nums">
                    {allPrograms.length}
                  </span>
                  <span className="text-[11px] text-slate-400 ml-1">หลักสูตร</span>
                </div>
                <div className="p-3.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    ปริญญาตรี
                  </span>
                  <span className="text-2xl font-bold text-amber-400 font-heading tabular-nums">
                    {bachelorCount}
                  </span>
                  <span className="text-[11px] text-slate-400 ml-1">สาขา</span>
                </div>
                <div className="p-3.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    ปริญญาโท
                  </span>
                  <span className="text-2xl font-bold text-white font-heading tabular-nums">
                    {masterCount}
                  </span>
                  <span className="text-[11px] text-slate-400 ml-1">สาขา</span>
                </div>
                <div className="p-3.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 block">
                    ปริญญาเอก
                  </span>
                  <span className="text-2xl font-bold text-white font-heading tabular-nums">
                    {doctoralCount}
                  </span>
                  <span className="text-[11px] text-slate-400 ml-1">สาขา</span>
                </div>
              </div>
            </div>
          </div>
          </MotionHero>
        </div>
      </header>

      {/* =========================================================================
          2. ADMISSION LINK STRIP: Direct links to official CRRU portals
          ========================================================================= */}
      <section className="bg-white border-b border-border">
        <div className="container mx-auto px-4 max-w-6xl py-3.5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-50 border border-border border-l-4 border-l-primary p-3 sm:p-4 rounded-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#0B132B] flex items-center justify-center text-amber-400 shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-[#0B132B] block">
                  การรับสมัครนักศึกษาใหม่
                </span>
                <span className="text-[11px] sm:text-xs text-slate-600">
                  ตรวจสอบกำหนดการ คุณสมบัติ และยื่นสมัครผ่านระบบรับสมัครของมหาวิทยาลัยราชภัฏเชียงราย
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
              <Button
                asChild
                size="sm"
                className="bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-sm flex-1 sm:flex-initial"
              >
                <a
                  href="https://admission.crru.ac.th/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5"
                >
                  <span>รับสมัคร ปริญญาตรี</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-slate-300 text-[#0B132B] hover:bg-slate-100 text-xs font-semibold rounded-sm flex-1 sm:flex-initial"
              >
                <a
                  href="https://orasis.crru.ac.th/gds_crru/index.php/main/home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5"
                >
                  <span>รับสมัคร ป.โท-เอก</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. MAIN CONTENT: Breadcrumb & Programs Explorer
          ========================================================================= */}
      <main className="container mx-auto px-4 max-w-6xl py-8">
        <Breadcrumb items={[{ label: 'หลักสูตรทั้งหมด', href: '/programs' }]} />

        <div className="mt-6">
          <ProgramsExplorerClient programs={allPrograms} initialLevel={levelFilter} />
        </div>
      </main>

      {/* =========================================================================
          4. OFFICIAL CONTACT FOOTNOTE: Factual Inquiry Info
          ========================================================================= */}
      <section className="py-12 bg-white border-t border-border mt-16">
        <MotionSection>
        <div className="container mx-auto px-4 max-w-4xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-border bg-slate-50/70 p-6 sm:p-8 rounded-sm">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-sm bg-[#0B132B] text-amber-400 flex items-center justify-center shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#0B132B] mb-1">
                ต้องการข้อมูลหลักสูตรเพิ่มเติม
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ติดต่อกลุ่มงานบริหารวิชาการ คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
                <br />
                โทรศัพท์: 0-5377-6000 ต่อ คณะสังคมศาสตร์ หรือส่งข้อความผ่านแบบฟอร์มติดต่อ
              </p>
            </div>
          </div>
          <Button
            asChild
            variant="outline"
            className="border-[#0B132B] text-[#0B132B] hover:bg-[#0B132B] hover:text-white font-semibold text-xs px-5 rounded-sm shrink-0"
          >
            <Link href="/contact" className="inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              <span>ข้อมูลติดต่อและแผนที่คณะ</span>
            </Link>
          </Button>
        </div>
        </MotionSection>
      </section>
    </div>
  );
}
