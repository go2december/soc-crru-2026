import React from 'react';
import Breadcrumb, { BreadcrumbItem } from '@/components/Breadcrumb';
import { MotionHero } from '@/components/MotionReveal';

interface PageMastheadProps {
  /** Breadcrumb trail items (Home is added automatically by Breadcrumb). */
  breadcrumbItems: BreadcrumbItem[];
  /** Uppercase eyebrow label displayed above the main H1. */
  eyebrow: string;
  /** Optional icon rendered inside the eyebrow badge. */
  eyebrowIcon?: React.ReactNode;
  /** Main page title (H1). */
  title: string;
  /** Concise subtitle or lead paragraph. */
  description: string;
  /** Optional right-column (4-col) metadata or quick-stats slot. */
  rightSlot?: React.ReactNode;
  /** Optional action buttons rendered below the description. */
  actions?: React.ReactNode;
}

/**
 * Shared Editorial Lanna Modernist Masthead (#0B132B + border-b-4 #C2410C)
 * with 8:4 responsive grid and MotionHero entrance.
 */
export default function PageMasthead({
  breadcrumbItems,
  eyebrow,
  eyebrowIcon,
  title,
  description,
  rightSlot,
  actions,
}: PageMastheadProps) {
  return (
    <section className="bg-[#0B132B] text-white border-b-4 border-[#C2410C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <MotionHero>
          <div className="mb-6">
            <Breadcrumb
              items={breadcrumbItems}
              className="text-slate-300 [&_a]:text-slate-300 [&_a:hover]:text-white [&_svg]:text-slate-400"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className={rightSlot ? 'lg:col-span-8' : 'lg:col-span-12'}>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-widest text-amber-300 mb-4">
                {eyebrowIcon}
                <span>{eyebrow}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-heading text-white leading-tight">
                {title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-body">
                {description}
              </p>
              {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
            </div>

            {rightSlot && <div className="lg:col-span-4">{rightSlot}</div>}
          </div>
        </MotionHero>
      </div>
    </section>
  );
}
