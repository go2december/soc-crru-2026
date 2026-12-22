import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, ArrowLeft, Users, Layers } from 'lucide-react';
import { getSiteSettings, DEFAULT_SITE_SETTINGS } from '@/lib/site-settings';
import { groupLeadersByTier } from '@/lib/student-club';
import { StudentClubLeaderCard } from '@/components/StudentClubLeaderCard';
import { MotionHero, MotionSection } from '@/components/MotionReveal';

export const revalidate = 60;

export const metadata: Metadata = {
  title:
    'โครงสร้างคณะกรรมการและแกนนำสโมสรนักศึกษา | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  description:
    'ผังลำดับชั้นคณะกรรมการบริหารและแกนนำแต่ละฝ่ายของสโมสรนักศึกษาคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  alternates: {
    canonical: '/about/student-club/leaders',
  },
};

export default async function StudentClubLeadersPage() {
  const settings = await getSiteSettings();
  const club =
    settings.studentClubData || DEFAULT_SITE_SETTINGS.studentClubData!;
  const tierGroups = groupLeadersByTier(club.leaders || []);
  const totalLeaders = (club.leaders || []).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-clip">
      {/* Header */}
      <MotionHero className="relative bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300 mb-5"
          >
            <Link href="/" className="hover:text-white transition-colors">
              หน้าหลัก
            </Link>
            <ChevronRight className="size-3.5 text-slate-500" />
            <Link href="/about" className="hover:text-white transition-colors">
              เกี่ยวกับคณะ
            </Link>
            <ChevronRight className="size-3.5 text-slate-500" />
            <Link
              href="/about/student-club"
              className="hover:text-white transition-colors"
            >
              สโมสรนักศึกษา
            </Link>
            <ChevronRight className="size-3.5 text-slate-500" />
            <span className="text-amber-400 font-medium">
              โครงสร้างคณะกรรมการและแกนนำ
            </span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#C2410C]/20 border border-[#C2410C]/50 text-amber-300 text-xs font-bold tracking-wide">
                <Layers className="size-3.5" />
                <span>
                  Organization Hierarchy • ปีการศึกษา {club.academicYear || '2569'}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                ทำเนียบคณะกรรมการและแกนนำสโมสรนักศึกษา
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
                {club.clubNameTh || 'สโมสรนักศึกษาคณะสังคมศาสตร์'} • จัดเรียงตามลำดับชั้นการบริหารงาน ({totalLeaders} ตำแหน่ง)
              </p>
            </div>

            <Link
              href="/about/student-club"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              <ArrowLeft className="size-4" />
              <span>กลับหน้าสโมสรนักศึกษา</span>
            </Link>
          </div>
        </div>
      </MotionHero>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {tierGroups.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-sm p-12 text-center text-slate-500">
            <Users className="size-10 mx-auto mb-3 text-slate-400" />
            <p className="text-sm">ยังไม่มีข้อมูลรายชื่อคณะกรรมการสโมสรนักศึกษา</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tierGroups.map((group, groupIdx) => {
              const isTier1 = group.tier === 1;
              const isTier2 = group.tier === 2;

              return (
                <div key={group.tier}>
                  {/* Vertical hierarchy connector between tiers */}
                  {groupIdx > 0 && (
                    <div
                      className="hidden sm:flex justify-center py-2"
                      aria-hidden="true"
                    >
                      <div className="w-px h-8 bg-slate-300" />
                    </div>
                  )}

                  <MotionSection className="space-y-5">
                    {/* Tier Header */}
                    <div className="flex flex-col items-center text-center space-y-1">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider border ${
                          isTier1
                            ? 'bg-amber-50 text-[#C2410C] border-amber-200'
                            : isTier2
                              ? 'bg-[#0B132B] text-amber-300 border-[#0B132B]'
                              : group.tier === 3
                                ? 'bg-purple-50 text-[#581C87] border-purple-200'
                                : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {group.labelTh}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                        {group.labelEn}
                      </span>
                    </div>

                    {/* Tier Grid */}
                    <div
                      className={`grid gap-5 mx-auto ${
                        group.leaders.length === 1
                          ? 'grid-cols-1 max-w-2xl'
                          : 'grid-cols-1 lg:grid-cols-2 max-w-6xl'
                      }`}
                    >
                      {group.leaders.map((leader) => (
                        <StudentClubLeaderCard
                          key={leader.id}
                          leader={leader}
                          featured={isTier1}
                        />
                      ))}
                    </div>
                  </MotionSection>
                </div>
              );
            })}
          </div>
        )}

        {/* Footer Navigation */}
        <MotionSection className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/about/student-club"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-slate-300 bg-white hover:border-[#C2410C] hover:text-[#C2410C] text-slate-800 text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>กลับหน้าหลักสโมสรนักศึกษา</span>
          </Link>
          <Link
            href="/about/student-club#qa-documents"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#0B132B] hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
          >
            <span>ดูเอกสารคำสั่งแต่งตั้ง (QA)</span>
            <ChevronRight className="size-4" />
          </Link>
        </MotionSection>
      </main>
    </div>
  );
}
