'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import {
  Search,
  UserX,
  GraduationCap,
  Building2,
  UserCircle2,
  Globe,
  Fingerprint,
  BookOpen,
  X,
  ChevronRight,
  Check,
  ChevronsUpDown,
} from 'lucide-react';
import { Staff, getFullName } from '@/lib/staff';
import { getAssetUrl, getApiBaseUrl } from '@/lib/api-config';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

const getSearchPositionString = (staff: Staff): string => {
  return `${staff.academicPosition || ''} ${staff.adminPosition || ''} ${
    staff.staffType === 'SUPPORT' ? 'บุคลากรสายสนับสนุน' : 'อาจารย์'
  }`;
};

// ==========================================
// Skeleton Loader (Zero CLS)
// ==========================================
const StaffCardSkeleton = () => (
  <div className="rounded-sm border border-border overflow-hidden w-full flex flex-col bg-card">
    <Skeleton className="aspect-[3/4] w-full rounded-none" />
    <div className="p-4 flex flex-col space-y-2">
      <Skeleton className="h-3 w-20 rounded-sm" />
      <Skeleton className="h-4 w-32 rounded-sm" />
      <Skeleton className="h-3 w-24 rounded-sm" />
    </div>
  </div>
);

// ==========================================
// Sharp Monograph Staff Card
// ==========================================
const StaffCard = ({ staff }: { staff: Staff }) => {
  const imageUrl = getAssetUrl(staff.imageUrl);
  const isChair =
    staff.adminPosition &&
    (staff.adminPosition.includes('ประธานสาขา') ||
      staff.adminPosition.includes('ประธานแขนง'));

  return (
    <Link
      href={`/about/staff/${staff.id}`}
      aria-label={`ดูประวัติ ${getFullName(staff)}`}
      className="group flex flex-col w-full rounded-sm border border-border bg-card hover:border-primary transition-colors overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <figure className="aspect-[3/4] w-full bg-muted relative overflow-hidden border-b border-border">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={getFullName(staff)}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 220px"
            className="object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 bg-muted">
            <UserCircle2 className="size-16 text-slate-300" strokeWidth={1} />
          </div>
        )}
      </figure>

      <div className="p-4 flex flex-col flex-grow justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-wider uppercase text-muted-foreground mb-1 truncate">
            {staff.department?.replace(/สาขาวิชา|แขนงวิชา/g, '').trim() ||
              (staff.staffType === 'SUPPORT' ? 'สายสนับสนุน' : 'ไม่ระบุสังกัด')}
          </div>

          <h3 className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {getFullName(staff)}
          </h3>

          {isChair ? (
            <p className="text-xs font-semibold text-primary leading-snug line-clamp-2 mt-1">
              {staff.adminPosition}
            </p>
          ) : staff.adminPosition ? (
            <p className="text-xs font-medium text-muted-foreground leading-snug line-clamp-2 mt-1">
              {staff.adminPosition}
            </p>
          ) : staff.academicPosition ? (
            <p className="text-xs font-medium text-muted-foreground leading-snug line-clamp-1 mt-1">
              {staff.academicPosition}
            </p>
          ) : null}
        </div>

        {(staff.googleScholarUrl || staff.orcidId || staff.scopusAuthorId) && (
          <div className="mt-3 pt-2.5 border-t border-border/70 flex items-center gap-1.5 w-full">
            {staff.googleScholarUrl && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center justify-center size-6 rounded-sm bg-muted text-foreground border border-border hover:border-primary transition-colors">
                    <Globe className="size-3.5" />
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Google Scholar Profile</p>
                </TooltipContent>
              </Tooltip>
            )}
            {staff.orcidId && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center justify-center size-6 rounded-sm bg-muted text-foreground border border-border hover:border-primary transition-colors">
                    <Fingerprint className="size-3.5" />
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  <p>ORCID ID: {staff.orcidId}</p>
                </TooltipContent>
              </Tooltip>
            )}
            {staff.scopusAuthorId && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span className="inline-flex items-center justify-center size-6 rounded-sm bg-muted text-foreground border border-border hover:border-primary transition-colors">
                    <BookOpen className="size-3.5" />
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Scopus Author ID: {staff.scopusAuthorId}</p>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        )}
      </div>
    </Link>
  );
};

