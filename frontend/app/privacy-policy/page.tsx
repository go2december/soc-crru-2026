import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck,
  FileText,
  Lock,
  Cookie,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ExternalLink,
  Scale,
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { MotionHero, MotionSection, MotionItem } from '@/components/MotionReveal';

export const metadata: Metadata = {
  title: 'นโยบายความเป็นส่วนตัว (Privacy Policy) | คณะสังคมศาสตร์ มร.ชร.',
  description:
    'นโยบายการคุ้มครองข้อมูลส่วนบุคคล (PDPA) ของเว็บไซต์คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย ครอบคลุมการเก็บ ใช้ เปิดเผย และสิทธิของเจ้าของข้อมูลส่วนบุคคล',
  alternates: {
    canonical: '/privacy-policy',
  },
};

const SECTIONS = [
  { id: 'controller', number: '01', title: 'ผู้ควบคุมข้อมูลส่วนบุคคลและขอบเขต' },
  { id: 'data-collected', number: '02', title: 'ข้อมูลส่วนบุคคลที่เก็บรวบรวม' },
  { id: 'purpose', number: '03', title: 'วัตถุประสงค์และฐานทางกฎหมาย' },
  { id: 'cookies', number: '04', title: 'การใช้คุกกี้และข้อมูลทางเทคนิค' },
  { id: 'disclosure', number: '05', title: 'การเปิดเผยข้อมูลและลิงก์ภายนอก' },
  { id: 'retention', number: '06', title: 'ระยะเวลาจัดเก็บและความมั่นคงปลอดภัย' },
  { id: 'rights', number: '07', title: 'สิทธิของเจ้าของข้อมูลตาม PDPA' },
  { id: 'contact', number: '08', title: 'ช่องทางติดต่อและยื่นคำร้อง' },
];

