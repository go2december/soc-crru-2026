import type { Metadata } from 'next';
import Link from 'next/link';
import {
  FileCheck2,
  BookOpen,
  Ban,
  AlertTriangle,
  ExternalLink,
  Gavel,
  ArrowRight,
  FileText,
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { MotionHero, MotionSection, MotionItem } from '@/components/MotionReveal';

export const metadata: Metadata = {
  title: 'ข้อกำหนดการใช้งาน (Terms of Use) | คณะสังคมศาสตร์ มร.ชร.',
  description:
    'ข้อกำหนดและเงื่อนไขการใช้งานเว็บไซต์คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย ทรัพย์สินทางปัญญา การอ้างอิงทางวิชาการ และข้อจำกัดความรับผิด',
  alternates: {
    canonical: '/terms',
  },
};

const SECTIONS = [
  { id: 'scope', number: '01', title: 'การยอมรับข้อกำหนดและขอบเขต' },
  { id: 'ip', number: '02', title: 'ทรัพย์สินทางปัญญาและการอ้างอิง' },
  { id: 'prohibited', number: '03', title: 'ข้อห้ามในการใช้งานระบบ' },
  { id: 'disclaimer', number: '04', title: 'ความถูกต้องของข้อมูลและข้อสงวนสิทธิ์' },
  { id: 'external', number: '05', title: 'การเชื่อมโยงไปยังเว็บไซต์ภายนอก' },
  { id: 'governing-law', number: '06', title: 'กฎหมายที่ใช้บังคับและการแก้ไข' },
];

const PROHIBITED_ITEMS = [
  {
    title: 'การเก็บข้อมูลอัตโนมัติ (Scraping)',
    desc: 'ห้ามใช้บอท โปรแกรมอัตโนมัติ หรือสคริปต์ในการดูดข้อมูลฐานข้อมูลวิจัย บุคลากร หรือคลังเอกสารจำนวนมากโดยไม่ได้รับอนุญาตเป็นลายลักษณ์อักษร',
  },
  {
    title: 'การเจาะระบบหรือข้ามมาตรการป้องกัน',
    desc: 'ห้ามทดลองเจาะระบบ ข้ามกลไก Captcha/Anti-Bot หรือกระทำการใด ๆ ที่ส่งผลกระทบต่อเสถียรภาพของเซิร์ฟเวอร์',
  },
  {
    title: 'การส่งข้อมูลเท็จหรือสแปม',
    desc: 'ห้ามใช้แบบฟอร์มติดต่อ แบบฟอร์มเชิญวิทยากร หรือแบบฟอร์มบริการวิชาการเพื่อส่งสแปมหรือแอบอ้างบุคคลอื่น',
  },
  {
    title: 'การนำไปใช้ในทางมิชอบหรือเชิงพาณิชย์',
    desc: 'ห้ามนำตราสัญลักษณ์คณะฯ ภาพถ่ายบุคลากร หรือเนื้อหาวิชาการไปใช้แสวงหาผลประโยชน์เชิงพาณิชย์หรือทำให้เสื่อมเสียชื่อเสียง',
  },
];

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Masthead */}
      <section className="bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <MotionHero>
            <div className="mb-6">
              <Breadcrumb
                items={[{ label: 'ข้อกำหนดการใช้งาน' }]}
                className="text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_svg]:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-amber-300 mb-4">
                  <FileCheck2 className="size-3.5" aria-hidden="true" />
                  <span>Legal Terms · Academic Usage</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading text-white leading-tight">
                  ข้อกำหนดการใช้งานเว็บไซต์
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-body">
                  เงื่อนไขและแนวปฏิบัติในการเข้าถึงข้อมูล หลักสูตร ฐานข้อมูลงานวิจัย วารสารวิชาการ
                  คลังข้อมูลศูนย์เชียงรายศึกษา และบริการอิเล็กทรอนิกส์ของคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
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
                    <span className="text-slate-400 uppercase tracking-wider">ขอบเขตระบบ</span>
                    <span className="font-mono font-semibold text-white">soc.crru.ac.th</span>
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
                  <span>สารบัญข้อกำหนด</span>
                </h2>
                <nav aria-label="สารบัญข้อกำหนดการใช้งาน" className="space-y-1">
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
                  ตรวจสอบแนวทางการคุ้มครองข้อมูลส่วนบุคคลและโครงสร้างหน้าเว็บไซต์ทั้งหมด
                </p>
                <div className="space-y-2">
                  <Link
                    href="/privacy-policy"
                    className="flex items-center justify-between px-3 py-2 rounded-sm bg-white/5 hover:bg-white/10 text-xs font-medium transition-colors"
                  >
                    <span>นโยบายความเป็นส่วนตัว (PDPA)</span>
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
            {/* Section 01 */}
            <MotionSection>
              <article id="scope" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    01
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    การยอมรับข้อกำหนดและขอบเขตการใช้งาน
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  การเข้าชม สืบค้น ดาวน์โหลดเอกสาร หรือส่งข้อมูลผ่านเว็บไซต์คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย (รวมถึงระบบย่อยของศูนย์เชียงรายศึกษา ฐานข้อมูลงานวิจัย และบริการอิเล็กทรอนิกส์) ถือว่าผู้ใช้งานได้รับทราบและตกลงปฏิบัติตามข้อกำหนดการใช้งานฉบับนี้ และนโยบายความเป็นส่วนตัวของคณะฯ ทุกประการ
                </p>
              </article>
            </MotionSection>

            {/* Section 02 */}
            <MotionSection>
              <article id="ip" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    02
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    ทรัพย์สินทางปัญญาและการอ้างอิงทางวิชาการ
                  </h2>
                </div>
                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p>
                    เนื้อหา บทความ ผลงานวิจัย วารสารสังคมศาสตร์ เอกสารหลักสูตร ภาพถ่าย ตราสัญลักษณ์ และฐานข้อมูลมรดกวัฒนธรรมบนเว็บไซต์นี้ เป็นทรัพย์สินทางปัญญาของคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย หรือเจ้าของลิขสิทธิ์ที่อนุญาตให้คณะฯ เผยแพร่
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 flex items-start gap-3">
                    <BookOpen className="size-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs sm:text-sm text-slate-700 space-y-1">
                      <div className="font-bold text-[#0B132B]">แนวทางการนำไปใช้อ้างอิงเพื่อการศึกษาและวิจัย</div>
                      <p>
                        ผู้ใช้งานสามารถสืบค้น ดาวน์โหลด หรือคัดลอกข้อมูลเพื่อการศึกษา วิจัย หรืออ้างอิงทางวิชาการได้โดยไม่มีวัตถุประสงค์เชิงพาณิชย์ ทั้งนี้ต้องระบุแหล่งที่มาและชื่อผู้แต่งให้ครบถ้วน (เช่น <span className="font-mono text-xs">https://soc.crru.ac.th</span>)
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            </MotionSection>

            {/* Section 03 */}
            <MotionSection>
              <article id="prohibited" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    03
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    ข้อห้ามในการใช้งานเว็บไซต์
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {PROHIBITED_ITEMS.map((item, idx) => (
                    <MotionItem
                      key={item.title}
                      index={idx}
                      className="border border-slate-200 rounded-sm p-4 bg-slate-50/40"
                    >
                      <h3 className="text-sm font-bold text-[#0B132B] mb-1.5 flex items-center gap-2">
                        <Ban className="size-3.5 text-[#C2410C] shrink-0" aria-hidden="true" />
                        <span>{item.title}</span>
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </MotionItem>
                  ))}
                </div>
              </article>
            </MotionSection>

            {/* Section 04 */}
            <MotionSection>
              <article id="disclaimer" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    04
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    ความถูกต้องของข้อมูลและข้อสงวนสิทธิ์ (Disclaimer)
                  </h2>
                </div>
                <div className="bg-amber-50/70 border border-amber-200 border-l-4 border-l-[#C2410C] rounded-sm p-4 mb-4 flex items-start gap-3">
                  <AlertTriangle className="size-5 text-[#C2410C] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    ข้อมูลกำหนดการรับสมัครนักศึกษา รายละเอียดหลักสูตร ประกาศจัดซื้อจัดจ้าง และปฏิทินวิชาการบนเว็บไซต์ จัดทำขึ้นเพื่ออำนวยความสะดวกในการเผยแพร่ข้อมูล หากมีความคลาดเคลื่อนหรือไม่ตรงกัน ให้ยึดถือ <strong>ประกาศ คำสั่ง หรือเอกสารฉบับทางการของมหาวิทยาลัยราชภัฏเชียงราย</strong> เป็นสำคัญ
                  </p>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  คณะฯ มุ่งมั่นดูแลให้เว็บไซต์ทำงานได้อย่างต่อเนื่องและมีข้อมูลที่ถูกต้องเป็นปัจจุบัน อย่างไรก็ตาม คณะฯ ขอสงวนสิทธิ์ไม่รับผิดชอบต่อความเสียหายใด ๆ อันเกิดจากเหตุขัดข้องทางเทคนิค การหยุดให้บริการชั่วคราวเพื่อบำรุงรักษาระบบ หรือการใช้งานข้อมูลโดยไม่ตรวจสอบกับประกาศทางการ
                </p>
              </article>
            </MotionSection>

            {/* Section 05 */}
            <MotionSection>
              <article id="external" className="bg-white border border-slate-200 rounded-sm p-6 sm:p-8 scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#0B132B] text-white rounded-sm">
                    05
                  </span>
                  <h2 className="text-xl font-bold font-heading text-[#0B132B]">
                    การเชื่อมโยงไปยังเว็บไซต์ภายนอก
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                  เว็บไซต์อาจมีการเชื่อมโยงไปยังเว็บไซต์ภายนอกเพื่อความสะดวกของผู้ใช้งาน เช่น ระบบรับสมัครนักศึกษาส่วนกลาง, ระบบบัณฑิตวิทยาลัย, เว็บไซต์วารสาร TCI/ThaiJO หรือหน้าโซเชียลมีเดียของหน่วยงาน ซึ่งคณะฯ ไม่มีอำนาจควบคุมเนื้อหา ความปลอดภัย หรือความถูกต้องของเว็บไซต์ปลายทางดังกล่าว
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412] transition-colors"
                >
                  <span>แจ้งปัญหาลิงก์เสียหรือสอบถามข้อมูลเพิ่มเติม</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </Link>
              </article>
            </MotionSection>

            {/* Section 06 */}
            <MotionSection>
              <article id="governing-law" className="bg-[#0B132B] text-white rounded-sm p-6 sm:p-8 border-t-4 border-[#C2410C] scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#C2410C] text-white rounded-sm">
                    06
                  </span>
                  <h2 className="text-xl font-bold font-heading text-white flex items-center gap-2">
                    <Gavel className="size-5 text-amber-300" aria-hidden="true" />
                    <span>กฎหมายที่ใช้บังคับและการแก้ไขปรับปรุง</span>
                  </h2>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  ข้อกำหนดการใช้งานฉบับนี้อยู่ภายใต้บังคับและตีความตามกฎหมายแห่งราชอาณาจักรไทย รวมถึงพระราชบัญญัติว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ และพระราชบัญญัติลิขสิทธิ์
                  คณะสังคมศาสตร์ขอสงวนสิทธิ์ในการปรับปรุงหรือแก้ไขข้อกำหนดการใช้งานได้ทุกเมื่อโดยไม่ต้องแจ้งให้ทราบล่วงหน้า และให้มีผลบังคับใช้ทันทีเมื่อเผยแพร่บนเว็บไซต์นี้
                </p>
              </article>
            </MotionSection>
          </div>
        </div>
      </section>
    </main>
  );
}
