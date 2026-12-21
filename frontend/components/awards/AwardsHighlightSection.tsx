'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Building2,
  GraduationCap,
  Trophy,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { MotionSection } from '@/components/MotionReveal';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';
import {
  AWARD_CATEGORY_LABELS,
  AWARD_LEVEL_LABELS,
  AwardCategory,
  AwardItem,
  AwardsListResponse,
  formatRecipientsSummary,
} from '@/lib/awards';

type FilterTab = 'ALL' | AwardCategory;

const TAB_OPTIONS: Array<{ key: FilterTab; label: string }> = [
  { key: 'ALL', label: 'ทั้งหมด' },
  { key: 'WORK', label: AWARD_CATEGORY_LABELS.WORK },
  { key: 'STAFF', label: AWARD_CATEGORY_LABELS.STAFF },
  { key: 'STUDENT', label: AWARD_CATEGORY_LABELS.STUDENT },
];

export default function AwardsHighlightSection() {
  const [awards, setAwards] = useState<AwardItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const apiUrl = getApiBaseUrl();
    const fetchHighlights = async () => {
      try {
        const res = await fetch(`${apiUrl}/api/awards?limit=12`);
        if (res.ok) {
          const data: AwardsListResponse = await res.json();
          const items = data.items || [];
          // Prioritize featured awards first while preserving backend ordering
          const sorted = [...items].sort((a, b) => {
            if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
            return 0;
          });
          setAwards(sorted);
        }
      } catch (err) {
        console.error('Failed to fetch awards highlights:', err);
      } finally {
        setLoaded(true);
      }
    };

    fetchHighlights();
  }, []);

  const counts = useMemo(() => {
    const map: Record<FilterTab, number> = {
      ALL: awards.length,
      WORK: 0,
      STAFF: 0,
      STUDENT: 0,
    };
    for (const item of awards) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, [awards]);

  const filteredAwards = useMemo(() => {
    if (activeTab === 'ALL') return awards;
    return awards.filter((item) => item.category === activeTab);
  }, [awards, activeTab]);

  if (!loaded || awards.length === 0) {
    return null;
  }

  const spotlight = filteredAwards[0] || null;
  const secondary = filteredAwards.slice(1, 4);

  const spotlightRecipients = spotlight
    ? spotlight.recipients.filter((r) => r.recipientType === 'RECIPIENT')
    : [];
  const spotlightAdvisors = spotlight
    ? spotlight.recipients.filter((r) => r.recipientType === 'ADVISOR')
    : [];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionSection>
          {/* Section Header (aligned with NewsSection typography) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C2410C] tracking-wide mb-2">
                <Trophy className="w-3.5 h-3.5" />
                <span>ทำเนียบเกียรติยศ · คณะสังคมศาสตร์</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B132B] tracking-tight">
                ความภาคภูมิใจและผลงานดีเด่น
              </h2>
              <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-2xl">
                เชิดชูเกียรติผลงานดีเด่น บุคลากรดีเด่น และนักศึกษาดีเด่นของคณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
              </p>
            </div>

            <Link
              href="/about/awards"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-[#0B132B] text-sm font-semibold text-[#0B132B] hover:bg-[#0B132B] hover:text-white active:scale-[0.97] transition-all self-start md:self-auto shrink-0"
            >
              <span>ดูทำเนียบเกียรติยศทั้งหมด</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="mb-8 border-b border-slate-200 overflow-x-auto">
            <div
              role="tablist"
              aria-label="หมวดหมู่ผลงานและรางวัลดีเด่น"
              className="relative inline-flex items-center gap-1 min-w-max"
            >
              {TAB_OPTIONS.map((tab) => {
                const isActive = activeTab === tab.key;
                const count = counts[tab.key];
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`relative px-3.5 py-2.5 text-sm whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'font-bold text-[#C2410C]'
                        : 'font-medium text-slate-600 hover:text-[#0B132B]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-sm tabular-nums ${
                        isActive
                          ? 'bg-[#C2410C]/10 text-[#C2410C] font-semibold'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                    {isActive &&
                      (shouldReduceMotion ? (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2410C]" />
                      ) : (
                        <motion.span
                          layoutId="awards-home-tab-indicator"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C2410C]"
                        />
                      ))}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage: Asymmetric Spotlight + Secondary Honors Grid */}
          <AnimatePresence mode="wait">
            {spotlight ? (
              <motion.div
                key={activeTab}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                {/* 1. Editorial Spotlight Card */}
                <Link
                  href={`/about/awards/${spotlight.id}`}
                  className="group grid grid-cols-1 lg:grid-cols-12 bg-[#F8FAFC] border border-slate-200 rounded-sm overflow-hidden hover:border-[#C2410C] hover:shadow-md active:scale-[0.995] transition-all duration-200"
                >
                  <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[280px] bg-[#0B132B] overflow-hidden">
                    {spotlight.coverImage ? (
                      <img
                        src={getAssetUrl(spotlight.coverImage)}
                        alt={spotlight.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B132B] via-[#1E293B] to-[#581C87]/70">
                        <div className="w-14 h-14 rounded-sm bg-white/10 border border-amber-300/30 flex items-center justify-center text-amber-300 mb-3 group-hover:scale-105 transition-transform duration-300">
                          <Trophy className="w-7 h-7" />
                        </div>
                        <span className="text-xs uppercase tracking-[0.2em] text-amber-200/90 font-semibold">
                          {AWARD_LEVEL_LABELS[spotlight.awardLevel]}
                        </span>
                        <span className="text-[11px] text-slate-300 mt-1">
                          SOC CRRU Honor
                        </span>
                      </div>
                    )}

                    <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                      <Badge variant="saffron" className="rounded-sm bg-[#C2410C] text-white border-none">
                        {spotlight.isFeatured ? '★ ' : ''}
                        {AWARD_CATEGORY_LABELS[spotlight.category]}
                      </Badge>
                      <span className="px-2 py-0.5 text-[11px] font-medium rounded-sm bg-[#0B132B]/90 text-amber-300 border border-white/15">
                        พ.ศ. {spotlight.awardYear}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between bg-white min-w-0">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#581C87] mb-2">
                        <span>{AWARD_LEVEL_LABELS[spotlight.awardLevel]}</span>
                        {spotlight.issuingOrganization && (
                          <>
                            <span className="text-slate-300">•</span>
                            <span className="text-slate-500 font-medium normal-case truncate">
                              {spotlight.issuingOrganization}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0B132B] group-hover:text-[#C2410C] transition-colors leading-snug">
                        {spotlight.title}
                      </h3>
                      {spotlight.description && (
                        <p className="text-sm text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                          {spotlight.description}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/80 flex flex-wrap items-end justify-between gap-4">
                      <div className="space-y-2 min-w-0">
                        {spotlightRecipients.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
                              <Users className="w-3.5 h-3.5 text-[#C2410C]" />
                              ผู้ได้รับรางวัล:
                            </span>
                            {spotlightRecipients.slice(0, 2).map((r, idx) => (
                              <span
                                key={r.id ?? `${r.recipientName}-${idx}`}
                                className="px-2 py-0.5 text-xs font-medium rounded-sm bg-[#F8FAFC] border border-slate-200 text-[#0B132B]"
                              >
                                {r.recipientName}
                              </span>
                            ))}
                            {spotlightRecipients.length > 2 && (
                              <span className="px-2 py-0.5 text-xs font-bold rounded-sm bg-[#C2410C]/10 text-[#C2410C]">
                                +{spotlightRecipients.length - 2} คน
                              </span>
                            )}
                          </div>
                        )}
                        {spotlightAdvisors.length > 0 && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-600">
                            <GraduationCap className="w-3.5 h-3.5 text-[#581C87] shrink-0" />
                            <span className="font-semibold text-[#581C87]">
                              อาจารย์ที่ปรึกษา:
                            </span>
                            <span className="truncate">
                              {spotlightAdvisors
                                .map((a) => a.recipientName)
                                .join(', ')}
                            </span>
                          </div>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C2410C] group-hover:translate-x-1 transition-transform shrink-0">
                        อ่านรายละเอียด
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* 2. Secondary Honors Grid */}
                {secondary.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {secondary.map((item) => {
                      const hasAdvisors = item.recipients.some(
                        (r) => r.recipientType === 'ADVISOR',
                      );
                      return (
                        <Link
                          key={item.id}
                          href={`/about/awards/${item.id}`}
                          className="group relative bg-[#F8FAFC] border border-slate-200 rounded-sm overflow-hidden flex flex-col hover:bg-white hover:border-[#C2410C] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] transition-all duration-200"
                        >
                          <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C2410C] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 z-10" />

                          <div className="relative h-40 bg-[#0B132B] overflow-hidden">
                            {item.coverImage ? (
                              <img
                                src={getAssetUrl(item.coverImage)}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center text-amber-300/80 bg-gradient-to-br from-[#0B132B] to-[#1E293B]">
                                <Award className="w-10 h-10 mb-1.5" />
                                <span className="text-[11px] uppercase tracking-widest text-slate-300">
                                  SOC CRRU Honor
                                </span>
                              </div>
                            )}
                            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                              <span className="px-2 py-0.5 text-[11px] font-semibold rounded-sm bg-[#C2410C] text-white">
                                {AWARD_CATEGORY_LABELS[item.category]}
                              </span>
                              <span className="px-2 py-0.5 text-[11px] font-medium rounded-sm bg-[#0B132B]/90 text-amber-300 border border-white/15">
                                พ.ศ. {item.awardYear}
                              </span>
                            </div>
                          </div>

                          <div className="p-5 flex-1 flex flex-col min-w-0">
                            <div className="text-[11px] font-semibold text-[#581C87] uppercase tracking-wider mb-1.5">
                              {AWARD_LEVEL_LABELS[item.awardLevel]}
                            </div>
                            <h4 className="text-base font-bold text-[#0B132B] group-hover:text-[#C2410C] transition-colors line-clamp-2 leading-snug">
                              {item.title}
                            </h4>

                            <div className="mt-auto pt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-200/80">
                              <div className="flex items-center gap-1.5 font-medium text-slate-800">
                                <Users className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                                <span className="truncate">
                                  {formatRecipientsSummary(
                                    item.recipients,
                                    'RECIPIENT',
                                  )}
                                </span>
                              </div>
                              <div className="flex items-center justify-between gap-2 text-slate-500">
                                <span className="inline-flex items-center gap-1.5 truncate min-w-0">
                                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                                  <span className="truncate">
                                    {item.issuingOrganization || 'คณะสังคมศาสตร์ มร.ชร.'}
                                  </span>
                                </span>
                                {hasAdvisors && (
                                  <span className="shrink-0 px-1.5 py-0.5 rounded-sm bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-semibold">
                                    มีที่ปรึกษา
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key={`empty-${activeTab}`}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-[#F8FAFC] border border-slate-200 rounded-sm p-8 text-center text-sm text-slate-600"
              >
                ยังไม่มีรายการเด่นในหมวดนี้{' '}
                <Link
                  href="/about/awards"
                  className="font-semibold text-[#C2410C] hover:underline ml-1"
                >
                  ดูทำเนียบเกียรติยศทั้งหมด
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </MotionSection>
      </div>
    </section>
  );
}
