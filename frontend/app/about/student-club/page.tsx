import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ChevronRight,
  Users,
  FileText,
  Download,
  Calendar,
  Award,
  Mail,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  Sparkles,
  CheckCircle2,
  ClipboardList,
} from 'lucide-react';
import { getSiteSettings, DEFAULT_SITE_SETTINGS } from '@/lib/site-settings';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';
import {
  FacultyNewsItem,
  getFacultyNewsImageUrl,
} from '@/lib/faculty-news';
import {
  AwardItem,
  AWARD_LEVEL_LABELS,
  formatRecipientsSummary,
} from '@/lib/awards';
import { MotionHero, MotionSection } from '@/components/MotionReveal';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'สโมสรนักศึกษาคณะสังคมศาสตร์ | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  description:
    'โครงสร้างแกนนำสโมสรนักศึกษาคณะสังคมศาสตร์ บทบาทหน้าที่ เอกสารประกอบการประกันคุณภาพการศึกษา (QA) กิจกรรมพัฒนานักศึกษา และช่องทางติดต่อ',
  alternates: {
    canonical: '/about/student-club',
  },
  openGraph: {
    title: 'สโมสรนักศึกษาคณะสังคมศาสตร์ | มหาวิทยาลัยราชภัฏเชียงราย',
    description:
      'รายชื่อแกนนำสโมสรนักศึกษา เอกสารคำสั่งแต่งตั้ง แผนปฏิบัติการ กิจกรรม และรางวัลนักศึกษาดีเด่น',
    url: '/about/student-club',
    type: 'website',
    locale: 'th_TH',
    siteName: 'คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  },
};

function formatThaiDate(dateString?: string | null): string {
  if (!dateString) return '';
  try {
    return new Date(dateString).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return '';
  }
}

