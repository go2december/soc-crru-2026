import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Map,
  Building2,
  GraduationCap,
  BookOpen,
  Landmark,
  Laptop,
  Newspaper,
  ShieldCheck,
  ArrowUpRight,
  Code2,
  ChevronRight,
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { MotionHero, MotionSection, MotionItem } from '@/components/MotionReveal';
import { getApiBaseUrl } from '@/lib/api-config';

export const metadata: Metadata = {
  title: 'แผนผังเว็บไซต์ (Sitemap) | คณะสังคมศาสตร์ มร.ชร.',
  description:
    'แผนผังโครงสร้างเว็บไซต์คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย รวมลิงก์เข้าถึงทุกหน้าสำคัญ หลักสูตร งานวิจัย ศูนย์เชียงรายศึกษา และบริการอิเล็กทรอนิกส์',
  alternates: {
    canonical: '/sitemap',
  },
};

type ProgramItem = {
  code?: string;
  nameTh?: string;
  degreeNameTh?: string;
  level?: string;
};

async function fetchPrograms(): Promise<ProgramItem[]> {
  try {
    const res = await fetch(`${getApiBaseUrl()}/api/programs?limit=50`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    const list = json.data || json || [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

interface SitemapGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  links: { label: string; href: string; desc?: string }[];
}

export default async function HtmlSitemapPage() {
  const programs = await fetchPrograms();

  const programLinks = [
    { label: 'รวมหลักสูตรทั้งหมด (Programs Explorer)', href: '/programs', desc: 'ค้นหาและเปรียบเทียบหลักสูตรทุกระดับ' },
    ...programs
      .filter((p) => p.code && p.nameTh)
      .map((p) => ({
        label: p.nameTh as string,
        href: `/programs/${p.code}`,
        desc: p.degreeNameTh || p.code,
      })),
    { label: 'การรับสมัครนักศึกษา (Admissions)', href: '/admissions', desc: 'รอบรับสมัคร ปฏิทิน และทุนการศึกษา' },
    { label: 'ระบบคลังหน่วยกิต (Credit Bank)', href: '/academics/credit-bank' },
    { label: 'หลักสูตรระยะสั้น (Short Courses)', href: '/academics/short-courses' },
  ];

  const groups: SitemapGroup[] = [
    {
      id: 'about',
      title: 'หน้าหลักและข้อมูลองค์กร',
      subtitle: 'About Faculty',
      icon: Building2,
      links: [
        { label: 'หน้าแรก (Home)', href: '/', desc: 'ภาพรวมข่าวสาร กิจกรรม และจุดเด่นของคณะ' },
        { label: 'เกี่ยวกับคณะสังคมศาสตร์', href: '/about', desc: 'ประวัติความเป็นมา วิสัยทัศน์ และพันธกิจ' },
        { label: 'คณะผู้บริหาร', href: '/about/executive', desc: 'คณบดี รองคณบดี และผู้บริหารคณะ' },
        { label: 'โครงสร้างองค์กร', href: '/about/structure', desc: 'แผนผังการบริหารงานและหน่วยงานภายใน' },
        { label: 'ทำเนียบบุคลากร', href: '/about/staff', desc: 'รายชื่อคณาจารย์และบุคลากรสายสนับสนุน' },
        { label: 'แผนยุทธศาสตร์คณะฯ', href: '/about/strategy', desc: 'วิสัยทัศน์ พันธกิจ และเป้าหมายเชิงยุทธศาสตร์' },
      ],
    },
    {
      id: 'programs',
      title: 'หลักสูตรและการรับสมัคร',
      subtitle: 'Academics & Admissions',
      icon: GraduationCap,
      links: programLinks,
    },
    {
      id: 'research',
      title: 'วิจัย นวัตกรรม และบริการวิชาการ',
      subtitle: 'Research & Academic Services',
      icon: BookOpen,
      links: [
        { label: 'ศูนย์กลางงานวิจัยและบริการวิชาการ', href: '/research' },
        { label: 'ฐานข้อมูลโครงการวิจัย', href: '/research/database', desc: 'สืบค้นผลงานวิจัยและระบบอ้างอิง' },
        { label: 'วารสารสังคมศาสตร์ (Journal)', href: '/research/journal' },
        { label: 'บริการวิชาการสู่สังคม', href: '/research/services', desc: 'โครงการบริการและแบบฟอร์มขอรับบริการ' },
        { label: 'คำร้องขอรับบริการวิชาการ', href: '/research/services/request' },
        { label: 'ความร่วมมือทางวิชาการ (MOU)', href: '/research/mou' },
        { label: 'นวัตกรรมและสตาร์ทอัพ (Startups)', href: '/research/startups' },
      ],
    },
    {
      id: 'chiang-rai-studies',
      title: 'ศูนย์เชียงรายศึกษา',
      subtitle: 'Chiang Rai Studies Center',
      icon: Landmark,
      links: [
        { label: 'หน้าหลักศูนย์เชียงรายศึกษา', href: '/chiang-rai-studies' },
        { label: 'คลังข้อมูลมรดกวัฒนธรรม (Archive)', href: '/chiang-rai-studies/archive' },
        { label: 'บทความวิชาการท้องถิ่น', href: '/chiang-rai-studies/articles' },
        { label: 'กิจกรรมและโครงการ', href: '/chiang-rai-studies/activities' },
        { label: 'แหล่งเรียนรู้ในจังหวัดเชียงราย', href: '/chiang-rai-studies/learning-sites' },
        { label: 'ประวัติ วัตถุประสงค์ และโครงสร้างศูนย์ฯ', href: '/chiang-rai-studies/about/history' },
        { label: 'บุคลากรและติดต่อศูนย์เชียงรายศึกษา', href: '/chiang-rai-studies/contact' },
      ],
    },
    {
      id: 'eservice',
      title: 'บริการอิเล็กทรอนิกส์ (e-Service)',
      subtitle: 'Digital Services',
      icon: Laptop,
      links: [
        { label: 'ปฏิทินกิจกรรมและวิชาการ', href: '/eservice/calendar' },
        { label: 'ประกาศจัดซื้อจัดจ้าง', href: '/eservice/procurement' },
        { label: 'บริการออนไลน์สำหรับนักศึกษา', href: '/eservice/student' },
        { label: 'คลังแบบฟอร์มนักศึกษา', href: '/eservice/student/forms' },
        { label: 'บริการออนไลน์สำหรับบุคลากร', href: '/eservice/staff' },
        { label: 'คลังแบบฟอร์มบุคลากร', href: '/eservice/staff/forms' },
      ],
    },
    {
      id: 'news-contact',
      title: 'ข่าวสารและการติดต่อ',
      subtitle: 'News & Contact',
      icon: Newspaper,
      links: [
        { label: 'ข่าวประชาสัมพันธ์และประกาศทั้งหมด', href: '/news' },
        { label: 'ติดต่อคณะสังคมศาสตร์', href: '/contact', desc: 'ที่ตั้ง แผนที่ โทรศัพท์ และอีเมล' },
      ],
    },
    {
      id: 'legal',
      title: 'นโยบายและมาตรฐานเว็บไซต์',
      subtitle: 'Governance & Legal',
      icon: ShieldCheck,
      links: [
        { label: 'นโยบายความเป็นส่วนตัว (PDPA)', href: '/privacy-policy' },
        { label: 'ข้อกำหนดการใช้งานเว็บไซต์ (Terms of Use)', href: '/terms' },
        { label: 'แผนผังเว็บไซต์ (HTML Sitemap)', href: '/sitemap' },
      ],
    },
  ];

  const totalLinks = groups.reduce((acc, g) => acc + g.links.length, 0);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Masthead */}
      <section className="bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <MotionHero>
            <div className="mb-6">
              <Breadcrumb
                items={[{ label: 'แผนผังเว็บไซต์ (Sitemap)' }]}
                className="text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_svg]:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-amber-300 mb-4">
                  <Map className="size-3.5" aria-hidden="true" />
                  <span>Site Directory · Navigation Index</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading text-white leading-tight">
                  แผนผังเว็บไซต์ (Sitemap)
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-body">
                  รวมโครงสร้างหน้าเว็บไซต์ทั้งหมดของคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
                  เพื่อความสะดวกในการค้นหาข้อมูล หลักสูตร งานวิจัย ศูนย์เชียงรายศึกษา และบริการออนไลน์
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="bg-white/5 border border-white/15 rounded-sm p-5 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400 uppercase tracking-wider">หมวดหมู่หลัก</span>
                    <span className="font-mono font-bold text-white">{groups.length} หมวด</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400 uppercase tracking-wider">จุดเชื่อมโยงหลัก</span>
                    <span className="font-mono font-bold text-amber-300">{totalLinks} หน้า</span>
                  </div>
                  <div className="flex items-center justify-between pt-0.5">
                    <span className="text-slate-400 uppercase tracking-wider">สำหรับ Search Engine</span>
                    <a
                      href="/sitemap.xml"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-semibold text-emerald-300 hover:text-emerald-200 underline underline-offset-4"
                    >
                      <Code2 className="size-3.5" aria-hidden="true" />
                      <span>sitemap.xml</span>
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </MotionHero>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <MotionSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group, idx) => {
              const Icon = group.icon;
              return (
                <MotionItem
                  key={group.id}
                  index={idx}
                  className="bg-white border border-slate-200 rounded-sm flex flex-col overflow-hidden"
                >
                  <div className="p-5 border-b border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-[#C2410C]">
                        {group.subtitle}
                      </div>
                      <h2 className="text-lg font-bold font-heading text-[#0B132B] mt-0.5">
                        {group.title}
                      </h2>
                    </div>
                    <div className="p-2 rounded-sm bg-[#0B132B] text-white shrink-0">
                      <Icon className="size-4" aria-hidden="true" />
                    </div>
                  </div>

                  <ul className="p-4 divide-y divide-slate-100 flex-1">
                    {group.links.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="group flex items-start justify-between gap-2 py-2.5 px-2 -mx-2 rounded-sm hover:bg-slate-50 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-slate-800 group-hover:text-[#C2410C] transition-colors">
                              {item.label}
                            </div>
                            {item.desc && (
                              <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                {item.desc}
                              </div>
                            )}
                          </div>
                          <ChevronRight
                            className="size-4 text-slate-300 group-hover:text-[#C2410C] group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </MotionItem>
              );
            })}
          </div>
        </MotionSection>

        {/* Crawler & Developer Reference */}
        <MotionSection className="mt-10">
          <div className="bg-[#0B132B] text-white rounded-sm p-6 sm:p-8 border-t-4 border-[#C2410C] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-lg font-bold font-heading text-white">
                ดัชนีสำหรับระบบค้นหาอัตโนมัติ (XML Sitemap & Robots)
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                สำหรับผู้ดูแลระบบและเครื่องมือ Search Engine Crawler ที่ต้องการเข้าถึงรายการ URL แบบไดนามิกทั้งหมดในรูปแบบมาตรฐาน XML
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-[#C2410C] hover:bg-[#9A3412] text-xs font-semibold text-white transition-colors"
              >
                <Code2 className="size-4" aria-hidden="true" />
                <span>เปิดดู sitemap.xml</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                <span>เปิดดู robots.txt</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </MotionSection>
      </section>
    </main>
  );
}