const PDPA_RIGHTS = [
  {
    title: 'สิทธิในการเข้าถึงและขอรับสำเนา',
    desc: 'ขอเข้าถึงหรือขอรับสำเนาข้อมูลส่วนบุคคลของท่านที่อยู่ในความรับผิดชอบของคณะฯ',
  },
  {
    title: 'สิทธิในการแก้ไขข้อมูลให้ถูกต้อง',
    desc: 'ขอให้ดำเนินการแก้ไขข้อมูลส่วนบุคคลให้ถูกต้อง เป็นปัจจุบัน และไม่ก่อให้เกิดความเข้าใจผิด',
  },
  {
    title: 'สิทธิในการลบหรือทำลายข้อมูล',
    desc: 'ขอให้ลบ ทำลาย หรือทำให้ข้อมูลเป็นข้อมูลที่ไม่สามารถระบุตัวบุคคลได้เมื่อหมดความจำเป็น',
  },
  {
    title: 'สิทธิในการระงับหรือคัดค้านการประมวลผล',
    desc: 'ขอระงับการใช้หรือคัดค้านการเก็บรวบรวม ใช้ หรือเปิดเผยข้อมูลตามเงื่อนไขที่กฎหมายกำหนด',
  },
  {
    title: 'สิทธิในการเพิกถอนความยินยอม',
    desc: 'ถอนความยินยอมที่เคยให้ไว้เมื่อใดก็ได้ โดยไม่กระทบต่อการประมวลผลที่ได้ดำเนินการไปก่อนหน้า',
  },
  {
    title: 'สิทธิในการร้องเรียน',
    desc: 'ร้องเรียนต่อคณะกรรมการผู้เชี่ยวชาญตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคลฯ หากพบการฝ่าฝืนกฎหมาย',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Masthead */}
      <section className="bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <MotionHero>
            <div className="mb-6">
              <Breadcrumb
                items={[{ label: 'นโยบายความเป็นส่วนตัว' }]}
                className="text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_svg]:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-amber-300 mb-4">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>PDPA Governance · Privacy Notice</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading text-white leading-tight">
                  นโยบายความเป็นส่วนตัว
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-body">
                  คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย ให้ความสำคัญกับการคุ้มครองข้อมูลส่วนบุคคลของผู้เข้าชมเว็บไซต์
                  ผู้สมัครเข้าศึกษา บุคลากร และผู้ขอรับบริการทางวิชาการตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="bg-white/5 border border-white/15 rounded-sm p-5 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400 uppercase tracking-wider">สถานะเอกสาร</span>
                    <span className="font-semibold text-emerald-300">มีผลบังคับใช้</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400 uppercase tracking-wider">ปรับปรุงล่าสุด</span>
                    <span className="font-semibold text-white">1 ธันวาคม 2569</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase tracking-wider">กฎหมายอ้างอิง</span>
                    <span className="font-semibold text-white">พ.ร.บ. คุ้มครองข้อมูลฯ 2562</span>
                  </div>
                </div>
              </div>
            </div>
          </MotionHero>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sticky TOC */}
          <aside className="lg:col-span-4">
            <MotionSection className="lg:sticky lg:top-24 space-y-6">
              <div className="bg-white border border-slate-200 rounded-sm p-6">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2">
                  <FileText className="size-4 text-[#C2410C]" aria-hidden="true" />
                  <span>สารบัญเนื้อหา</span>
                </h2>
                <nav aria-label="สารบัญนโยบายความเป็นส่วนตัว" className="space-y-1">
                  {SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="flex items-start gap-3 px-3 py-2 rounded-sm text-sm text-slate-600 hover:bg-slate-50 hover:text-[#0B132B] transition-colors group"
                    >
                      <span className="font-mono text-xs font-semibold text-[#C2410C] mt-0.5">
                        {sec.number}
                      </span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        {sec.title}
                      </span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="bg-[#0B132B] text-white rounded-sm p-6 border-t-4 border-[#C2410C]">
                <h3 className="text-sm font-bold font-heading mb-2">เอกสารที่เกี่ยวข้อง</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  ศึกษาเงื่อนไขการใช้เนื้อหา ลิขสิทธิ์ทางวิชาการ และแผนผังโครงสร้างเว็บไซต์เพิ่มเติม
                </p>
                <div className="space-y-2">
                  <Link
                    href="/terms"
                    className="flex items-center justify-between px-3 py-2 rounded-sm bg-white/5 hover:bg-white/10 text-xs font-medium transition-colors"
                  >
                    <span>ข้อกำหนดการใช้งาน (Terms of Use)</span>
                    <ArrowRight className="size-3.5 text-[#C2410C]" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/sitemap"
                    className="flex items-center justify-between px-3 py-2 rounded-sm bg-white/5 hover:bg-white/10 text-xs font-medium transition-colors"
                  >
                    <span>แผนผังเว็บไซต์ (Sitemap)</span>
                    <ArrowRight className="size-3.5 text-[#C2410C]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </MotionSection>
          </aside>

          {/* Article Body */}
          <div className="lg:col-span-8 space-y-8">
            {/* 30-Second Summary */}
            <MotionSection>
              <div className="bg-amber-50/70 border border-amber-200 border-l-4 border-l-[#C2410C] rounded-sm p-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#9A3412] mb-2">
                  สรุปสาระสำคัญสำหรับผู้ใช้งาน
                </h2>
                <ul className="text-sm text-slate-700 space-y-1.5 list-disc list-inside leading-relaxed">
                  <li>
                    เว็บไซต์นี้ <strong>ไม่ใช้คุกกี้เพื่อการโฆษณาหรือติดตามพฤติกรรมข้ามเว็บไซต์</strong> ในส่วนของหน้าเว็บสาธารณะ
                  </li>
                  <li>
                    ข้อมูลส่วนบุคคลจะถูกเก็บเฉพาะเมื่อท่านกรอกแบบฟอร์มติดต่อ ขอรับบริการวิชาการ หรือขอประวัติย่อ/เชิญวิทยากรด้วยตนเองเท่านั้น
                  </li>
                  <li>
                    ท่านสามารถติดต่อคณะสังคมศาสตร์เพื่อขอเข้าถึง แก้ไข หรือขอลบข้อมูลของท่านได้ตลอดเวลาตามกฎหมาย PDPA
                  </li>
                </ul>
              </div>
            </MotionSection>

            {/* Section 01 */}
            <MotionSection>
              <article id="controller" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    01
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    ผู้ควบคุมข้อมูลส่วนบุคคลและขอบเขตการบังคับใช้
                  </h2>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed font-body">
                  <p>
                    นโยบายความเป็นส่วนตัวฉบับนี้จัดทำขึ้นโดย <strong>คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย</strong>{' '}
                    (“คณะฯ”) ในฐานะผู้ควบคุมข้อมูลส่วนบุคคล เพื่อชี้แจงรายละเอียดเกี่ยวกับการเก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคลของผู้ใช้งานเว็บไซต์{' '}
                    <span className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded-sm">soc.crru.ac.th</span>{' '}
                    รวมถึงระบบย่อยภายใต้โดเมนเดียวกัน อาทิ ศูนย์เชียงรายศึกษา ระบบบริการอิเล็กทรอนิกส์ (e-Service) และฐานข้อมูลงานวิจัย
                  </p>
                  <p>
                    นโยบายนี้สอดคล้องกับพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA) และประกาศนโยบายการคุ้มครองข้อมูลส่วนบุคคลของมหาวิทยาลัยราชภัฏเชียงราย
                  </p>
                </div>
              </article>
            </MotionSection>

            {/* Section 02 */}
            <MotionSection>
              <article id="data-collected" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    02
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    ข้อมูลส่วนบุคคลที่เก็บรวบรวม
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="border border-slate-200 rounded-sm p-4 bg-slate-50/50">
                    <h3 className="text-sm font-bold text-[#0B132B] mb-2 flex items-center gap-2">
                      <UserCheck className="size-4 text-[#C2410C]" aria-hidden="true" />
                      <span>1. ข้อมูลที่ท่านกรอกให้โดยตรง</span>
                    </h3>
                    <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside leading-relaxed">
                      <li>ชื่อ-นามสกุล ตำแหน่ง และหน่วยงานต้นสังกัด</li>
                      <li>อีเมล และหมายเลขโทรศัพท์ติดต่อกลับ</li>
                      <li>รายละเอียดคำขอ เช่น แบบฟอร์มเชิญวิทยากร/ขอประวัติย่ออาจารย์ หรือแบบฟอร์มขอรับบริการทางวิชาการ</li>
                      <li>อีเมลสำหรับรับข่าวสารประชาสัมพันธ์ (หากท่านเลือกสมัครรับข้อมูล)</li>
                    </ul>
                  </div>
                  <div className="border border-slate-200 rounded-sm p-4 bg-slate-50/50">
                    <h3 className="text-sm font-bold text-[#0B132B] mb-2 flex items-center gap-2">
                      <Lock className="size-4 text-[#C2410C]" aria-hidden="true" />
                      <span>2. ข้อมูลทางเทคนิคและการเข้าใช้งาน</span>
                    </h3>
                    <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside leading-relaxed">
                      <li>ข้อมูลจราจรทางคอมพิวเตอร์ (Server Access Log) เช่น IP Address, ประเภทเบราว์เซอร์, วันและเวลาที่เข้าชม</li>
                      <li>ข้อมูลตรวจสอบความปลอดภัยเพื่อป้องกันสแปมและบอทอัตโนมัติ (Anti-Bot Verification)</li>
                      <li>ข้อมูลการยืนยันตัวตน (เฉพาะผู้ดูแลระบบและบุคลากรที่เข้าสู่ระบบจัดการหลังบ้าน)</li>
                    </ul>
                  </div>
                </div>
              </article>
            </MotionSection>

            {/* Section 03 */}
            <MotionSection>
              <article id="purpose" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    03
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    วัตถุประสงค์และฐานทางกฎหมายในการประมวลผล
                  </h2>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed font-body">
                  <p>คณะฯ เก็บรวบรวมและใช้ข้อมูลส่วนบุคคลของท่านเท่าที่จำเป็น ภายใต้ฐานทางกฎหมายดังต่อไปนี้:</p>
                  <ul className="space-y-2 text-sm text-slate-700">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C2410C] font-bold">•</span>
                      <span>
                        <strong>ฐานภารกิจเพื่อประโยชน์สาธารณะ (Public Task):</strong> เพื่อการให้บริการทางการศึกษา การเผยแพร่หลักสูตร งานวิจัย บริการวิชาการแก่สังคม และทำนุบำรุงศิลปวัฒนธรรม
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C2410C] font-bold">•</span>
                      <span>
                        <strong>ฐานการปฏิบัติตามคำขอหรือสัญญา (Contract):</strong> เพื่อดำเนินการตอบกลับคำขอเชิญวิทยากร คำขอรับบริการวิชาการ หรือการประสานงานตามที่ท่านร้องขอ
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C2410C] font-bold">•</span>
                      <span>
                        <strong>ฐานการปฏิบัติตามกฎหมาย (Legal Obligation):</strong> เพื่อจัดเก็บข้อมูลจราจรทางคอมพิวเตอร์ตาม พ.ร.บ. ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ พ.ศ. 2550 และที่แก้ไขเพิ่มเติม
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C2410C] font-bold">•</span>
                      <span>
                        <strong>ฐานความยินยอม (Consent):</strong> สำหรับกรณีที่ท่านสมัครใจส่งข้อมูลเพื่อขอรับข่าวสารหรือกิจกรรมประชาสัมพันธ์ของคณะฯ
                      </span>
                    </li>
                  </ul>
                </div>
              </article>
            </MotionSection>

            {/* Section 04 */}
            <MotionSection>
              <article id="cookies" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    04
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    การใช้คุกกี้ (Cookies) และพื้นที่จัดเก็บข้อมูลบนเบราว์เซอร์
                  </h2>
                </div>
                <div className="flex items-start gap-3 p-4 bg-slate-50 border border-slate-200 rounded-sm mb-4">
                  <Cookie className="size-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-slate-700 leading-relaxed">
                    ในสถานะปัจจุบัน เว็บไซต์ฝั่งสาธารณะของคณะฯ <strong>ไม่ได้ติดตั้งคุกกี้เพื่อการวิเคราะห์พฤติกรรมผู้ใช้งานหรือการโฆษณา (Advertising/Tracking Cookies)</strong> แต่อย่างใด
                  </p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  ระบบมีการใช้คุกกี้ที่จำเป็นอย่างยิ่งต่อการทำงานและความปลอดภัยของระบบ (Strictly Necessary Cookies เช่น <span className="font-mono text-xs">HttpOnly Session Cookie</span>) เฉพาะสำหรับผู้ดูแลระบบและเจ้าหน้าที่ที่เข้าสู่ระบบจัดการเนื้อหา (Admin Portal) เท่านั้น
                </p>
              </article>
            </MotionSection>

            {/* Section 05 */}
            <MotionSection>
              <article id="disclosure" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    05
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    การเปิดเผยข้อมูลและการเชื่อมโยงไปยังเว็บไซต์ภายนอก
                  </h2>
                </div>
                <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p>
                    คณะฯ จะไม่นำข้อมูลส่วนบุคคลของท่านไปจำหน่าย แลกเปลี่ยน หรือเปิดเผยแก่บุคคลภายนอกโดยไม่ได้รับความยินยอม เว้นแต่เป็นกรณีที่กฎหมายกำหนด หรือเป็นการประสานงานภายในมหาวิทยาลัยราชภัฏเชียงรายตามคำขอของท่าน
                  </p>
                  <p>
                    เว็บไซต์นี้มีลิงก์เชื่อมต่อไปยังระบบงานภายนอกของมหาวิทยาลัยและแพลตฟอร์มอื่น เช่น ระบบรับสมัครนักศึกษามหาวิทยาลัย (<span className="font-mono text-xs">admission.crru.ac.th</span>), บัณฑิตวิทยาลัย (<span className="font-mono text-xs">orasis.crru.ac.th</span>) และเครือข่ายสังคมออนไลน์ (Facebook, YouTube) ซึ่งเว็บไซต์เหล่านั้นมีนโยบายความเป็นส่วนตัวแยกต่างหาก คณะฯ ขอแนะนำให้ท่านศึกษานโยบายของระบบปลายทางก่อนให้ข้อมูล
                  </p>
                </div>
              </article>
            </MotionSection>

            {/* Section 06 */}
            <MotionSection>
              <article id="retention" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    06
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    ระยะเวลาการจัดเก็บและการรักษาความมั่นคงปลอดภัย
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  คณะฯ จัดเก็บข้อมูลส่วนบุคคลของท่านตามระยะเวลาที่จำเป็นต่อการดำเนินภารกิจหรือตามที่กฎหมายกำหนด (เช่น ข้อมูลจราจรทางคอมพิวเตอร์จัดเก็บไม่น้อยกว่า 90 วันตาม พ.ร.บ. คอมพิวเตอร์ฯ) พร้อมทั้งใช้มาตรการรักษาความมั่นคงปลอดภัยทางเทคนิคและการบริหารจัดการที่เหมาะสม เช่น การเข้ารหัสการเชื่อมต่อ (HTTPS/TLS), การจำกัดสิทธิ์การเข้าถึงฐานข้อมูล และการตรวจสอบป้องกันการเข้าถึงโดยมิชอบ
                </p>
              </article>
            </MotionSection>

            {/* Section 07 */}
            <MotionSection>
              <article id="rights" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    07
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    สิทธิของเจ้าของข้อมูลส่วนบุคคล (PDPA Rights)
                  </h2>
                </div>
                <p className="text-sm text-slate-600 mb-5">
                  ภายใต้พระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 ท่านมีสิทธิดังต่อไปนี้:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PDPA_RIGHTS.map((right, index) => (
                    <MotionItem
                      key={right.title}
                      index={index}
                      className="border border-slate-200 rounded-sm p-4 bg-slate-50/40"
                    >
                      <h3 className="text-sm font-bold text-[#0B132B] mb-1 flex items-center gap-2">
                        <Scale className="size-3.5 text-[#C2410C] shrink-0" aria-hidden="true" />
                        <span>{right.title}</span>
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{right.desc}</p>
                    </MotionItem>
                  ))}
                </div>
              </article>
            </MotionSection>

            {/* Section 08 */}
            <MotionSection>
              <article id="contact" className="bg-[#0B132B] text-white rounded-sm p-6 sm:p-8 border-t-4 border-[#C2410C] scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#C2410C] text-white rounded-sm">
                    08
                  </span>
                  <h2 className="text-xl font-bold font-heading text-white">
                    ช่องทางติดต่อผู้ควบคุมข้อมูลส่วนบุคคล
                  </h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  หากท่านประสงค์จะใช้สิทธิตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคลฯ หรือมีข้อสงสัยเกี่ยวกับนโยบายฉบับนี้
                  สามารถติดต่อสำนักงานคณบดี คณะสังคมศาสตร์ เพื่อประสานงานกับเจ้าหน้าที่คุ้มครองข้อมูลส่วนบุคคล (DPO) ของมหาวิทยาลัยได้ตามช่องทางด้านล่าง:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-sm p-4">
                    <MapPin className="size-4 text-[#C2410C] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">ที่อยู่ติดต่อ</div>
                      <div className="text-slate-200 text-xs leading-relaxed">
                        คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย<br />
                        80 หมู่ 9 ถนนพหลโยธิน ต.บ้านดู่ อ.เมือง จ.เชียงราย 57100
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2.5 bg-white/5 border border-white/10 rounded-sm p-4 text-xs">
                    <div className="flex items-center gap-2.5">
                      <Mail className="size-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                      <a href="mailto:social@crru.ac.th" className="text-slate-200 hover:text-white underline underline-offset-4">
                        social@crru.ac.th
                      </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="size-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                      <span className="text-slate-200">053-776-000 ต่อ 1211 / 053-702-870</span>
                    </div>
                    <div className="pt-1">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold"
                      >
                        <span>ไปที่หน้าติดต่อคณะฯ</span>
                        <ExternalLink className="size-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </MotionSection>
          </div>
        </div>
      </section>
    </main>
  );
}