export default async function StudentClubPage() {
  const apiUrl = getApiBaseUrl();

  const [settingsResult, newsResult, awardsResult] = await Promise.allSettled([
    getSiteSettings(),
    fetch(`${apiUrl}/api/news?category=EVENT&limit=4`, {
      next: { revalidate: 60 },
    }).then((r) => (r.ok ? r.json() : null)),
    fetch(`${apiUrl}/api/awards?category=STUDENT&limit=4`, {
      next: { revalidate: 60 },
    }).then((r) => (r.ok ? r.json() : null)),
  ]);

  const settings =
    settingsResult.status === 'fulfilled'
      ? settingsResult.value
      : DEFAULT_SITE_SETTINGS;

  const club =
    settings.studentClubData || DEFAULT_SITE_SETTINGS.studentClubData!;
  const leaders = [...(club.leaders || [])].sort(
    (a, b) => (a.order ?? 999) - (b.order ?? 999),
  );

  const newsItems: FacultyNewsItem[] =
    newsResult.status === 'fulfilled' && newsResult.value
      ? Array.isArray(newsResult.value)
        ? newsResult.value
        : newsResult.value.data || newsResult.value.items || []
      : [];

  const awardItems: AwardItem[] =
    awardsResult.status === 'fulfilled' && awardsResult.value
      ? awardsResult.value.items || []
      : [];

  const appointmentHref = club.appointmentDocUrl
    ? getAssetUrl(club.appointmentDocUrl)
    : null;
  const workPlanHref = club.workPlanDocUrl
    ? getAssetUrl(club.workPlanDocUrl)
    : null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-clip">
      {/* ===================================================================== */}
      {/* 1. EDITORIAL HERO                                                     */}
      {/* ===================================================================== */}
      <MotionHero className="relative bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-300 mb-6"
          >
            <Link href="/" className="hover:text-white transition-colors">
              หน้าหลัก
            </Link>
            <ChevronRight className="size-3.5 text-slate-500" />
            <Link href="/about" className="hover:text-white transition-colors">
              เกี่ยวกับคณะ
            </Link>
            <ChevronRight className="size-3.5 text-slate-500" />
            <span className="text-amber-400 font-medium">สโมสรนักศึกษา</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5 min-w-0">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#C2410C]/20 border border-[#C2410C]/50 text-amber-300 text-xs font-bold tracking-wide">
                <Sparkles className="size-3.5" />
                <span>ปีการศึกษา {club.academicYear || '2569'} • องค์กรนักศึกษา</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight [overflow-wrap:anywhere]">
                {club.clubNameTh || 'สโมสรนักศึกษาคณะสังคมศาสตร์'}
              </h1>

              {club.clubNameEn && (
                <p className="text-sm sm:text-base font-medium text-amber-400/90 tracking-wide uppercase">
                  {club.clubNameEn}
                </p>
              )}

              {club.slogan && (
                <p className="text-base sm:text-lg text-slate-200 leading-relaxed border-l-2 border-[#C2410C] pl-4">
                  {club.slogan}
                </p>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#leaders"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-semibold transition-transform active:scale-[0.98]"
                >
                  <Users className="size-4" />
                  <span>ทำเนียบแกนนำสโมสรฯ</span>
                </a>
                <a
                  href="#qa-documents"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-semibold transition-transform active:scale-[0.98]"
                >
                  <FileText className="size-4 text-amber-400" />
                  <span>เอกสารประกันคุณภาพ (QA)</span>
                </a>
              </div>
            </div>

            {/* Hero Image or Summary Panel */}
            <div className="lg:col-span-5">
              {club.heroImageUrl ? (
                <div className="rounded-sm overflow-hidden border border-white/15 bg-slate-900 shadow-lg">
                  <img
                    src={getAssetUrl(club.heroImageUrl)}
                    alt={club.clubNameTh || 'สโมสรนักศึกษาคณะสังคมศาสตร์'}
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                </div>
              ) : (
                <div className="rounded-sm border border-white/15 bg-white/5 p-6 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    บทบาทต่อการประกันคุณภาพการศึกษา
                  </div>
                  <ul className="space-y-3 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        เชื่อมโยงสายงาน <strong>ผู้ช่วยคณบดีด้านงานพัฒนานักศึกษา</strong> เพื่อส่งเสริมทักษะบัณฑิต
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        จัดเก็บคำสั่งแต่งตั้ง แผนปฏิบัติการ และหลักฐานกิจกรรมนักศึกษาอย่างเป็นระบบ
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        เป็นกลไกรับฟังเสียงนักศึกษา (Student Engagement) ประจำปีการศึกษา {club.academicYear}
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </MotionHero>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* =================================================================== */}
        {/* 2. VISION & MISSION                                                 */}
        {/* =================================================================== */}
        {(club.vision || club.mission) && (
          <MotionSection className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {club.vision && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-xs">
                <div className="text-xs font-bold uppercase tracking-wider text-[#C2410C] mb-2">
                  วิสัยทัศน์ (Vision)
                </div>
                <p className="text-base text-slate-800 leading-relaxed font-medium">
                  {club.vision}
                </p>
              </div>
            )}
            {club.mission && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-xs">
                <div className="text-xs font-bold uppercase tracking-wider text-[#581C87] mb-2">
                  พันธกิจและบทบาท (Mission)
                </div>
                <p className="text-base text-slate-700 leading-relaxed">
                  {club.mission}
                </p>
              </div>
            )}
          </MotionSection>
        )}

        {/* =================================================================== */}
        {/* 3. KEY STUDENT LEADERS (PHOTO + POSITION + DUTY)                    */}
        {/* =================================================================== */}
        <section id="leaders" className="scroll-mt-20">
        <MotionSection className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                Executive Committee • ปีการศึกษา {club.academicYear}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                คณะกรรมการและแกนนำสโมสรนักศึกษา
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              แสดงตำแหน่ง รูปภาพ และหน้าที่ความรับผิดชอบของแกนนำแต่ละฝ่าย
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaders.map((leader) => (
              <article
                key={leader.id}
                className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xs hover:border-[#C2410C]/60 transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden relative">
                  {leader.photoUrl ? (
                    <img
                      src={getAssetUrl(leader.photoUrl)}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-100">
                      <Users className="size-12 stroke-[1.5] mb-2 opacity-60" />
                      <span className="text-xs font-medium">
                        ภาพแกนนำสโมสรนักศึกษา
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="inline-block px-2.5 py-1 rounded-sm bg-[#0B132B]/90 text-amber-300 text-xs font-bold shadow-xs">
                      {leader.position || 'คณะกรรมการสโมสรฯ'}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col space-y-2.5">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {leader.name || 'รออัปเดตรายชื่อ'}
                    </h3>
                    {leader.department && (
                      <p className="text-xs font-medium text-[#C2410C] mt-0.5">
                        {leader.department}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                      หน้าที่ความรับผิดชอบ
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {leader.duty || 'ร่วมขับเคลื่อนกิจกรรมพัฒนานักศึกษาของคณะสังคมศาสตร์'}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </MotionSection>
        </section>

        {/* =================================================================== */}
        {/* 4. QA GOVERNANCE & DOCUMENTS                                        */}
        {/* =================================================================== */}
        <section id="qa-documents" className="scroll-mt-20">
        <MotionSection className="space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#581C87]">
              Quality Assurance & Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              เอกสารหลักฐานและระบบประกันคุณภาพการศึกษา
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Doc 1: Appointment Order */}
            <div className="bg-white border border-slate-200 rounded-sm p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex p-2 rounded-sm bg-amber-50 text-[#C2410C] border border-amber-200">
                  <FileText className="size-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {club.appointmentDocTitle ||
                    'คำสั่งแต่งตั้งคณะกรรมการสโมสรนักศึกษา'}
                </h3>
                <p className="text-xs text-slate-600">
                  เอกสารยืนยันโครงสร้างและการแต่งตั้งคณะกรรมการประจำปีการศึกษา{' '}
                  {club.academicYear}
                </p>
              </div>
              {appointmentHref ? (
                <a
                  href={appointmentHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-[#0B132B] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                >
                  <Download className="size-3.5" />
                  <span>ดาวน์โหลดเอกสาร</span>
                </a>
              ) : (
                <span className="inline-flex items-center justify-center px-3 py-2 rounded-sm bg-slate-100 text-slate-500 text-xs font-medium">
                  อยู่ระหว่างอัปโหลดไฟล์คำสั่งประจำปี
                </span>
              )}
            </div>

            {/* Doc 2: Work Plan / Regulations */}
            <div className="bg-white border border-slate-200 rounded-sm p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex p-2 rounded-sm bg-purple-50 text-[#581C87] border border-purple-200">
                  <ClipboardList className="size-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {club.workPlanDocTitle ||
                    'แผนปฏิบัติการและระเบียบสโมสรนักศึกษา'}
                </h3>
                <p className="text-xs text-slate-600">
                  กรอบการดำเนินงาน โครงการพัฒนานักศึกษา และข้อบังคับสโมสรฯ
                </p>
              </div>
              {workPlanHref ? (
                <a
                  href={workPlanHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm bg-[#0B132B] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                >
                  <Download className="size-3.5" />
                  <span>ดาวน์โหลดเอกสาร</span>
                </a>
              ) : (
                <span className="inline-flex items-center justify-center px-3 py-2 rounded-sm bg-slate-100 text-slate-500 text-xs font-medium">
                  อยู่ระหว่างอัปโหลดไฟล์แผนปฏิบัติการ
                </span>
              )}
            </div>

            {/* Doc 3: Student Forms E-Service */}
            <div className="bg-white border border-slate-200 rounded-sm p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex p-2 rounded-sm bg-slate-100 text-slate-800 border border-slate-200">
                  <ArrowUpRight className="size-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  คลังแบบฟอร์มและบริการนักศึกษา
                </h3>
                <p className="text-xs text-slate-600">
                  แบบฟอร์มขออนุมัติจัดกิจกรรม คำร้องนักศึกษา และระบบสารสนเทศคณะ
                </p>
              </div>
              <Link
                href="/eservice/student/forms"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-sm border border-slate-300 hover:border-[#C2410C] hover:text-[#C2410C] text-slate-800 text-xs font-semibold transition-colors"
              >
                <span>ไปที่คลังแบบฟอร์มนักศึกษา</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </MotionSection>
        </section>

        {/* =================================================================== */}
        {/* 5. STUDENT ACTIVITIES (FROM /api/news?category=EVENT)               */}
        {/* =================================================================== */}
        <MotionSection className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C2410C]">
                Student Activities
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                กิจกรรมพัฒนานักศึกษา
              </h2>
            </div>
            <Link
              href="/news?category=EVENT"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:underline"
            >
              <span>ดูกิจกรรมทั้งหมด</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {newsItems.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-sm p-8 text-center text-sm text-slate-500">
              ยังไม่มีข่าวกิจกรรมล่าสุด สามารถติดตามข่าวสารทั้งหมดได้ที่{' '}
              <Link href="/news" className="text-[#C2410C] font-semibold underline">
                หน้าข่าวสารคณะ
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {newsItems.map((item) => {
                const imgUrl = getFacultyNewsImageUrl(item.thumbnailUrl);
                return (
                  <Link
                    key={item.id}
                    href={`/news/${item.slug}`}
                    className="group bg-white border border-slate-200 rounded-sm overflow-hidden hover:border-[#C2410C] transition-colors flex flex-col"
                  >
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                          กิจกรรมคณะสังคมศาสตร์
                        </div>
                      )}
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-2 group-hover:text-[#C2410C] transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Calendar className="size-3.5" />
                        <span>{formatThaiDate(item.publishedAt || item.createdAt)}</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </MotionSection>

        {/* =================================================================== */}
        {/* 6. STUDENT AWARDS (FROM /api/awards?category=STUDENT)               */}
        {/* =================================================================== */}
        <MotionSection className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#581C87]">
                Student Outcomes & Honors
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                รางวัลและความภาคภูมิใจของนักศึกษา
              </h2>
            </div>
            <Link
              href="/about/awards"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:underline"
            >
              <span>ดูทำเนียบรางวัลทั้งหมด</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {awardItems.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-sm p-8 text-center text-sm text-slate-500">
              ติดตามรางวัลและเกียรติคุณของคณะได้ที่{' '}
              <Link
                href="/about/awards"
                className="text-[#C2410C] font-semibold underline"
              >
                เชิดชูเกียรติ & ผลงานดีเด่น
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {awardItems.map((award) => (
                <Link
                  key={award.id}
                  href={`/about/awards/${award.id}`}
                  className="group bg-white border border-slate-200 rounded-sm p-5 hover:border-[#C2410C] transition-colors flex gap-4 items-start"
                >
                  <div className="p-2.5 rounded-sm bg-amber-50 text-[#C2410C] border border-amber-200 shrink-0">
                    <Award className="size-5" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                      <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-slate-700">
                        พ.ศ. {award.awardYear + 543}
                      </span>
                      <span className="px-2 py-0.5 rounded-sm bg-amber-100 text-amber-800">
                        {AWARD_LEVEL_LABELS[award.awardLevel]}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#C2410C] transition-colors line-clamp-2">
                      {award.title}
                    </h3>
                    {award.recipients?.length > 0 && (
                      <p className="text-xs text-slate-600 line-clamp-1">
                        {formatRecipientsSummary(award.recipients)}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </MotionSection>

        {/* =================================================================== */}
        {/* 7. CONTACT & STUDENT ENGAGEMENT                                     */}
        {/* =================================================================== */}
        <MotionSection className="bg-[#0B132B] text-white rounded-sm p-6 sm:p-8 border-t-4 border-[#C2410C]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Student Voice & Contact
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                ติดต่อสโมสรนักศึกษา & ช่องทางรับฟังข้อเสนอแนะ
              </h2>
              <div className="space-y-2 text-sm text-slate-300 pt-1">
                {club.officeLocation && (
                  <p className="flex items-start gap-2">
                    <MapPin className="size-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{club.officeLocation}</span>
                  </p>
                )}
                {club.contactEmail && (
                  <p className="flex items-center gap-2">
                    <Mail className="size-4 text-amber-400 shrink-0" />
                    <a
                      href={`mailto:${club.contactEmail}`}
                      className="hover:text-white underline"
                    >
                      {club.contactEmail}
                    </a>
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              {club.facebookUrl && (
                <a
                  href={club.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-semibold transition-colors"
                >
                  <span>Facebook สโมสรฯ</span>
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              {club.instagramUrl && (
                <a
                  href={club.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
                >
                  <span>Instagram / Social</span>
                  <ExternalLink className="size-3.5" />
                </a>
              )}
              <Link
                href="/about/structure"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <span>โครงสร้างการบริหารคณะ</span>
                <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        </MotionSection>
      </main>
    </div>
  );
}
