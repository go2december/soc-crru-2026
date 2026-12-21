'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  GraduationCap,
  Briefcase,
  Award,
  Crown,
  UserCircle2,
  Lightbulb,
  Globe,
  Fingerprint,
  BookOpen,
  ExternalLink,
  Check,
  FileText,
  Lock,
  Handshake,
  ChevronRight,
  Copy,
  FlaskConical,
} from 'lucide-react';
import RequestResumeModal from './RequestResumeModal';
import {
  getFullName,
  getFullNameEn,
  getGoogleScholarLink,
  getOrcidLink,
  getScopusLink,
  Staff,
  LinkedResearchProject,
} from '@/lib/staff';
import { getAssetUrl } from '@/lib/api-config';
import {
  AWARD_CATEGORY_LABELS,
  AWARD_LEVEL_LABELS,
  AwardItem,
} from '@/lib/awards';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

const getRoleBadge = (role: LinkedResearchProject['role']) => {
  switch (role) {
    case 'HEAD':
      return {
        text: 'หัวหน้าโครงการ (PI)',
        cls: 'bg-primary/10 text-primary border-primary/30',
      };
    case 'CO_RESEARCHER':
      return {
        text: 'ผู้ร่วมวิจัย (Co-PI)',
        cls: 'bg-muted text-foreground border-border',
      };
    case 'ADVISOR':
      return {
        text: 'ที่ปรึกษาโครงการ',
        cls: 'bg-amber-50 text-amber-900 border-amber-200',
      };
    default:
      return {
        text: 'คณะผู้วิจัย',
        cls: 'bg-muted text-muted-foreground border-border',
      };
  }
};