interface StaffDirectoryClientProps {
  initialStaff: Staff[];
}

export default function StaffDirectoryClient({
  initialStaff,
}: StaffDirectoryClientProps) {
  const [staffList, setStaffList] = useState<Staff[]>(initialStaff || []);
  const [loading, setLoading] = useState(
    initialStaff && initialStaff.length > 0 ? false : true
  );
  const [error, setError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'DEPARTMENTS' | 'SUPPORT'>(
    'DEPARTMENTS'
  );
  const [activeDept, setActiveDept] = useState('ทั้งหมด');
  const [deptSearch, setDeptSearch] = useState('');
  const [deptPopoverOpen, setDeptPopoverOpen] = useState(false);
  const [activeExpertise, setActiveExpertise] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const dept = params.get('dept');
      if (dept) {
        setActiveDept(dept);
        setActiveTab('DEPARTMENTS');
      }
    }
  }, []);

  useEffect(() => {
    if (initialStaff && initialStaff.length > 0) return;

    const fetchStaff = async () => {
      try {
        setLoading(true);
        const baseUrl = getApiBaseUrl();
        const res = await fetch(`${baseUrl}/api/staff?limit=150`);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const jsonArray = await res.json();
        const data: Staff[] = jsonArray.data || [];
        setStaffList(data);
      } catch (err) {
        console.error('Error fetching staff client-side:', err);
        setError('ไม่สามารถโหลดข้อมูลบุคลากรได้ในขณะนี้');
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, [initialStaff]);

  const { academicCount, supportCount, departments, deptCounts } =
    useMemo(() => {
      let academic = 0;
      let support = 0;
      const deptSet = new Set<string>();
      const dCounts: Record<string, number> = {};

      staffList.forEach((s) => {
        if (s.staffType === 'ACADEMIC') {
          academic++;
          if (s.department) {
            deptSet.add(s.department);
            dCounts[s.department] = (dCounts[s.department] || 0) + 1;
          }
        } else if (s.staffType === 'SUPPORT') {
          support++;
        }
      });

      const sortedDepts = ['ทั้งหมด', ...Array.from(deptSet).sort()];
      return {
        academicCount: academic,
        supportCount: support,
        departments: sortedDepts,
        deptCounts: dCounts,
      };
    }, [staffList]);

  const filteredDepartments = useMemo(() => {
    if (!deptSearch.trim()) return departments;
    const term = deptSearch.toLowerCase();
    return departments.filter((d) => d.toLowerCase().includes(term));
  }, [departments, deptSearch]);

  const availableExpertise = useMemo(() => {
    if (activeTab !== 'DEPARTMENTS') return [];
    const deptStaff = staffList.filter(
      (s) =>
        s.staffType === 'ACADEMIC' &&
        (activeDept === 'ทั้งหมด' || s.department === activeDept)
    );
    const tags = new Set<string>();
    deptStaff.forEach((s) => {
      if (s.expertise && Array.isArray(s.expertise)) {
        s.expertise.forEach((e) => {
          const clean = e.trim();
          if (clean) tags.add(clean);
        });
      }
    });
    return Array.from(tags).sort();
  }, [staffList, activeTab, activeDept]);

  const filteredStaff = staffList.filter((staff) => {
    if (activeTab === 'DEPARTMENTS') {
      if (staff.staffType !== 'ACADEMIC') return false;
      if (activeDept !== 'ทั้งหมด' && staff.department !== activeDept)
        return false;
      if (
        activeExpertise &&
        (!staff.expertise ||
          !staff.expertise.some((e) => e.trim() === activeExpertise))
      )
        return false;
    } else if (activeTab === 'SUPPORT') {
      if (staff.staffType !== 'SUPPORT') return false;
    }

    const fullName = getFullName(staff).toLowerCase();
    const position = getSearchPositionString(staff).toLowerCase();
    return (
      fullName.includes(searchTerm.toLowerCase()) ||
      position.includes(searchTerm.toLowerCase())
    );
  });

  return (
    <TooltipProvider delayDuration={200}>
      <main className="min-h-screen bg-background font-sans text-foreground pb-24">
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
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    เกี่ยวกับคณะ
                  </Link>
                </li>
                <li>
                  <ChevronRight className="size-3 text-slate-600" />
                </li>
                <li className="text-amber-400 font-semibold" aria-current="page">
                  ทำเนียบบุคลากร
                </li>
              </ol>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
            >
              <div className="lg:col-span-8">
                <div className="border-l-2 border-primary pl-3 text-xs font-semibold uppercase tracking-widest text-amber-400 mb-4">
                  Staff &amp; Faculty Directory
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.15]">
                  ทำเนียบคณาจารย์และบุคลากร{" "}
                  <span className="block text-amber-400 mt-1">
                    คณะสังคมศาสตร์ มรภ.เชียงราย
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-8 pt-6 lg:pt-0 border-t border-white/15 lg:border-t-0">
                <dl className="grid grid-cols-2 gap-6">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                      คณาจารย์
                    </dt>
                    <dd className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      {academicCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                      สายสนับสนุน
                    </dt>
                    <dd className="mt-1 text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      {supportCount}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= 2. STICKY HAIRLINE INDEX BAR ================= */}
        <div className="sticky top-18 z-40 bg-card/95 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-6 text-xs sm:text-sm font-semibold whitespace-nowrap">
              <div className="flex items-center gap-2 py-3.5 text-foreground">
                <span className="w-2 h-2 bg-primary inline-block" />
                <span>ทำเนียบบุคลากร</span>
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
                  href="/about/executive"
                  className="hover:text-primary transition-colors"
                >
                  ผู้บริหาร
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ================= 3. CONTROLS (FILTER & SEARCH) ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mb-8">
          <div className="rounded-sm border border-border p-4 bg-card">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                {/* Left & Middle: Tabs + Department Combobox */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 flex-wrap">
                  <Tabs
                    value={activeTab}
                    onValueChange={(val) => {
                      setActiveTab(val as 'DEPARTMENTS' | 'SUPPORT');
                      setActiveExpertise(null);
                      if (val === 'SUPPORT') {
                        setActiveDept('ทั้งหมด');
                      }
                    }}
                    className="w-auto"
                  >
                    <TabsList className="bg-muted p-1 rounded-sm h-auto flex gap-1 w-fit border border-border">
                      <TabsTrigger
                        value="DEPARTMENTS"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs sm:text-sm font-semibold data-[state=active]:bg-[#0B132B] data-[state=active]:text-white transition-colors shadow-none"
                      >
                        <GraduationCap className="size-4" />
                        <span>
                          คณาจารย์
                          <span className="hidden xl:inline">ประจำสาขาวิชา</span>
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-[11px] font-bold px-2 py-0 rounded-sm bg-background/80 text-foreground border border-border"
                        >
                          {academicCount}
                        </Badge>
                      </TabsTrigger>

                      <TabsTrigger
                        value="SUPPORT"
                        className="flex items-center gap-2 px-3.5 py-2 rounded-sm text-xs sm:text-sm font-semibold data-[state=active]:bg-[#0B132B] data-[state=active]:text-white transition-colors shadow-none"
                      >
                        <Building2 className="size-4" />
                        <span>
                          บุคลากร
                          <span className="hidden xl:inline">สายสนับสนุน</span>
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-[11px] font-bold px-2 py-0 rounded-sm bg-background/80 text-foreground border border-border"
                        >
                          {supportCount}
                        </Badge>
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  {activeTab === 'DEPARTMENTS' && (
                    <Popover
                      open={deptPopoverOpen}
                      onOpenChange={setDeptPopoverOpen}
                    >
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={deptPopoverOpen}
                          className="h-10 justify-between rounded-sm border-border bg-background hover:bg-card text-xs sm:text-sm font-semibold text-foreground hover:text-primary hover:border-primary transition-colors gap-2 min-w-[200px] sm:min-w-[230px]"
                        >
                          <span className="truncate">
                            {activeDept === 'ทั้งหมด'
                              ? 'ทุกสาขาวิชา'
                              : activeDept}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0 text-muted-foreground">
                            <span className="text-[11px] font-bold tabular-nums">
                              {activeDept === 'ทั้งหมด'
                                ? academicCount
                                : deptCounts[activeDept] || 0}
                            </span>
                            <ChevronsUpDown className="size-4 opacity-50" />
                          </div>
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-80 p-2 rounded-sm border-border bg-card shadow-md"
                        align="start"
                      >
                        <div className="p-1 mb-2 relative">
                          <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            placeholder="พิมพ์ค้นหาสาขาวิชา..."
                            value={deptSearch}
                            onChange={(e) => setDeptSearch(e.target.value)}
                            className="h-8 pl-8 text-xs rounded-sm border-border bg-background"
                          />
                          {deptSearch && (
                            <button
                              onClick={() => setDeptSearch('')}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                              <X className="size-3" />
                            </button>
                          )}
                        </div>
                        <div className="max-h-60 overflow-y-auto space-y-0.5 pr-1">
                          {filteredDepartments.length === 0 ? (
                            <p className="text-xs text-muted-foreground text-center py-3">
                              ไม่พบสาขาวิชาที่ค้นหา
                            </p>
                          ) : (
                            filteredDepartments.map((dept) => {
                              const count =
                                dept === 'ทั้งหมด'
                                  ? academicCount
                                  : deptCounts[dept] || 0;
                              const isSelected = activeDept === dept;
                              return (
                                <button
                                  key={dept}
                                  onClick={() => {
                                    setActiveDept(dept);
                                    setActiveExpertise(null);
                                    setDeptPopoverOpen(false);
                                  }}
                                  className={`w-full text-left px-3 py-2 rounded-sm text-xs font-semibold flex items-center justify-between transition-colors ${
                                    isSelected
                                      ? 'bg-primary/10 text-primary font-bold'
                                      : 'text-foreground hover:bg-muted'
                                  }`}
                                >
                                  <div className="flex items-center gap-2 truncate">
                                    <Check
                                      className={`size-3.5 shrink-0 ${
                                        isSelected
                                          ? 'opacity-100 text-primary'
                                          : 'opacity-0'
                                      }`}
                                    />
                                    <span className="truncate">{dept}</span>
                                  </div>
                                  <span className="text-[11px] tabular-nums ml-2 shrink-0 text-muted-foreground">
                                    {count}
                                  </span>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </PopoverContent>
                    </Popover>
                  )}
                </div>

                {/* Right: Search Box */}
                <div className="w-full lg:w-72 xl:w-80 relative">
                  <Input
                    type="text"
                    placeholder="ค้นหาชื่อ หรือตำแหน่ง..."
                    className="pl-10 pr-9 h-10 rounded-sm bg-background border-border focus:border-primary focus:bg-card text-xs sm:text-sm font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <Search className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                      title="ล้างคำค้นหา"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Expertise Tags Filter */}
              {activeTab === 'DEPARTMENTS' && availableExpertise.length > 0 && (
                <div className="pt-3 border-t border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      ความเชี่ยวชาญ :
                    </span>
                    {activeExpertise && (
                      <button
                        onClick={() => setActiveExpertise(null)}
                        className="text-xs text-primary hover:underline font-semibold transition-colors"
                      >
                        ล้างตัวกรอง ({activeExpertise})
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {availableExpertise.map((exp) => (
                      <button
                        key={exp}
                        onClick={() =>
                          setActiveExpertise(exp === activeExpertise ? null : exp)
                        }
                        className={`px-2.5 py-1 rounded-sm text-[11px] font-semibold transition-colors border ${
                          activeExpertise === exp
                            ? 'bg-primary text-white border-primary'
                            : 'bg-background text-foreground border-border hover:border-primary/60'
                        }`}
                      >
                        {exp}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ================= 4. STAFF GRID ================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-6 border-b border-border text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">
                {activeTab === 'DEPARTMENTS'
                  ? 'คณาจารย์ประจำสาขาวิชา'
                  : 'บุคลากรสายสนับสนุน'}
              </span>
              <span>&bull;</span>
              <span>
                แสดง{' '}
                <strong className="text-foreground font-bold tabular-nums">
                  {filteredStaff.length}
                </strong>{' '}
                จากทั้งหมด{' '}
                <span className="tabular-nums">
                  {activeTab === 'DEPARTMENTS' ? academicCount : supportCount}
                </span>{' '}
                ท่าน
              </span>
            </div>

            {(searchTerm ||
              (activeTab === 'DEPARTMENTS' && activeDept !== 'ทั้งหมด') ||
              activeExpertise) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setActiveDept('ทั้งหมด');
                  setActiveExpertise(null);
                }}
                className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 transition-colors"
              >
                <X className="size-3.5" /> ล้างตัวกรองทั้งหมด
              </button>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {Array.from({ length: 10 }).map((_, idx) => (
                <StaffCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20 bg-card rounded-sm border border-destructive/40 p-8 max-w-md mx-auto">
              <p className="text-base font-bold text-destructive mb-2">{error}</p>
              <p className="text-xs text-muted-foreground mb-6">
                กรุณาลองใหม่อีกครั้ง หรือติดต่อผู้ดูแลระบบ
              </p>
              <Button
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-[#0B132B] text-white rounded-sm text-xs font-semibold hover:bg-primary transition-colors"
              >
                โหลดข้อมูลใหม่
              </Button>
            </div>
          ) : filteredStaff.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              {[...filteredStaff]
                .sort((a, b) => {
                  if (activeTab === 'DEPARTMENTS') {
                    const aIsChair =
                      a.adminPosition?.includes('ประธานสาขา') ||
                      a.adminPosition?.includes('ประธานแขนง');
                    const bIsChair =
                      b.adminPosition?.includes('ประธานสาขา') ||
                      b.adminPosition?.includes('ประธานแขนง');

                    if (aIsChair && !bIsChair) return -1;
                    if (!aIsChair && bIsChair) return 1;
                  }
                  return (a.sortOrder || 0) - (b.sortOrder || 0);
                })
                .map((staff, idx) => (
                  <motion.div
                    key={staff.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.25) }}
                    whileHover={{ y: -2, transition: { duration: 0.15 } }}
                  >
                    <StaffCard staff={staff} />
                  </motion.div>
                ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-card rounded-sm border border-border max-w-lg mx-auto p-8">
              <UserX className="size-8 text-muted-foreground mx-auto mb-3" />
              <h3 className="text-lg font-bold text-foreground mb-1">
                ไม่พบข้อมูลบุคลากร
              </h3>
              <p className="text-xs text-muted-foreground mb-4">
                ไม่พบรายชื่อตามเงื่อนไขที่เลือก หรือลองปรับคำค้นหาใหม่
              </p>
              {(searchTerm || activeDept !== 'ทั้งหมด' || activeExpertise) && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveDept('ทั้งหมด');
                    setActiveExpertise(null);
                  }}
                  className="rounded-sm text-xs font-semibold"
                >
                  ล้างตัวกรองทั้งหมด
                </Button>
              )}
            </div>
          )}
        </section>
      </main>
    </TooltipProvider>
  );
}
