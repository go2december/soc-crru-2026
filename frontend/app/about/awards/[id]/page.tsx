'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  GraduationCap,
  Loader2,
  Trophy,
  UserCircle2,
  Users,
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';
import {
  AWARD_CATEGORY_LABELS,
  AWARD_LEVEL_LABELS,
  AwardItem,
} from '@/lib/awards';

export default function PublicAwardDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const apiUrl = getApiBaseUrl();

  const [award, setAward] = useState<AwardItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${apiUrl}/api/awards/${id}`);
        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? 'ไม่พบข้อมูลรางวัลหรือผลงานดีเด่น'
              : 'ไม่สามารถโหลดข้อมูลได้',
          );
        }
        const data: AwardItem = await res.json();
        setAward(data);
      } catch (err: any) {
        setError(err.message || 'ไม่สามารถโหลดข้อมูลได้');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [apiUrl, id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <Loader2 className="w-7 h-7 animate-spin text-[#C2410C]" />
          <span className="text-sm">กำลังโหลดรายละเอียด...</span>
        </div>
      </div>
    );
  }

  if (error || !award) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="bg-white border border-slate-200 rounded-sm p-8 max-w-md w-full text-center space-y-4">
          <Award className="w-12 h-12 text-slate-300 mx-auto" />
          <h1 className="text-lg font-bold text-[#0B132B]">
            {error || 'ไม่พบข้อมูล'}
          </h1>
          <Link
            href="/about/awards"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#0B132B] text-white text-sm font-medium hover:bg-[#C2410C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            กลับไปหน้าทำเนียบเกียรติยศ
          </Link>
        </div>
      </div>
    );
  }

  const recipients = award.recipients.filter(
    (r) => r.recipientType === 'RECIPIENT',
  );
  const advisors = award.recipients.filter(
    (r) => r.recipientType === 'ADVISOR',
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-20">
      {/* Editorial Masthead */}
      <section className="bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <div className="mb-5">
            <Breadcrumb
              items={[
                { label: 'เกี่ยวกับคณะ', href: '/about' },
                { label: 'เชิดชูเกียรติ & ผลงานดีเด่น', href: '/about/awards' },
                { label: award.title },
              ]}
              className="text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_svg]:text-slate-400"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-[#C2410C] text-white inline-flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5" />
              {AWARD_CATEGORY_LABELS[award.category]}
            </span>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-white/10 text-amber-300 border border-white/15">
              {AWARD_LEVEL_LABELS[award.awardLevel]}
            </span>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-sm bg-white/10 text-white border border-white/15">
              พ.ศ. {award.awardYear}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-white">
            {award.title}
          </h1>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            {award.issuingOrganization && (
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>มอบโดย: {award.issuingOrganization}</span>
              </div>
            )}
            {award.awardDate && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>
                  {new Date(award.awardDate).toLocaleDateString('th-TH', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
            )}
            {award.department && (
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-400" />
                <span>{award.department.nameTh}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {award.coverImage && (
          <div className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-xs">
            <img
              src={getAssetUrl(award.coverImage)}
              alt={award.title}
              className="w-full max-h-[520px] object-cover"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Description & Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-[#0B132B] border-b border-slate-100 pb-3">
                รายละเอียดผลงาน / รางวัล
              </h2>
              {award.description ? (
                <p className="text-slate-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                  {award.description}
                </p>
              ) : (
                <p className="text-slate-400 text-sm italic">
                  ไม่มีรายละเอียดเพิ่มเติม
                </p>
              )}

              {(award.attachmentUrl || award.externalUrl) && (
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                  {award.attachmentUrl && (
                    <a
                      href={getAssetUrl(award.attachmentUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#0B132B] text-white text-sm font-medium hover:bg-[#C2410C] transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      <span>ดาวน์โหลดเอกสาร / เกียรติบัตร</span>
                    </a>
                  )}
                  {award.externalUrl && (
                    <a
                      href={award.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-slate-300 text-slate-700 text-sm font-medium hover:border-[#C2410C] hover:text-[#C2410C] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>ลิงก์อ้างอิงเพิ่มเติม</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {award.galleryImages && award.galleryImages.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-xs space-y-4">
                <h2 className="text-lg font-bold text-[#0B132B] border-b border-slate-100 pb-3">
                  ภาพบรรยากาศเพิ่มเติม ({award.galleryImages.length})
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {award.galleryImages.map((img, i) => (
                    <a
                      key={i}
                      href={getAssetUrl(img)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden rounded-sm border border-slate-200 hover:border-[#C2410C] transition-colors"
                    >
                      <img
                        src={getAssetUrl(img)}
                        alt={`${award.title} - ภาพที่ ${i + 1}`}
                        className="w-full h-32 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Recipients & Advisors */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-[#0B132B] flex items-center gap-2 border-b border-slate-100 pb-3">
                <Users className="w-4 h-4 text-[#C2410C]" />
                ผู้ได้รับรางวัล / เจ้าของผลงาน ({recipients.length})
              </h2>

              <div className="space-y-3">
                {recipients.map((rec, idx) => {
                  const content = (
                    <div className="flex items-center gap-3 p-3 rounded-sm border border-slate-200 bg-[#F8FAFC] hover:border-[#C2410C] transition-colors">
                      {rec.staffImageUrl ? (
                        <img
                          src={getAssetUrl(rec.staffImageUrl)}
                          alt={rec.recipientName}
                          className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                          <UserCircle2 className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-sm text-[#0B132B] truncate">
                          {rec.recipientName}
                        </div>
                        {rec.role && (
                          <div className="text-xs text-[#C2410C] font-medium">
                            {rec.role}
                          </div>
                        )}
                        {rec.staffId && (
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            ดูโปรไฟล์บุคลากร →
                          </div>
                        )}
                      </div>
                    </div>
                  );

                  return rec.staffId ? (
                    <Link key={rec.id ?? idx} href={`/about/staff/${rec.staffId}`}>
                      {content}
                    </Link>
                  ) : (
                    <div key={rec.id ?? idx}>{content}</div>
                  );
                })}
              </div>
            </div>

            {advisors.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-sm p-6 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-[#0B132B] flex items-center gap-2 border-b border-slate-100 pb-3">
                  <GraduationCap className="w-4 h-4 text-[#581C87]" />
                  อาจารย์ที่ปรึกษา / ผู้คุมทีม ({advisors.length})
                </h2>

                <div className="space-y-3">
                  {advisors.map((adv, idx) => {
                    const content = (
                      <div className="flex items-center gap-3 p-3 rounded-sm border border-slate-200 bg-[#F8FAFC] hover:border-[#581C87] transition-colors">
                        {adv.staffImageUrl ? (
                          <img
                            src={getAssetUrl(adv.staffImageUrl)}
                            alt={adv.recipientName}
                            className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-purple-100 flex items-center justify-center text-[#581C87] shrink-0">
                            <UserCircle2 className="w-6 h-6" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="font-semibold text-sm text-[#0B132B] truncate">
                            {adv.recipientName}
                          </div>
                          {adv.role && (
                            <div className="text-xs text-[#581C87] font-medium">
                              {adv.role}
                            </div>
                          )}
                          {adv.staffId && (
                            <div className="text-[11px] text-slate-500 mt-0.5">
                              ดูโปรไฟล์อาจารย์ →
                            </div>
                          )}
                        </div>
                      </div>
                    );

                    return adv.staffId ? (
                      <Link key={adv.id ?? idx} href={`/about/staff/${adv.staffId}`}>
                        {content}
                      </Link>
                    ) : (
                      <div key={adv.id ?? idx}>{content}</div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-2">
              <Link
                href="/about/awards"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#C2410C] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>กลับไปหน้าเชิดชูเกียรติ &amp; ผลงานดีเด่น</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
