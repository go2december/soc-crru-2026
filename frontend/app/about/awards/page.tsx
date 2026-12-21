'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Building2,
  Calendar,
  Loader2,
  Search,
  Trophy,
  Users,
} from 'lucide-react';
import PageMasthead from '@/components/PageMasthead';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';
import {
  AWARD_CATEGORY_LABELS,
  AWARD_LEVEL_LABELS,
  AwardCategory,
  AwardDepartment,
  AwardItem,
  AwardsListResponse,
  formatRecipientsSummary,
} from '@/lib/awards';

const CATEGORY_TABS: Array<{ key: 'ALL' | AwardCategory; label: string }> = [
  { key: 'ALL', label: 'ทั้งหมด' },
  { key: 'WORK', label: 'ผลงานดีเด่น' },
  { key: 'STAFF', label: 'บุคลากรดีเด่น' },
  { key: 'STUDENT', label: 'นักศึกษาดีเด่น' },
];

export default function PublicAwardsPage() {
  const apiUrl = getApiBaseUrl();

  const [awards, setAwards] = useState<AwardItem[]>([]);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [departments, setDepartments] = useState<AwardDepartment[]>([]);
  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState<'ALL' | AwardCategory>('ALL');
  const [year, setYear] = useState<string>('ALL');
  const [level, setLevel] = useState<string>('ALL');
  const [departmentId, setDepartmentId] = useState<string>('ALL');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    fetch(`${apiUrl}/api/departments`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setDepartments(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [apiUrl]);

  const fetchAwards = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.set('limit', '60');
      if (category !== 'ALL') params.set('category', category);
      if (year !== 'ALL') params.set('year', year);
      if (level !== 'ALL') params.set('level', level);
      if (departmentId !== 'ALL') params.set('departmentId', departmentId);
      if (debouncedSearch.trim()) params.set('search', debouncedSearch.trim());

      const res = await fetch(`${apiUrl}/api/awards?${params.toString()}`);
      if (res.ok) {
        const data: AwardsListResponse = await res.json();
        setAwards(data.items || []);
        if (data.availableYears) setAvailableYears(data.availableYears);
      }
    } catch (err) {
      console.error('Failed to fetch awards:', err);
    } finally {
      setLoading(false);
    }
  }, [apiUrl, category, year, level, departmentId, debouncedSearch]);

  useEffect(() => {
    fetchAwards();
  }, [fetchAwards]);

  const resetFilters = () => {
    setCategory('ALL');
    setYear('ALL');
    setLevel('ALL');
    setDepartmentId('ALL');
    setSearch('');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-20">
      <PageMasthead
        breadcrumbItems={[
          { label: 'เกี่ยวกับคณะ', href: '/about' },
          { label: 'เชิดชูเกียรติ & ผลงานดีเด่น' },
        ]}
        eyebrow="Hall of Fame & Honors"
        eyebrowIcon={<Trophy className="w-3.5 h-3.5" />}
        title="เชิดชูเกียรติและผลงานดีเด่น"
        description="ทำเนียบผลงานดีเด่น บุคลากรดีเด่น และนักศึกษาดีเด่น คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        {/* Category Tabs & Filters */}
        <div className="bg-white border border-slate-200 rounded-sm p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setCategory(tab.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-sm border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B132B] text-white border-[#0B132B]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#C2410C] hover:text-[#C2410C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ค้นหาชื่อรางวัล, ผู้ได้รับ, หน่วยงาน..."
                className="rounded-sm pl-9"
              />
            </div>

            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              aria-label="กรองตามปี พ.ศ."
              className="h-9 rounded-sm border border-input bg-background px-3 text-sm"
            >
              <option value="ALL">ทุกปี พ.ศ.</option>
              {availableYears.map((y) => (
                <option key={y} value={String(y)}>
                  พ.ศ. {y}
                </option>
              ))}
            </select>

            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              aria-label="กรองตามระดับรางวัล"
              className="h-9 rounded-sm border border-input bg-background px-3 text-sm"
            >
              <option value="ALL">ทุกระดับรางวัล</option>
              {Object.entries(AWARD_LEVEL_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>

            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              aria-label="กรองตามสาขาวิชา"
              className="h-9 rounded-sm border border-input bg-background px-3 text-sm"
            >
              <option value="ALL">ทุกสาขาวิชา / สังกัด</option>
              {departments.map((d) => (
                <option key={d.id} value={String(d.id)}>
                  {d.nameTh}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="bg-white border border-slate-200 rounded-sm p-16 flex flex-col items-center justify-center text-slate-500 gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#C2410C]" />
            <span className="text-sm">กำลังโหลดทำเนียบเกียรติยศ...</span>
          </div>
        ) : awards.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-sm p-16 text-center space-y-3">
            <Award className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-slate-600 font-medium">
              ไม่พบข้อมูลรางวัลหรือผลงานดีเด่นที่ตรงกับเงื่อนไข
            </p>
            <Button
              variant="outline"
              size="sm"
              className="rounded-sm"
              onClick={resetFilters}
            >
              ล้างตัวกรองทั้งหมด
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awards.map((item) => {
              const advisors = item.recipients.filter(
                (r) => r.recipientType === 'ADVISOR',
              );
              return (
                <Link
                  key={item.id}
                  href={`/about/awards/${item.id}`}
                  className="group bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col hover:border-[#C2410C] hover:shadow-md transition-all"
                >
                  <div className="relative h-52 bg-[#0B132B] overflow-hidden">
                    {item.coverImage ? (
                      <img
                        src={getAssetUrl(item.coverImage)}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-amber-300/80 bg-gradient-to-br from-[#0B132B] to-[#1E293B]">
                        <Trophy className="w-12 h-12 mb-2" />
                        <span className="text-xs uppercase tracking-widest text-slate-300">
                          {AWARD_CATEGORY_LABELS[item.category]}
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

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="text-[11px] font-semibold text-[#581C87] uppercase tracking-wider mb-1.5">
                      {AWARD_LEVEL_LABELS[item.awardLevel]}
                    </div>
                    <h2 className="text-base font-bold text-[#0B132B] group-hover:text-[#C2410C] transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h2>

                    {item.description && (
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-auto pt-4 space-y-1.5 text-xs text-slate-600 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 font-medium text-slate-800">
                        <Users className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                        <span className="truncate">
                          {formatRecipientsSummary(item.recipients, 'RECIPIENT')}
                        </span>
                      </div>

                      {advisors.length > 0 && (
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Users className="w-3.5 h-3.5 text-[#581C87] shrink-0" />
                          <span className="truncate">
                            ที่ปรึกษา: {formatRecipientsSummary(item.recipients, 'ADVISOR')}
                          </span>
                        </div>
                      )}

                      {item.issuingOrganization && (
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.issuingOrganization}</span>
                        </div>
                      )}

                      {item.department && (
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Building2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.department.nameTh}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
