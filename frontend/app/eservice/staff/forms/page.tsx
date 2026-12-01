'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Search,
  Download,
  ArrowLeft,
  ChevronRight,
} from 'lucide-react';
import {
  StaffDocumentItem,
  FALLBACK_STAFF_DOCS,
  fetchStaffDocuments,
} from '@/lib/staff-services';

const STAFF_FORM_CATEGORIES = [
  { id: 'ALL', label: 'ทั้งหมด (All Forms)' },
  { id: 'การไปราชการ', label: 'การไปราชการ' },
  { id: 'การเงินและพัสดุ', label: 'การเงินและพัสดุ' },
  { id: 'วิจัยและวิชาการ', label: 'วิจัยและวิชาการ' },
  { id: 'สิทธิประโยชน์และใบลา', label: 'สิทธิประโยชน์และใบลา' },
  { id: 'คำร้องทั่วไป', label: 'คำร้องทั่วไป' },
];

export default function StaffFormsPage() {
  const [documents, setDocuments] = useState<StaffDocumentItem[]>(FALLBACK_STAFF_DOCS);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedFileType, setSelectedFileType] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchStaffDocuments();
        if (data && data.length > 0) {
          setDocuments(data);
        }
      } catch (err) {
        console.warn('Using fallback staff forms data', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtered documents by search, category, and fileType
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchCategory =
        selectedCategory === 'ALL' || doc.category === selectedCategory;
      const matchFileType =
        selectedFileType === 'ALL' || doc.fileType === selectedFileType;

      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchCategory && matchFileType;

      const matchText =
        doc.title.toLowerCase().includes(query) ||
        doc.category.toLowerCase().includes(query) ||
        doc.fileType.toLowerCase().includes(query);

      return matchCategory && matchFileType && matchText;
    });
  }, [documents, selectedCategory, selectedFileType, searchQuery]);

  // Counts by category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: documents.length };
    for (const d of documents) {
      counts[d.category] = (counts[d.category] || 0) + 1;
    }
    return counts;
  }, [documents]);

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-24">
      {/* Header Banner - Lanna Midnight Slate */}
      <section className="bg-[#0B132B] text-white pt-16 pb-14 px-4 text-center border-b-4 border-primary">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center justify-center gap-1.5 text-xs text-slate-300 mb-4 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">หน้าหลัก</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/eservice/staff" className="hover:text-white transition-colors">บริการสำหรับบุคลากร</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-amber-300 font-semibold">แบบฟอร์มคำร้องและเอกสาร</span>
          </nav>

          <span className="inline-block px-3.5 py-1 bg-white/10 text-amber-300 rounded-sm text-xs font-mono font-semibold uppercase tracking-wider mb-3 border border-white/20">
            Faculty of Social Sciences Staff Official Forms
          </span>

          <h1 className="text-3xl md:text-5xl font-bold font-heading mb-3 tracking-tight">
            คลังแบบฟอร์มคำร้องสำหรับบุคลากร
          </h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            ศูนย์รวมดาวน์โหลดแบบฟอร์มขออนุมัติไปราชการ ใบเบิกค่าใช้จ่าย ใบลา และคำร้องงานวิชาการ คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
          </p>

          {/* Search Box in Hero */}
          <div className="mt-8 max-w-2xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหาชื่อแบบฟอร์ม เช่น ไปราชการ, ใบเบิก, ใบลา, โครงการวิจัย, เบิกพัสดุ..."
                className="w-full pl-12 pr-10 py-3.5 bg-white text-slate-800 rounded-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm md:text-base transition-colors placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 text-xs bg-slate-200 hover:bg-slate-300 text-slate-600 rounded-sm w-6 h-6 flex items-center justify-center transition-colors cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {searchQuery && (
              <p className="text-xs text-slate-300 text-left mt-2 pl-1">
                พบผลการค้นหา {filteredDocuments.length} แบบฟอร์ม
              </p>
            )}
          </div>
        </motion.div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Category Tabs */}
        <div className="bg-white rounded-sm border border-border p-2 overflow-x-auto scrollbar-none flex gap-2">
          {STAFF_FORM_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0B132B] text-white'
                    : 'text-slate-600 hover:text-[#0B132B] hover:bg-slate-100'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-sm font-mono font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Header & File Type Filter */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/eservice/staff"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-primary bg-white border border-border px-3.5 py-2 rounded-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>กลับสู่หน้าบริการบุคลากร</span>
            </Link>

            <span className="text-sm text-slate-500">
              แสดง <strong className="text-[#0B132B]">{filteredDocuments.length}</strong> จากทั้งหมด {documents.length} แบบฟอร์ม
            </span>
          </div>

          {/* File Type Filter Pills */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">ชนิดไฟล์:</span>
            {['ALL', 'PDF', 'DOCX'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedFileType(type)}
                className={`px-3 py-1 rounded-sm text-xs font-semibold transition-colors border cursor-pointer ${
                  selectedFileType === type
                    ? 'bg-[#0B132B] text-white border-[#0B132B]'
                    : 'bg-white text-slate-600 border-border hover:bg-slate-100'
                }`}
              >
                {type === 'ALL' ? 'ทั้งหมด' : type}
              </button>
            ))}
          </div>
        </div>

        {/* Documents Grid (2-Column Layout for full title readability) */}
        <div className="mt-6">
          {filteredDocuments.length === 0 ? (
            <div className="bg-white rounded-sm border border-border p-12 text-center text-slate-500">
              <FileText className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="text-base font-semibold text-[#0B132B]">ไม่พบแบบฟอร์มคำร้องที่ตรงกับคำค้นหา</p>
              <p className="text-sm text-slate-400 mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่ &ldquo;ทั้งหมด&rdquo;</p>
              <button
                onClick={() => {
                  setSelectedCategory('ALL');
                  setSelectedFileType('ALL');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-[#0B132B] text-white rounded-sm text-xs font-semibold hover:bg-primary transition-colors cursor-pointer"
              >
                ล้างตัวกรองทั้งหมด
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <AnimatePresence mode="popLayout">
              {filteredDocuments.map((doc, idx) => {
                const isPdf = doc.fileType === 'PDF';
                const isDocx = doc.fileType === 'DOCX';

                return (
                  <motion.div
                    key={doc.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.24, delay: Math.min(idx * 0.03, 0.2) }}
                    className="bg-white rounded-sm p-5 border border-border hover:border-primary transition-colors flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-sm text-white ${
                            isPdf ? 'bg-rose-600' : isDocx ? 'bg-teal-700' : 'bg-slate-700'
                          }`}
                        >
                          {doc.fileType}
                        </span>

                        <span className="text-[11px] font-medium px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-sm border border-border">
                          {doc.category}
                        </span>
                      </div>

                      {/* Document Title (Comfortable multi-line reading) */}
                      <h3 className="text-base font-bold text-[#0B132B] group-hover:text-primary transition-colors line-clamp-2 mb-3 leading-snug">
                        {doc.title}
                      </h3>
                    </div>

                    {/* Bottom Metadata & Download Button */}
                    <div className="pt-4 border-t border-border flex items-center justify-between mt-auto">
                      <span className="text-xs text-slate-500">
                        {doc.fileSize ? `ขนาด: ${doc.fileSize}` : 'แบบฟอร์มทางการ'}
                      </span>

                      <a
                        href={doc.fileUrl}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0B132B] hover:bg-primary text-white text-xs font-semibold rounded-sm transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>ดาวน์โหลด</span>
                      </a>
                    </div>
                  </motion.div>
                );
              })}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Instructions & Guidelines Box */}
        <section className="mt-14 bg-white rounded-sm p-6 sm:p-8 border border-border border-t-4 border-t-[#0B132B]">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-sm bg-[#0B132B] text-amber-400 flex items-center justify-center font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-bold text-[#0B132B] font-heading">ขั้นตอนการยื่นเอกสารของบุคลากร</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            <div className="p-4 rounded-sm bg-slate-50 border border-border">
              <span className="text-xs font-mono font-bold text-primary px-2 py-0.5 bg-white rounded-sm border border-border inline-block mb-2">
                ขั้นตอนที่ 1
              </span>
              <h4 className="font-bold text-sm text-[#0B132B] mb-1">ดาวน์โหลดและจัดทำเอกสาร</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                ดาวน์โหลดแบบฟอร์มคำขอ (.docx หรือ .pdf) กรอกรายละเอียด วัตถุประสงค์ และงบประมาณให้ครบถ้วน
              </p>
            </div>

            <div className="p-4 rounded-sm bg-slate-50 border border-border">
              <span className="text-xs font-mono font-bold text-primary px-2 py-0.5 bg-white rounded-sm border border-border inline-block mb-2">
                ขั้นตอนที่ 2
              </span>
              <h4 className="font-bold text-sm text-[#0B132B] mb-1">เสนอผู้บังคับบัญชาลงนาม</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                เสนอประธานหลักสูตร / หัวหน้าฝ่าย เพื่อให้ความเห็นชอบก่อนเสนอคณบดีพิจารณาอนุมัติ
              </p>
            </div>

            <div className="p-4 rounded-sm bg-slate-50 border border-border">
              <span className="text-xs font-mono font-bold text-primary px-2 py-0.5 bg-white rounded-sm border border-border inline-block mb-2">
                ขั้นตอนที่ 3
              </span>
              <h4 className="font-bold text-sm text-[#0B132B] mb-1">ส่งงานสารบรรณ / e-Office</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                นำส่งงานสารบรรณ คณะสังคมศาสตร์ อาคาร 4 ชั้น 1 หรือแนบส่งผ่านระบบ e-Office ตามระเบียบราชการ
              </p>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 gap-2">
            <span>สำนักงานคณบดี คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย</span>
            <span>ฝ่ายบริหารทั่วไปและสารบรรณ: โทร. 0-5377-6000 ต่อ 1214 (จันทร์ - ศุกร์ 08:30 - 16:30 น.)</span>
          </div>
        </section>
      </div>
    </main>
  );
}
