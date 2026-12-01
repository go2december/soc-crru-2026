import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Crown,
  UserCircle2,
  Mail,
  ArrowRight,
  Users,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';
import { Staff, getFullName, getFullNameEn } from '@/lib/staff';
import JsonLd from '@/components/seo/JsonLd';
import { MotionHero, MotionSection, MotionItem } from '@/components/MotionReveal';

export const revalidate = 60;

// ==========================================
// Component: Dean Spotlight Editorial Showcase
// ==========================================
function DeanSpotlightCard({ dean }: { dean: Staff }) {
  const defaultQuote =
    'มุ่งมั่นบูรณาการองค์ความรู้ทางสังคมศาสตร์สู่การสร้างนวัตกรรมเพื่อการพัฒนาท้องถิ่นอย่างยั่งยืน และขับเคลื่อนองค์กรสู่มาตรฐานความเป็นเลิศระดับสากล';
  const quoteText = dean.bio?.trim() || defaultQuote;
  const englishName = getFullNameEn(dean);
  const imageUrl = getAssetUrl(dean.imageUrl);

  return (
    <section
      aria-label="สารและข้อมูลคณบดี"
      className="w-full bg-card rounded-sm border border-border border-t-4 border-t-primary overflow-hidden mb-14"
    >
      <div className="p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
        {/* Dean Portrait Frame */}
        <div className="w-full sm:w-72 lg:w-76 shrink-0">
          <div className="relative aspect-[3/4] w-full rounded-sm overflow-hidden bg-muted border border-border">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={getFullName(dean)}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 320px"
                className="object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-muted">
                <UserCircle2
                  className="w-24 h-24 mb-2 text-slate-300"
                  strokeWidth={1}
                />
                <span className="text-xs text-muted-foreground font-medium">
                  ไม่มีรูปภาพ
                </span>
              </div>
            )}

            <div className="absolute top-3 left-3 bg-[#0B132B] text-amber-400 px-2.5 py-1 rounded-sm border border-white/15 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Crown className="size-3" />
              <span>Dean &bull; คณบดี</span>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
            <ShieldCheck className="size-3.5 text-primary shrink-0" />
            <span>ผู้นำองค์กรและผู้บริหารสูงสุด</span>
          </div>
        </div>

        {/* Dean Information & Vision Statement */}
        <div className="flex-1 flex flex-col justify-between text-left w-full">
          <div>
            <div className="border-l-2 border-primary pl-3 text-xs font-bold uppercase tracking-widest text-primary mb-2">
              {dean.adminPosition || 'คณบดีคณะสังคมศาสตร์'}
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight mb-1">
              {getFullName(dean)}
            </h2>

            {englishName && (
              <p className="text-sm sm:text-base text-muted-foreground font-medium mb-6">
                {englishName}
              </p>
            )}

            {/* Vision Statement Quote */}
            <div className="border-l-2 border-primary bg-muted/40 p-5 sm:p-6 my-5 rounded-sm">
              <div className="text-[11px] font-bold text-primary uppercase tracking-widest mb-2">
                วิสัยทัศน์และสารจากคณบดี (Dean&apos;s Statement)
              </div>
              <blockquote className="text-slate-700 text-sm sm:text-base leading-relaxed">
                &ldquo;{quoteText}&rdquo;
              </blockquote>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-6 mt-4 border-t border-border flex flex-wrap items-center gap-3">
            <Link
              href={`/about/staff/${dean.id}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B132B] hover:bg-primary text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors group"
            >
              <span>ประวัติและผลงานวิชาการ</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            {dean.contactEmail && (
              <a
                href={`mailto:${dean.contactEmail}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-card hover:bg-muted/60 text-foreground text-xs sm:text-sm font-medium rounded-sm border border-border transition-colors"
              >
                <Mail className="size-4 text-muted-foreground" />
                <span>{dean.contactEmail}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// Component: Executive Card (Sharp Monograph)
// ==========================================
function ExecutiveCard({
  staff,
  badgeText,
}: {
  staff: Staff;
  badgeText?: string;
}) {
  const imageUrl = getAssetUrl(staff.imageUrl);
  const englishName = getFullNameEn(staff);

  return (
    <Link
      href={`/about/staff/${staff.id}`}
      aria-label={`ดูประวัติ ${getFullName(staff)}`}
      className="bg-card rounded-sm border border-border hover:border-primary transition-colors group overflow-hidden flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="aspect-[3/4] w-full relative overflow-hidden bg-muted border-b border-border">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={getFullName(staff)}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 240px"
            className="object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-muted">
            <UserCircle2 className="size-16 text-slate-300" strokeWidth={1} />
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-grow">
        {(badgeText || staff.department) && (
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 truncate">
            {badgeText ||
              staff.department?.replace(/สาขาวิชา|แขนงวิชา/g, '').trim()}
          </span>
        )}

        <h3 className="text-sm sm:text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
          {getFullName(staff)}
        </h3>

        {englishName && (
          <p className="text-[11px] text-muted-foreground font-medium truncate mt-0.5">
            {englishName}
          </p>
        )}

        <p className="text-xs font-semibold text-primary mt-2.5 pt-2.5 border-t border-border/70 line-clamp-2 leading-relaxed">
          {staff.adminPosition || staff.academicPosition || 'ผู้บริหาร'}
        </p>
      </div>
    </Link>
  );
}

// ==========================================
// Main Server Component: ExecutivePage
// ==========================================
export default async function ExecutivePage() {
  let staffList: Staff[] = [];
  let isApiError = false;

  try {
    const apiUrl = getApiBaseUrl();
    const res = await fetch(`${apiUrl}/api/staff?limit=150`, {
      next: { revalidate: 60 },
    });

    if (res.ok) {
      const json = await res.json();
      const allStaff: Staff[] = json.data || [];
      staffList = allStaff.filter((s) => s.isExecutive);
    } else {
      isApiError = true;
    }
  } catch (err) {
    console.error('[ExecutivePage] Error fetching executive staff during SSR:', err);
    isApiError = true;
  }

  let deanPerson: Staff | null = null;
  const seniorExecs: Staff[] = [];
  const assistantDeans: Staff[] = [];
  const departmentChairs: Staff[] = [];

  staffList.forEach((staff) => {
    const pos = staff.adminPosition || '';
    const posId = staff.adminPositionId;

    const isDean =
      (pos.includes('คณบดี') && !pos.includes('รอง') && !pos.includes('ผู้ช่วย')) ||
      posId === 1;

    if (isDean && !deanPerson) {
      deanPerson = staff;
      return;
    }

    if (
      pos.includes('รองคณบดี') ||
      pos.includes('ผู้ทรงคุณวุฒิ') ||
      (posId !== null && [2, 3, 10].includes(posId))
    ) {
      seniorExecs.push(staff);
      return;
    }

    if (pos.includes('ผู้ช่วยคณบดี') || (posId !== null && [4, 5, 6].includes(posId))) {
      assistantDeans.push(staff);
      return;
    }

    if (
      pos.includes('ประธาน') ||
      pos.includes('ผู้จัดการ') ||
      (posId !== null && [7, 8, 9].includes(posId))
    ) {
      departmentChairs.push(staff);
      return;
    }

    if (pos.includes('ผู้ช่วย')) {
      assistantDeans.push(staff);
    } else if (pos.includes('สาขา') || pos.includes('แขนง')) {
      departmentChairs.push(staff);
    } else {
      seniorExecs.push(staff);
    }
  });

  const sortFn = (a: Staff, b: Staff) => (a.sortOrder || 0) - (b.sortOrder || 0);
  seniorExecs.sort(sortFn);
  assistantDeans.sort(sortFn);
  departmentChairs.sort(sortFn);

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'คณะผู้บริหาร คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
    description:
      'ทำเนียบคณะผู้บริหาร คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย นำโดยคณบดี รองคณบดี ผู้ช่วยคณบดี และประธานสาขาวิชา',
    numberOfItems: staffList.length,
    itemListElement: staffList.map((staff, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Person',
        name: getFullName(staff),
        jobTitle: staff.adminPosition || 'ผู้บริหาร',
        worksFor: {
          '@type': 'EducationalOrganization',
          name: 'คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
        },
        ...(staff.contactEmail ? { email: staff.contactEmail } : {}),
        ...(staff.imageUrl ? { image: getAssetUrl(staff.imageUrl) } : {}),
      },
    })),
  };

  return (
    <main className="min-h-screen bg-background font-sans text-foreground pb-24">
      <JsonLd data={jsonLdData} />

      {/* ================= 1. EDITORIAL MASTHEAD HERO (#0B132B) ================= */}
      <section className="bg-[#0B132B] text-white border-b-4 border-primary pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <Link href="/about" className="hover:text-white transition-colors">
                  เกี่ยวกับคณะ
                </Link>
              </li>
              <li>
                <ChevronRight className="size-3 text-slate-600" />
              </li>
              <li className="text-amber-400 font-semibold" aria-current="page">
                คณะผู้บริหาร
              </li>
            </ol>
          </nav>

          <MotionHero>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <div className="border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
                Executive Board &amp; Leadership
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.15] mb-5">
                คณะผู้บริหาร{" "}
                <span className="block text-amber-400 mt-1">
                  คณะสังคมศาสตร์ มรภ.เชียงราย
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                ทีมผู้บริหารและผู้นำทางวิชาการ มุ่งมั่นขับเคลื่อนการจัดการศึกษา
                บูรณาการองค์ความรู้เพื่อสังคม และพัฒนาท้องถิ่นสู่มาตรฐานความเป็นเลิศระดับสากล
              </p>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 pt-6 lg:pt-0 border-t border-white/15 lg:border-t-0">
              <dl className="grid grid-cols-2 lg:grid-cols-1 gap-5">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                    ทำเนียบผู้บริหารทั้งหมด
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                      {staffList.length}
                    </span>
                    <span className="text-xs text-slate-300">ท่าน</span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          </MotionHero>
        </div>
      </section>

      {/* ================= 2. STICKY HAIRLINE INDEX BAR ================= */}
      <div className="sticky top-18 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-6 text-xs sm:text-sm font-semibold whitespace-nowrap">
            <div className="flex items-center gap-2 py-3.5 text-foreground">
              <span className="w-2 h-2 bg-primary inline-block" />
              <span>ทำเนียบคณะผู้บริหาร</span>
            </div>

            <div className="flex items-center gap-3 border-l border-border pl-5 text-xs text-muted-foreground">
              <Link href="/about" className="hover:text-primary transition-colors">
                ภาพรวมคณะ
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/strategy"
                className="hover:text-primary transition-colors"
              >
                แผนยุทธศาสตร์
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/structure"
                className="hover:text-primary transition-colors"
              >
                โครงสร้างการบริหาร
              </Link>
              <span className="text-border">/</span>
              <Link
                href="/about/staff"
                className="hover:text-primary transition-colors"
              >
                บุคลากร
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 3. CONTENT BODY ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {isApiError ? (
          <div className="text-center py-16 px-6 bg-card rounded-sm border border-destructive/40 max-w-xl mx-auto">
            <ShieldCheck className="size-8 text-destructive mx-auto mb-3" />
            <h3 className="text-lg font-bold text-foreground mb-2">
              ไม่สามารถโหลดข้อมูลคณะผู้บริหารได้ในขณะนี้
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              กรุณารีเฟรชหน้าเว็บ หรือตรวจสอบการเชื่อมต่อกับระบบฐานข้อมูล
            </p>
          </div>
        ) : staffList.length > 0 ? (
          <div className="space-y-16">
            {/* 3.1 คณบดี */}
            {deanPerson && (
              <MotionSection>
                <DeanSpotlightCard dean={deanPerson} />
              </MotionSection>
            )}

            {/* 3.2 คณะผู้บริหารระดับสูง */}
            {seniorExecs.length > 0 && (
              <MotionSection>
              <section aria-labelledby="senior-leadership-title" className="space-y-6">
                <div className="border-b border-border pb-3 flex items-end justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-1">
                      Senior Leadership
                    </div>
                    <h2
                      id="senior-leadership-title"
                      className="text-xl sm:text-2xl font-extrabold text-foreground"
                    >
                      คณะผู้บริหารระดับสูง
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    {seniorExecs.length} ท่าน
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {seniorExecs.map((staff, idx) => (
                    <MotionItem key={staff.id} index={idx}>
                      <ExecutiveCard
                        staff={staff}
                        badgeText="รองคณบดี"
                      />
                    </MotionItem>
                  ))}
                </div>
              </section>
              </MotionSection>
            )}

            {/* 3.3 ผู้ช่วยคณบดี */}
            {assistantDeans.length > 0 && (
              <MotionSection>
              <section aria-labelledby="assistant-deans-title" className="space-y-6">
                <div className="border-b border-border pb-3 flex items-end justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-1">
                      Assistant Deans
                    </div>
                    <h2
                      id="assistant-deans-title"
                      className="text-xl sm:text-2xl font-extrabold text-foreground"
                    >
                      ผู้ช่วยคณบดี
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    {assistantDeans.length} ท่าน
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {assistantDeans.map((staff, idx) => (
                    <MotionItem key={staff.id} index={idx}>
                      <ExecutiveCard
                        staff={staff}
                        badgeText="ผู้ช่วยคณบดี"
                      />
                    </MotionItem>
                  ))}
                </div>
              </section>
              </MotionSection>
            )}

            {/* 3.4 ประธานหลักสูตรและสาขาวิชา */}
            {departmentChairs.length > 0 && (
              <MotionSection>
              <section aria-labelledby="department-chairs-title" className="space-y-6">
                <div className="border-b border-border pb-3 flex items-end justify-between">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-primary mb-1">
                      Academic Program Chairs
                    </div>
                    <h2
                      id="department-chairs-title"
                      className="text-xl sm:text-2xl font-extrabold text-foreground"
                    >
                      ประธานหลักสูตรและสาขาวิชา
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                    {departmentChairs.length} ท่าน
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {departmentChairs.map((staff, idx) => (
                    <MotionItem key={staff.id} index={idx}>
                      <ExecutiveCard staff={staff} />
                    </MotionItem>
                  ))}
                </div>
              </section>
              </MotionSection>
            )}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-sm border border-border max-w-lg mx-auto px-6">
            <Users className="size-8 text-muted-foreground mx-auto mb-3" />
            <h3 className="text-base font-bold text-foreground mb-1">
              ยังไม่มีการบันทึกข้อมูลคณะผู้บริหาร
            </h3>
            <p className="text-xs text-muted-foreground">
              อยู่ระหว่างการปรับปรุงข้อมูลทำเนียบผู้บริหารประจำปีการศึกษา
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
