import { GraduationCap, BookOpen, Calendar, ArrowDown, ExternalLink } from 'lucide-react';
import { MotionHero } from '@/components/MotionReveal';

interface AdmissionsHeroProps {
    bachelorLink: string;
    graduateLink: string;
    openRoundCount: number;
}

export default function AdmissionsHero({
    bachelorLink,
    graduateLink,
    openRoundCount,
}: AdmissionsHeroProps) {
    return (
        <section className="bg-[#0B132B] text-white py-12 sm:py-16 lg:py-20 border-b-4 border-primary">
            <div className="container mx-auto px-4 max-w-7xl">
                <MotionHero>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
                    <div className="lg:col-span-8 space-y-5">
                        {/* Institutional Tag & Status */}
                        <div className="flex items-center gap-2.5 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-primary text-white text-xs font-mono font-bold tracking-wider uppercase">
                                รับสมัครตรง 2569
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-white/10 text-amber-300 border border-white/20 text-xs font-semibold">
                                ไม่ต้องสอบ • ไม่ต้องยื่น TCAS
                            </span>
                            {openRoundCount > 0 && (
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-emerald-950/60 text-emerald-300 border border-emerald-400/40 text-xs font-semibold">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                                    เปิดรับสมัคร {openRoundCount} รอบขณะนี้
                                </span>
                            )}
                        </div>

                        {/* Headline */}
                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] font-heading text-white">
                            เปิดรับสมัครนักศึกษาใหม่ <br />
                            <span className="text-amber-300">
                                ระดับปริญญาตรี และ บัณฑิตศึกษา
                            </span>
                        </h1>

                        {/* Narrative Description */}
                        <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
                            เปิดรับสมัครตรงโดยมหาวิทยาลัยราชภัฏเชียงราย{' '}
                            <strong className="text-white font-semibold">
                                ไม่ต้องสอบข้อเขียน ไม่ต้องยื่น TCAS และไม่มีสอบสัมภาษณ์
                            </strong>{' '}
                            ใช้เพียงหลักฐานผลการเรียน (GPAX) สมัครผ่านเกณฑ์แล้วรายงานตัวเข้าศึกษาได้ทันที พร้อมสิทธิ์ยื่นกู้ยืมกองทุน กยศ.
                        </p>

                        {/* Action CTAs */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            <a
                                href={bachelorLink || 'https://admission.crru.ac.th/'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary hover:bg-primary/90 text-white font-bold text-xs sm:text-sm tracking-wide transition-colors"
                            >
                                <GraduationCap className="w-4 h-4 text-amber-200" />
                                <span>สมัครเรียนระดับปริญญาตรี</span>
                                <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                            </a>

                            <a
                                href={graduateLink || 'https://orasis.crru.ac.th/gds_crru/index.php/main/home'}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold text-xs sm:text-sm transition-colors"
                            >
                                <BookOpen className="w-4 h-4 text-slate-300" />
                                <span>สมัครระดับบัณฑิตศึกษา</span>
                            </a>

                            <a
                                href="#schedules-table"
                                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-sm text-slate-300 hover:text-white border border-transparent hover:border-white/20 text-xs sm:text-sm font-medium transition-colors"
                            >
                                <Calendar className="w-4 h-4" />
                                <span>ดูปฏิทินรอบรับสมัคร</span>
                                <ArrowDown className="w-3.5 h-3.5" />
                            </a>
                        </div>
                    </div>

                    {/* Institutional Key Highlights Ledger */}
                    <div className="lg:col-span-4">
                        <div className="border border-white/15 bg-white/[0.03] rounded-sm divide-y divide-white/15">
                            <div className="p-4 flex items-center justify-between gap-4">
                                <div>
                                    <span className="block text-xl font-bold text-white font-heading">7 สาขาวิชา</span>
                                    <span className="text-slate-400 text-xs">ครอบคลุมทุกมิติสังคมศาสตร์</span>
                                </div>
                                <span className="text-[11px] font-mono text-amber-300 uppercase">Programs</span>
                            </div>
                            <div className="p-4 flex items-center justify-between gap-4">
                                <div>
                                    <span className="block text-xl font-bold text-amber-300 font-heading">กองทุน กยศ.</span>
                                    <span className="text-slate-400 text-xs">มีสิทธิ์ยื่นกู้ยืมตามเกณฑ์</span>
                                </div>
                                <span className="text-[11px] font-mono text-slate-400 uppercase">Financial Aid</span>
                            </div>
                            <div className="p-4 flex items-center justify-between gap-4">
                                <div>
                                    <span className="block text-xl font-bold text-emerald-400 font-heading">Credit Bank</span>
                                    <span className="text-slate-400 text-xs">สะสมหน่วยกิตล่วงหน้าได้</span>
                                </div>
                                <span className="text-[11px] font-mono text-slate-400 uppercase">Lifelong</span>
                            </div>
                        </div>
                    </div>
                </div>
                </MotionHero>
            </div>
        </section>
    );
}