export default function StaffProfilePage() {
  const params = useParams();
  const id = params.id as string;

  const [staff, setStaff] = useState<Staff | null>(null);
  const [staffAwards, setStaffAwards] = useState<AwardItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showAllPublications, setShowAllPublications] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);

  // Print Protection: intercept Ctrl+P / Cmd+P
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setIsRequestModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  useEffect(() => {
    if (!id) return;
    const fetchStaffProfile = async () => {
      try {
        setLoading(true);
        const [res, awardsRes] = await Promise.all([
          fetch(`${API_URL}/api/staff/${id}`),
          fetch(`${API_URL}/api/awards/staff/${id}`),
        ]);
        if (!res.ok) {
          if (res.status === 404) throw new Error('ไม่พบข้อมูลบุคลากร');
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data: Staff = await res.json();
        setStaff(data);
        if (awardsRes.ok) {
          const awardsData = await awardsRes.json();
          setStaffAwards(Array.isArray(awardsData) ? awardsData : []);
        }
      } catch (err: any) {
        console.error('Error fetching staff profile:', err);
        setError(err.message || 'ไม่สามารถโหลดข้อมูลได้');
      } finally {
        setLoading(false);
      }
    };

    fetchStaffProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex justify-center items-center py-24">
        <div className="flex flex-col items-center gap-3">
          <div className="size-8 rounded-sm border-2 border-primary border-t-transparent animate-spin" />
          <p className="text-xs text-muted-foreground font-semibold tracking-wide">
            กำลังโหลดข้อมูลประวัติและผลงาน...
          </p>
        </div>
      </div>
    );
  }

  if (error || !staff) {
    return (
      <div className="min-h-screen bg-background py-24 px-4">
        <div className="max-w-md mx-auto text-center bg-card p-8 rounded-sm border border-border">
          <UserCircle2 className="size-10 text-muted-foreground mx-auto mb-3" strokeWidth={1.25} />
          <h2 className="text-lg font-bold text-foreground mb-1">
            {error || 'ไม่พบข้อมูลบุคลากร'}
          </h2>
          <p className="text-muted-foreground text-xs mb-6 leading-relaxed">
            อาจมีการเปลี่ยนแปลงหรือปรับปรุงข้อมูลในระบบ กรุณาลองใหม่อีกครั้ง
          </p>
          <Link
            href="/about/staff"
            className="px-5 py-2.5 bg-[#0B132B] hover:bg-primary text-white text-xs font-semibold rounded-sm transition-colors inline-block"
          >
            กลับหน้าทำเนียบบุคลากร
          </Link>
        </div>
      </div>
    );
  }

  const hasScholar = Boolean(staff.googleScholarUrl);
  const hasOrcid = Boolean(staff.orcidId);
  const hasScopus = Boolean(staff.scopusAuthorId);
  const hasAnyResearcherId = hasScholar || hasOrcid || hasScopus;

  return (
    <main className="min-h-screen bg-background pb-24 font-sans text-foreground">
      {/* CSS Print Protection Style */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #print-restricted-notice,
          #print-restricted-notice * {
            visibility: visible !important;
          }
          #print-restricted-notice {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            height: 100% !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            background: white !important;
            padding: 40px !important;
            text-align: center !important;
            z-index: 99999 !important;
          }
        }
      `}</style>

      {/* Print Restriction Notice (Visible only during print) */}
      <div id="print-restricted-notice" className="hidden">
        <div className="max-w-md border-2 border-slate-400 p-8 rounded-sm text-center bg-slate-50">
          <Lock className="size-6 text-amber-700 mx-auto mb-3" />
          <h2 className="text-base font-bold text-slate-900 mb-2">
            เอกสารประวัติบุคลากรได้รับการคุ้มครอง
          </h2>
          <p className="text-xs text-slate-600 mb-4 leading-relaxed">
            ตามระเบียบของคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย และพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA)
            การนำประวัติหรือข้อมูลวิทยากรไปใช้ประกอบราชการหรืองานสัมมนา กรุณายื่นคำขอเอกสารประวัติทางการผ่านระบบเว็บไซต์
          </p>
          <p className="text-xs font-semibold text-slate-800 border-t border-slate-300 pt-3">
            สำนักงานคณบดี คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
          </p>
        </div>
      </div>

      {/* ================= 1. EDITORIAL MASTHEAD HERO (#0B132B) ================= */}
      <section className="bg-[#0B132B] text-white pt-10 pb-16 sm:pb-20 px-4 border-b-4 border-primary">
        <div className="max-w-6xl mx-auto">
          {/* Top Bar: Breadcrumb + Action Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav aria-label="Breadcrumb">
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
                <li>
                  <Link href="/about/staff" className="hover:text-white transition-colors">
                    บุคลากร
                  </Link>
                </li>
                <li>
                  <ChevronRight className="size-3 text-slate-600" />
                </li>
                <li
                  className="text-amber-400 font-semibold truncate max-w-[200px] sm:max-w-xs"
                  aria-current="page"
                >
                  {getFullName(staff)}
                </li>
              </ol>
            </nav>

            <div className="flex items-center gap-2.5">
              <Link
                href="/about/staff"
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-sm border border-white/15 transition-colors font-medium"
              >
                <ArrowLeft className="size-3.5" />
                <span>กลับหน้าบุคลากร</span>
              </Link>

              <button
                onClick={() => setIsRequestModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs text-white bg-primary hover:bg-primary/90 px-3.5 py-1.5 rounded-sm transition-colors font-semibold"
                title="ขอเอกสารประวัติหรือประวัติวิทยากรทางการ"
              >
                <FileText className="size-3.5" />
                <span>ขอประวัติวิทยากร (Resume)</span>
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl"
          >
            <div className="border-l-2 border-primary pl-3 text-[11px] font-bold tracking-widest uppercase text-amber-400 mb-3">
              {staff.staffType === 'ACADEMIC'
                ? 'Faculty & Researcher • อาจารย์และนักวิจัย'
                : 'Administrative Staff • บุคลากรสายสนับสนุน'}
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {getFullName(staff)}
            </h1>

            {getFullNameEn(staff) && (
              <p className="text-slate-300 text-sm sm:text-base font-normal mt-1.5">
                {getFullNameEn(staff)}
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ================= 2. ACADEMIC CV MONOGRAPH CONTAINER ================= */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, delay: 0.08 }}
        className="max-w-6xl mx-auto px-4 -mt-8 relative z-20"
      >
        <div className="bg-card rounded-sm border border-border overflow-hidden">
          <div className="flex flex-col md:flex-row">
            {/* ---------------- Left Sidebar ---------------- */}
            <aside className="w-full md:w-1/3 lg:w-1/4 bg-muted/30 p-6 sm:p-7 flex flex-col items-center border-b md:border-b-0 md:border-r border-border">
              {/* Photo Frame */}
              <div className="aspect-[3/4] w-full max-w-[220px] bg-muted relative overflow-hidden rounded-sm border border-border mb-5">
                {staff.imageUrl ? (
                  <Image
                    src={getAssetUrl(staff.imageUrl)}
                    alt={getFullName(staff)}
                    fill
                    sizes="(max-width: 768px) 100vw, 240px"
                    className="object-cover object-top"
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-muted">
                    <UserCircle2 className="size-20 text-slate-300" strokeWidth={1} />
                    <span className="text-[11px] text-muted-foreground mt-2 font-medium">
                      ไม่มีรูปภาพ
                    </span>
                  </div>
                )}
              </div>

              {/* Department & Affiliation */}
              <div className="w-full mb-6 text-center space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider border border-border bg-card text-muted-foreground">
                  {staff.staffType === 'ACADEMIC'
                    ? 'สายวิชาการ (Academic)'
                    : 'สายสนับสนุน (Support)'}
                </span>

                <div>
                  {staff.department ? (
                    <Link
                      href={`/about/staff?dept=${encodeURIComponent(staff.department)}`}
                      className="text-xs font-bold text-foreground hover:text-primary transition-colors leading-snug inline-block"
                      title={`ดูบุคลากรทั้งหมดใน ${staff.department}`}
                    >
                      {staff.department}
                    </Link>
                  ) : (
                    <p className="text-xs font-bold text-foreground leading-snug">
                      คณะสังคมศาสตร์
                    </p>
                  )}
                </div>

                {staff.departmentEn && (
                  <p className="text-[11px] text-muted-foreground font-medium leading-tight">
                    {staff.departmentEn}
                  </p>
                )}
              </div>

              {/* Contact Information */}
              <div className="w-full space-y-3 pt-5 border-t border-border">
                <h4 className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                  ข้อมูลการติดต่อ (Contact)
                </h4>

                {staff.contactEmail ? (
                  <div className="space-y-2">
                    <a
                      href={`mailto:${staff.contactEmail}`}
                      className="flex items-center gap-2 p-2.5 bg-card border border-border rounded-sm text-foreground hover:text-primary hover:border-primary transition-colors text-xs font-medium break-all group"
                    >
                      <Mail className="size-3.5 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="flex-grow">{staff.contactEmail}</span>
                    </a>

                    <button
                      onClick={() => handleCopyEmail(staff.contactEmail!)}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2 bg-card hover:bg-muted text-muted-foreground hover:text-foreground border border-border rounded-sm text-[11px] font-medium transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="size-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-semibold">
                            คัดลอกอีเมลแล้ว
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5 text-muted-foreground" />
                          <span>คัดลอกอีเมล</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-muted-foreground italic bg-card border border-dashed border-border p-2.5 rounded-sm text-center">
                    ไม่มีข้อมูลอีเมลติดต่อ
                  </p>
                )}

                <div className="pt-2">
                  <button
                    onClick={() => setIsRequestModalOpen(true)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 bg-[#0B132B] hover:bg-primary text-white rounded-sm text-xs font-semibold transition-colors"
                  >
                    <FileText className="size-3.5 text-amber-400" />
                    <span>ขอเอกสารประวัติ / วิทยากร</span>
                  </button>
                </div>

                {/* PDPA Privacy Protection */}
                <div className="p-3 bg-card border border-border border-l-2 border-l-primary rounded-sm text-[11px] text-muted-foreground flex items-start gap-2 leading-relaxed">
                  <Lock className="size-3.5 text-primary shrink-0 mt-0.5" />
                  <span>
                    ข้อมูลได้รับการคุ้มครองตาม พ.ร.บ. PDPA การขอเอกสารประวัติราชการหรือเทียบเชิญวิทยากร กรุณายื่นคำขอผ่านระบบ
                  </span>
                </div>

                {/* Official Affiliation */}
                <div className="text-[11px] text-muted-foreground leading-relaxed bg-card p-2.5 rounded-sm border border-border">
                  <span className="font-semibold text-foreground block mb-0.5">
                    หน่วยงานต้นสังกัด:
                  </span>
                  คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
                </div>
              </div>
            </aside>

            {/* ---------------- Right Content Area ---------------- */}
            <div className="w-full md:w-2/3 lg:w-3/4 p-6 sm:p-8 lg:p-10 space-y-8">
              {/* Header Titles */}
              <div className="border-b border-border pb-6">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-snug">
                  {getFullName(staff)}
                </h2>

                {getFullNameEn(staff) && (
                  <p className="text-base sm:text-lg font-medium text-muted-foreground mt-0.5">
                    {getFullNameEn(staff)}
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-4">
                  {staff.academicPosition && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-muted border border-border rounded-sm text-xs font-semibold text-foreground">
                      <Briefcase className="size-3.5 text-muted-foreground" />
                      <span>ตำแหน่งวิชาการ: {staff.academicPosition}</span>
                    </div>
                  )}

                  {staff.adminPosition && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 rounded-sm text-xs font-semibold text-primary">
                      <Crown className="size-3.5 text-primary" />
                      <span>ตำแหน่งบริหาร: {staff.adminPosition}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Biography / Vision Quote */}
              {staff.bio && (
                <div className="p-5 sm:p-6 bg-muted/40 border-l-2 border-primary rounded-sm">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                    ประวัติและวิสัยทัศน์การทำงาน (Biography &amp; Vision)
                  </h3>
                  <blockquote className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                    &ldquo;{staff.bio}&rdquo;
                  </blockquote>
                </div>
              )}

              {/* Webometrics Researcher Hub */}
              {hasAnyResearcherId && (
                <div className="p-5 sm:p-6 bg-muted/30 rounded-sm border border-border">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-border">
                    <div>
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground flex items-center gap-2">
                        <BookOpen className="size-4 text-primary" />
                        ฐานข้อมูลนักวิจัยและผลงานวิชาการ (Webometrics Profiles)
                      </h3>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        สังกัดมาตรฐานสากล:{' '}
                        <span className="font-semibold text-foreground">
                          Chiang Rai Rajabhat University
                        </span>
                      </p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-card border border-border px-2.5 py-1 rounded-sm">
                      Webometrics Openness
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {hasScholar && (
                      <div className="p-4 bg-card border border-border hover:border-primary rounded-sm flex flex-col justify-between transition-colors">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                              <Globe className="size-3.5 text-primary" /> Google Scholar
                            </span>
                            <span className="text-[10px] text-muted-foreground font-semibold">
                              Verified
                            </span>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-snug">
                            ดัชนีการอ้างอิงและบทความวิจัย
                          </p>
                        </div>
                        <div className="mt-3.5 pt-2.5 border-t border-border">
                          <a
                            href={getGoogleScholarLink(staff.googleScholarUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between w-full text-xs font-semibold text-primary hover:underline"
                          >
                            <span>ดูโปรไฟล์วิจัย</span>
                            <ExternalLink className="size-3 ml-1" />
                          </a>
                        </div>
                      </div>
                    )}

                    {hasOrcid && (
                      <div className="p-4 bg-card border border-border hover:border-primary rounded-sm flex flex-col justify-between transition-colors">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                              <Fingerprint className="size-3.5 text-primary" /> ORCID iD
                            </span>
                            <span className="text-[10px] text-muted-foreground font-semibold">
                              Verified
                            </span>
                          </div>
                          <p className="text-[11px] font-mono text-muted-foreground truncate">
                            {staff.orcidId?.replace(/^https?:\/\/orcid\.org\//, '')}
                          </p>
                        </div>
                        <div className="mt-3.5 pt-2.5 border-t border-border">
                          <a
                            href={getOrcidLink(staff.orcidId)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between w-full text-xs font-semibold text-primary hover:underline"
                          >
                            <span>ตรวจสอบสิทธิ์</span>
                            <ExternalLink className="size-3 ml-1" />
                          </a>
                        </div>
                      </div>
                    )}

                    {hasScopus && (
                      <div className="p-4 bg-card border border-border hover:border-primary rounded-sm flex flex-col justify-between transition-colors">
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                              <BookOpen className="size-3.5 text-primary" /> Scopus ID
                            </span>
                            <span className="text-[10px] text-muted-foreground font-semibold">
                              Scopus
                            </span>
                          </div>
                          <p className="text-[11px] font-mono text-muted-foreground truncate">
                            ID:{' '}
                            {staff.scopusAuthorId?.replace(
                              /^https?:\/\/www\.scopus\.com\/authid\/detail\.uri\?authorId=/,
                              ''
                            )}
                          </p>
                        </div>
                        <div className="mt-3.5 pt-2.5 border-t border-border">
                          <a
                            href={getScopusLink(staff.scopusAuthorId)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-between w-full text-xs font-semibold text-primary hover:underline"
                          >
                            <span>ดูใน Scopus</span>
                            <ExternalLink className="size-3 ml-1" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Linked Awards & Honors */}
              {staffAwards.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-border">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                        <Award className="size-4 text-primary" />
                        รางวัลและผลงานดีเด่น
                      </h3>
                      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                        ({staffAwards.length} รายการ)
                      </span>
                    </div>
                    <Link
                      href="/about/awards"
                      className="text-xs text-primary hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      ดูทำเนียบเกียรติยศ <ArrowRight className="size-3" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {staffAwards.map((aw) => {
                      const isAdvisorOnly =
                        aw.staffEntries?.every(
                          (e) => e.recipientType === 'ADVISOR',
                        ) ?? false;
                      const roleLabel = aw.staffEntries
                        ?.map((e) => e.role)
                        .filter(Boolean)
                        .join(', ');

                      return (
                        <Link
                          key={aw.id}
                          href={`/about/awards/${aw.id}`}
                          className="group p-4 rounded-sm border border-border bg-muted/20 hover:border-primary/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-sm bg-primary/10 text-primary border border-primary/20">
                                {AWARD_CATEGORY_LABELS[aw.category]}
                              </span>
                              <span className="px-2 py-0.5 text-[11px] font-medium rounded-sm bg-muted text-foreground border border-border">
                                {AWARD_LEVEL_LABELS[aw.awardLevel]} • พ.ศ. {aw.awardYear}
                              </span>
                              {isAdvisorOnly ? (
                                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-sm bg-purple-50 text-purple-800 border border-purple-200">
                                  อาจารย์ที่ปรึกษา / ผู้คุมทีม
                                </span>
                              ) : (
                                roleLabel && (
                                  <span className="px-2 py-0.5 text-[11px] font-medium rounded-sm bg-amber-50 text-amber-900 border border-amber-200">
                                    {roleLabel}
                                  </span>
                                )
                              )}
                            </div>
                            <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                              {aw.title}
                            </h4>
                            {aw.issuingOrganization && (
                              <p className="text-xs text-muted-foreground">
                                {aw.issuingOrganization}
                              </p>
                            )}
                          </div>
                          <ArrowRight className="size-4 text-muted-foreground group-hover:text-primary shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Linked Research Projects */}
              {Boolean(staff.researchProjects && staff.researchProjects.length > 0) && (
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-border">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                        <FlaskConical className="size-4 text-primary" />
                        โครงการวิจัยและผลงานวิชาการล่าสุด
                      </h3>
                      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                        ({Math.min(staff.researchProjects!.length, 3)} /{' '}
                        {staff.researchProjects!.length} เรื่อง)
                      </span>
                    </div>
                    <Link
                      href="/research/database"
                      className="text-xs text-primary hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      ดูคลังวิจัย <ArrowRight className="size-3" />
                    </Link>
                  </div>

                  <div className="rounded-sm border border-border divide-y divide-border bg-card">
                    {staff.researchProjects!.slice(0, 3).map((proj) => {
                      const roleBadge = getRoleBadge(proj.role);
                      return (
                        <div key={proj.id} className="p-4 sm:p-5">
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-sm border uppercase ${roleBadge.cls}`}
                            >
                              {roleBadge.text}
                            </span>
                            <span className="text-[11px] font-medium text-muted-foreground bg-muted border border-border px-2 py-0.5 rounded-sm tabular-nums">
                              ปีงบประมาณ {proj.year}
                            </span>
                            {proj.fundingSource && (
                              <span className="text-[11px] text-muted-foreground">
                                ทุน: {proj.fundingSource}
                              </span>
                            )}
                          </div>

                          <Link
                            href={`/research/projects/${proj.slug}`}
                            className="group block"
                          >
                            <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                              {proj.titleTh}
                            </h4>
                            {proj.titleEn && (
                              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                {proj.titleEn}
                              </p>
                            )}
                          </Link>

                          <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                            <span className="text-[11px] text-muted-foreground">
                              สถานะ:{' '}
                              {proj.status === 'COMPLETED'
                                ? 'เสร็จสิ้นโครงการ'
                                : 'กำลังดำเนินการ'}
                            </span>
                            <Link
                              href={`/research/projects/${proj.slug}`}
                              className="text-xs font-semibold text-foreground hover:text-primary inline-flex items-center gap-1"
                            >
                              รายละเอียด
                              <ArrowRight className="size-3" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {staff.researchProjects!.length > 3 && (
                    <div className="mt-3 p-3.5 bg-muted/40 border border-dashed border-border rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                      <div className="text-muted-foreground">
                        <span>ยังมีโครงการวิจัยและผลงานวิชาการอีก </span>
                        <span className="font-bold text-foreground">
                          {staff.researchProjects!.length - 3} เรื่อง
                        </span>
                        <span> ในฐานข้อมูลประวัติฉบับเต็ม</span>
                      </div>
                      <button
                        onClick={() => setIsRequestModalOpen(true)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors bg-card border border-border px-3 py-1.5 rounded-sm"
                      >
                        <FileText className="size-3.5" />
                        <span>ขอประวัติวิจัยฉบับเต็ม</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* OpenAlex Academic Publications */}
              {Boolean(staff.publications && staff.publications.length > 0) && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-border">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                        <BookOpen className="size-4 text-primary" />
                        ผลงานตีพิมพ์วิชาการ (OpenAlex)
                      </h3>
                      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                        {staff.publications!.length} บทความ &bull; อ้างอิงรวม{' '}
                        {staff.publications!.reduce(
                          (sum, p) => sum + (p.citedByCount || 0),
                          0
                        )}{' '}
                        ครั้ง
                      </span>
                    </div>
                    {staff.openalexAuthorId && (
                      <a
                        href={`https://openalex.org/${staff.openalexAuthorId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-primary hover:underline font-semibold inline-flex items-center gap-1"
                      >
                        โปรไฟล์ OpenAlex <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>

                  <div className="rounded-sm border border-border divide-y divide-border bg-card">
                    {(showAllPublications
                      ? staff.publications!
                      : staff.publications!.slice(0, 5)
                    ).map((pub) => (
                      <div key={pub.id} className="p-4 sm:p-5">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          {pub.publicationYear && (
                            <span className="text-[11px] font-semibold text-foreground bg-muted border border-border px-2 py-0.5 rounded-sm tabular-nums">
                              ค.ศ. {pub.publicationYear}
                            </span>
                          )}
                          {pub.isOa && (
                            <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-sm">
                              Open Access
                            </span>
                          )}
                          <span className="text-[11px] font-medium text-muted-foreground tabular-nums">
                            Cited by {pub.citedByCount}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-foreground leading-snug">
                          {pub.title}
                        </h4>

                        {pub.journalName && (
                          <p className="text-xs text-muted-foreground mt-1 font-medium">
                            {pub.journalName}
                          </p>
                        )}

                        {pub.authors && pub.authors.length > 0 && (
                          <p className="text-[11px] text-muted-foreground mt-1 line-clamp-1">
                            {pub.authors.slice(0, 4).join(', ')}
                            {pub.authors.length > 4 ? ' et al.' : ''}
                          </p>
                        )}

                        <div className="mt-3 pt-2 border-t border-border/60 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-[11px] font-mono text-muted-foreground">
                            {pub.doi ? `DOI: ${pub.doi}` : pub.openalexWorkId}
                          </span>
                          <div className="flex items-center gap-3">
                            {pub.doi && (
                              <a
                                href={`https://doi.org/${pub.doi}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-foreground hover:text-primary inline-flex items-center gap-1"
                              >
                                DOI <ExternalLink className="size-3" />
                              </a>
                            )}
                            {pub.oaUrl && (
                              <a
                                href={pub.oaUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
                              >
                                อ่านบทความ <ExternalLink className="size-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {staff.publications!.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setShowAllPublications((prev) => !prev)}
                      className="mt-3 w-full py-2.5 text-xs font-semibold text-foreground bg-muted/40 hover:bg-muted border border-dashed border-border rounded-sm transition-colors"
                    >
                      {showAllPublications
                        ? 'แสดงน้อยลง'
                        : `แสดงผลงานทั้งหมด (${staff.publications!.length} บทความ)`}
                    </button>
                  )}
                </div>
              )}

              {/* Linked Academic Services */}
              {staff.academicServices && staff.academicServices.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-border">
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-foreground flex items-center gap-2">
                        <Handshake className="size-4 text-primary" />
                        โครงการบริการวิชาการและพัฒนาสังคมล่าสุด
                      </h3>
                      <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                        ({Math.min(staff.academicServices.length, 3)} /{' '}
                        {staff.academicServices.length} เรื่อง)
                      </span>
                    </div>
                    <Link
                      href="/research/services"
                      className="text-xs text-primary hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      ดูทั้งหมด <ArrowRight className="size-3" />
                    </Link>
                  </div>

                  <div className="rounded-sm border border-border divide-y divide-border bg-card">
                    {staff.academicServices.slice(0, 3).map((srv) => (
                      <div key={srv.id} className="p-4 sm:p-5">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-sm border uppercase bg-primary/10 text-primary border-primary/30">
                            {srv.role === 'LEADER'
                              ? 'หัวหน้าโครงการ'
                              : 'ผู้ร่วมโครงการ'}
                          </span>
                          {srv.serviceType && (
                            <span className="text-[11px] font-medium text-muted-foreground bg-muted border border-border px-2 py-0.5 rounded-sm">
                              {srv.serviceType === 'SOCIAL_SERVICE'
                                ? 'พัฒนาสังคม/ชุมชน'
                                : 'ที่ปรึกษา/อบรม'}
                            </span>
                          )}
                          {srv.area && (
                            <span className="text-[11px] text-muted-foreground">
                              พื้นที่: {srv.area}
                            </span>
                          )}
                        </div>

                        <Link
                          href={`/research/services/${srv.id}`}
                          className="group block"
                        >
                          <h4 className="text-sm font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                            {srv.title}
                          </h4>
                        </Link>

                        <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs">
                          <span className="text-[11px] text-muted-foreground">
                            สถานะ:{' '}
                            {srv.status === 'COMPLETED'
                              ? 'เสร็จสิ้นโครงการ'
                              : 'กำลังดำเนินการ'}
                          </span>
                          <Link
                            href={`/research/services/${srv.id}`}
                            className="text-xs font-semibold text-foreground hover:text-primary inline-flex items-center gap-1"
                          >
                            รายละเอียด
                            <ArrowRight className="size-3" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>

                  {staff.academicServices.length > 3 && (
                    <div className="mt-3 p-3.5 bg-muted/40 border border-dashed border-border rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                      <div className="text-muted-foreground">
                        <span>ยังมีโครงการบริการวิชาการอีก </span>
                        <span className="font-bold text-foreground">
                          {staff.academicServices.length - 3} เรื่อง
                        </span>
                        <span> ในฐานข้อมูลประวัติฉบับเต็ม</span>
                      </div>
                      <button
                        onClick={() => setIsRequestModalOpen(true)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-primary transition-colors bg-card border border-border px-3 py-1.5 rounded-sm"
                      >
                        <FileText className="size-3.5" />
                        <span>ขอประวัติวิทยากรฉบับเต็ม</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Education & Expertise Grid */}
              <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-border">
                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground mb-3.5 flex items-center gap-2">
                    <GraduationCap className="size-4 text-primary" />
                    ประวัติการศึกษา (Education)
                  </h3>

                  {staff.education && staff.education.length > 0 ? (
                    <ul className="rounded-sm border border-border divide-y divide-border bg-card">
                      {staff.education.map((edu, idx) => (
                        <li key={idx} className="p-3.5 sm:p-4">
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 bg-muted text-foreground border border-border rounded-sm mb-1.5">
                            {edu.level === 'DOCTORAL'
                              ? 'ปริญญาเอก'
                              : edu.level === 'MASTER'
                              ? 'ปริญญาโท'
                              : 'ปริญญาตรี'}
                          </span>
                          <p className="text-xs text-slate-700 font-medium leading-relaxed">
                            {edu.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-muted-foreground italic bg-muted/30 p-4 rounded-sm border border-dashed border-border text-center">
                      ไม่มีข้อมูลประวัติการศึกษา
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground mb-3.5 flex items-center gap-2">
                    <Award className="size-4 text-primary" />
                    ความเชี่ยวชาญ (Areas of Expertise)
                  </h3>

                  {staff.expertise && staff.expertise.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {staff.expertise.map((exp, idx) => {
                        if (!exp.trim()) return null;
                        return (
                          <span
                            key={idx}
                            className="px-2.5 py-1 bg-muted text-foreground text-xs font-semibold rounded-sm border border-border"
                          >
                            {exp}
                          </span>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground italic bg-muted/30 p-4 rounded-sm border border-dashed border-border text-center mb-6">
                      ไม่มีข้อมูลความเชี่ยวชาญ
                    </p>
                  )}

                  {staff.shortBios && staff.shortBios.length > 0 && (
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                        <Lightbulb className="size-3.5 text-primary" />
                        ประวัติโดยสังเขป
                      </h4>
                      <div className="p-4 bg-muted/30 border-l-2 border-[#0B132B] rounded-sm text-xs text-slate-700 space-y-2 leading-relaxed">
                        {staff.shortBios.map((bio, idx) => (
                          <p key={idx}>{bio}</p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Request Official Resume / Speaker Bio Modal */}
      <RequestResumeModal
        isOpen={isRequestModalOpen}
        onClose={() => setIsRequestModalOpen(false)}
        staff={staff}
      />
    </main>
  );
}
