'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Calendar as CalendarIcon,
  Clock,
  BookOpen,
  FileCheck2,
} from 'lucide-react';
import Breadcrumb from '@/components/Breadcrumb';
import { Badge } from '@/components/ui/badge';

interface CalendarHeroProps {
  totalEventsCount: number;
  examEventsCount: number;
  meetingEventsCount: number;
  trainingEventsCount: number;
}

export default function CalendarHero({
  totalEventsCount,
  examEventsCount,
  meetingEventsCount,
  trainingEventsCount,
}: CalendarHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  const statItems = [
    {
      label: 'กำหนดการและกิจกรรมทั้งหมด',
      value: totalEventsCount,
      suffix: ' รายการ',
      icon: CalendarIcon,
      desc: 'ซิงค์สดจาก Google Calendar คณะ',
    },
    {
      label: 'การสอบ / วัดผลการศึกษา',
      value: examEventsCount,
      suffix: ' กำหนดการ',
      icon: FileCheck2,
      desc: 'สอบกลางภาค ปลายภาค และประเมินผล',
    },
    {
      label: 'การประชุม & กิจการคณะ',
      value: meetingEventsCount,
      suffix: ' รายการ',
      icon: Clock,
      desc: 'ประชุมกรรมการประจำคณะและสาขาวิชา',
    },
    {
      label: 'อบรม สัมมนา & โครงการ',
      value: trainingEventsCount,
      suffix: ' กิจกรรม',
      icon: BookOpen,
      desc: 'พัฒนาทักษะวิชาการและบริการสังคม',
    },
  ];

  return (
    <section className="bg-[#0B132B] text-white pt-16 sm:pt-20 pb-16 border-b-4 border-primary">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'หน้าหลัก', href: '/' },
              { label: 'ปฏิทินวิชาการและกิจกรรม' },
            ]}
          />
        </div>

        <div className="max-w-4xl">
          {/* Eyebrow Label */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-2 mb-4"
          >
            <Badge
              variant="outline"
              className="px-3 py-1 rounded-sm border-amber-500/40 bg-amber-500/10 text-amber-300 text-xs font-mono font-medium tracking-wide uppercase"
            >
              Academic &amp; Event Calendar
            </Badge>
            <span className="text-xs text-slate-400 hidden sm:inline">
              | กำหนดการทางวิชาการ กิจกรรม และวันสอบ
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight leading-tight text-white mb-5"
          >
            ปฏิทินวิชาการและกิจกรรม <br className="hidden sm:inline" />
            <span className="text-amber-300">
              ติดตามทุกกำหนดการสำคัญอย่างแม่นยำและเป็นปัจจุบัน
            </span>
          </motion.h1>

          {/* Lead Paragraph */}
          <motion.p
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg leading-relaxed font-light max-w-3xl mb-8"
          >
            ศูนย์รวมปฏิทินการศึกษา กำหนดการลงทะเบียน วันสอบกลางภาค-ปลายภาค การประชุม
            และการจัดกิจกรรมทางวิชาการ คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
            ซิงค์ข้อมูลสดแบบสองทิศทางจากระบบปฏิทินทางการ (Google Calendar)
          </motion.p>
        </div>

        {/* Quick Stats Ribbon */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 pt-8 border-t border-slate-800/90 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {statItems.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-sm bg-white/[0.04] border border-white/15 relative group hover:border-amber-400/50 transition-colors"
              >
                <div className="flex items-center gap-2 text-amber-400/90 mb-2">
                  <Icon className="w-4 h-4" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {stat.value}
                  <span className="text-xs sm:text-sm font-normal text-slate-400 ml-1">
                    {stat.suffix}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 font-light line-clamp-1">
                  {stat.desc}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
