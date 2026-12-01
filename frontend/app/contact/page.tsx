import type { Metadata } from 'next';
import {
  Mail,
  Phone,
  Clock,
  ExternalLink,
  Globe,
  Building,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { MotionHero, MotionSection, MotionItem } from '@/components/MotionReveal';

export const metadata: Metadata = {
  title: 'ติดต่อเรา | คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
  description:
    'ช่องทางติดต่อสำนักงานคณบดี คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย ที่อยู่ โทรศัพท์ อีเมล เวลาทำการ และแผนที่นำทาง',
  alternates: {
    canonical: '/contact',
  },
};

const CONTACT_CHANNELS = [
  {
    label: 'Telephone (เบอร์หลัก)',
    value: '053-776-000 ต่อ 1211',
    href: 'tel:053776000,1211',
    external: false,
    iconType: 'phone' as const,
  },
  {
    label: 'Telephone (เบอร์ตรง)',
    value: '053-702-870',
    href: 'tel:053702870',
    external: false,
    iconType: 'phone' as const,
  },
  {
    label: 'Email',
    value: 'social@crru.ac.th',
    href: 'mailto:social@crru.ac.th',
    external: false,
    iconType: 'mail' as const,
  },
  {
    label: 'Facebook',
    value: 'Social Science CRRU',
    href: 'https://www.facebook.com/social.crru',
    external: true,
    iconType: 'facebook' as const,
  },
  {
    label: 'Official Website',
    value: 'soc.crru.ac.th',
    href: 'https://soc.crru.ac.th',
    external: true,
    iconType: 'globe' as const,
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-20">
      {/* Masthead */}
      <section className="bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <MotionHero>
            <div className="mb-6">
              <Breadcrumb
                items={[{ label: 'ติดต่อเรา' }]}
                className="text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_svg]:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-amber-300 mb-4">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  <span>Contact Directory · Dean&apos;s Office</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading text-white leading-tight">
                  ติดต่อคณะสังคมศาสตร์
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-body">
                  สำนักงานคณบดี คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย ยินดีให้บริการข้อมูล
                  ติดต่อประสานงานด้านการศึกษา วิจัย บริการวิชาการ และเข้าเยี่ยมชมหน่วยงาน
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="bg-white/5 border border-white/15 rounded-sm p-5 space-y-3 text-xs">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400 uppercase tracking-wider">ที่ตั้งอาคาร</span>
                    <span className="font-semibold text-white">อาคาร 4 ชั้น 1</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <span className="text-slate-400 uppercase tracking-wider">เวลาทำการ</span>
                    <span className="font-semibold text-amber-300">จ.–ศ. 08.30 – 16.30 น.</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 uppercase tracking-wider">โทรศัพท์</span>
                    <a
                      href="tel:053776000,1211"
                      className="font-mono font-semibold text-white hover:text-amber-300 transition-colors"
                    >
                      053-776-000 ต่อ 1211
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </MotionHero>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            {/* Address Card */}
            <MotionSection>
              <div className="bg-white rounded-sm border border-slate-200 p-6 sm:p-8">
                <div className="flex items-center gap-3.5 mb-5 pb-4 border-b border-slate-200">
                  <div className="w-10 h-10 rounded-sm bg-[#0B132B] text-white flex items-center justify-center shrink-0">
                    <Building className="size-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold font-heading text-[#0B132B]">ที่ตั้งสำนักงาน</h2>
                    <span className="text-xs text-slate-500 font-medium">Dean&apos;s Office Address</span>
                  </div>
                </div>

                <div className="space-y-2.5 text-slate-700 leading-relaxed font-body">
                  <p className="text-base font-bold text-[#0B132B]">
                    คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
                  </p>
                  <p className="text-sm font-medium text-slate-700">
                    อาคารเรียนรวมคณะสังคมศาสตร์ (อาคาร 4) ชั้น 1
                  </p>
                  <p className="text-sm text-slate-600">
                    80 หมู่ 9 ถนนพหลโยธิน ตำบลบ้านดู่ <br />
                    อำเภอเมือง จังหวัดเชียงราย 57100
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href="https://maps.app.goo.gl/dP5ZgoSctvLc8KdG6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-sm bg-[#0B132B] hover:bg-[#C2410C] text-white font-semibold text-sm transition-colors"
                  >
                    <span>เปิดเส้นทางใน Google Maps</span>
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </MotionSection>

            {/* Quick Contacts List */}
            <MotionSection delay={0.05}>
              <div className="bg-white rounded-sm border border-slate-200 p-6 sm:p-8">
                <h2 className="text-base font-bold font-heading text-[#0B132B] mb-5 pb-3 border-b border-slate-200 uppercase tracking-wider">
                  ช่องทางติดต่อประสานงาน
                </h2>

                <div className="space-y-2.5">
                  {CONTACT_CHANNELS.map((item, idx) => (
                    <MotionItem key={item.value} index={idx} hoverY={-1}>
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="flex items-center justify-between p-3.5 rounded-sm bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 hover:border-[#C2410C]/40 transition-colors group"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className="w-9 h-9 rounded-sm bg-[#0B132B]/5 text-[#0B132B] group-hover:bg-[#C2410C] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                            {item.iconType === 'phone' && <Phone className="size-4" aria-hidden="true" />}
                            {item.iconType === 'mail' && <Mail className="size-4" aria-hidden="true" />}
                            {item.iconType === 'globe' && <Globe className="size-4" aria-hidden="true" />}
                            {item.iconType === 'facebook' && (
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                              </svg>
                            )}
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                              {item.label}
                            </span>
                            <span className="text-sm font-bold text-[#0B132B] group-hover:text-[#C2410C] transition-colors truncate block">
                              {item.value}
                            </span>
                          </div>
                        </div>
                        <ArrowRight
                          className="size-4 text-slate-300 group-hover:text-[#C2410C] group-hover:translate-x-0.5 transition-all shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    </MotionItem>
                  ))}
                </div>
              </div>
            </MotionSection>

            {/* Office Hours */}
            <MotionSection delay={0.1}>
              <div className="bg-[#0B132B] text-white rounded-sm p-6 border-t-4 border-[#C2410C] flex items-center gap-4">
                <div className="w-10 h-10 rounded-sm bg-white/10 text-amber-300 flex items-center justify-center shrink-0">
                  <Clock className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    เวลาทำการ (Office Hours)
                  </h2>
                  <p className="text-base font-bold mt-0.5 font-heading">
                    วันจันทร์ – วันศุกร์: 08.30 น. – 16.30 น.
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    ปิดทำการในวันหยุดราชการและวันหยุดนักขัตฤกษ์
                  </p>
                </div>
              </div>
            </MotionSection>
          </div>

          {/* Right Column: Map Integration */}
          <div className="lg:col-span-7 flex flex-col">
            <MotionSection delay={0.08} className="flex-grow flex flex-col">
              <div className="bg-white rounded-sm border border-slate-200 p-5 sm:p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-sm bg-[#C2410C] inline-block" />
                      <span className="text-xs font-bold text-[#0B132B] uppercase tracking-wider">
                        Faculty Map / แผนที่นำทาง
                      </span>
                    </div>
                    <span className="text-xs font-medium text-slate-500">สำนักงานคณบดี ชั้น 1</span>
                  </div>

                  {/* Map iframe container */}
                  <div className="w-full h-[400px] md:h-[500px] lg:h-[540px] relative overflow-hidden rounded-sm border border-slate-200 bg-slate-100">
                    <iframe
                      title="แผนที่คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1872.0!2d99.8490139!3d19.9807707!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30d701d4c7e675d5%3A0x7de07db9ed543a61!2z4LiE4LiT4Liw4Liq4Lix4LiH4LiE4Lih4Lio4Liy4Liq4LiV4Lij4LmMIOC4oeC4q-C4suC4p-C4tOC4l-C4ouC4suC4peC4seC4ouC4o-C4suC4iuC4oOC4seC4j-C5gOC4iuC4teC4ouC4h-C4o-C4suC4og!5e0!3m2!1sth!2sth!4v1700000000000!5m2!1sth!2sth"
                      className="absolute inset-0 w-full h-full border-none"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                </div>

                {/* Coordinates footer */}
                <div className="mt-4 p-4 rounded-sm bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 text-slate-600 font-medium">
                    <MapPin className="size-4 text-[#C2410C] shrink-0" aria-hidden="true" />
                    <span>พิกัดอาคารเรียนรวมคณะสังคมศาสตร์ (อาคาร 4) มหาวิทยาลัยราชภัฏเชียงราย</span>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/dP5ZgoSctvLc8KdG6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#C2410C] hover:text-[#0B132B] transition-colors inline-flex items-center gap-1 shrink-0"
                  >
                    <span>เส้นทางใน Google Maps</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </MotionSection>
          </div>
        </div>
      </section>
    </main>
  );
}
