import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Calendar, ArrowRight, X } from 'lucide-react';
import { format } from 'date-fns';
import { th } from 'date-fns/locale';
import { getApiBaseUrl, getAssetUrl } from '@/lib/api-config';

export const metadata: Metadata = {
    title: 'แหล่งเรียนรู้ทางวัฒนธรรม | ศูนย์เชียงรายศึกษา',
    description: 'รวมแหล่งเรียนรู้ทางวัฒนธรรมในเชียงราย พิพิธภัณฑ์ วัด โบราณสถาน ชุมชนท่องเที่ยว ศูนย์เชียงรายศึกษา คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
    alternates: {
        canonical: '/chiang-rai-studies/learning-sites',
    },
    openGraph: { title: 'แหล่งเรียนรู้ทางวัฒนธรรม | ศูนย์เชียงรายศึกษา', url: '/chiang-rai-studies/learning-sites' },
    twitter: {
        card: 'summary_large_image',
        title: 'แหล่งเรียนรู้ทางวัฒนธรรม | ศูนย์เชียงรายศึกษา',
        description: 'รวมแหล่งเรียนรู้ทางวัฒนธรรมในเชียงราย พิพิธภัณฑ์ วัด โบราณสถาน ชุมชนท่องเที่ยว ศูนย์เชียงรายศึกษา คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย',
    },
};

const API_URL = getApiBaseUrl();

interface LearningSite {
    id: string;
    title: string;
    slug: string;
    description: string | null;
    content?: string;
    thumbnailUrl: string | null;
    author: string | null;
    publishedAt: string | null;
    tags: string[];
}

async function getLearningSites(): Promise<LearningSite[]> {
    try {
        const res = await fetch(`${API_URL}/api/chiang-rai/learning-sites`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        const sites = data.data || [];
        return sites;
    } catch (error) {
        console.error('Error fetching learning sites:', error);
        return [];
    }
}

export default async function LearningSitesPage({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
    const { tag: activeTag } = await searchParams;
    const allSites = await getLearningSites();
    const learningSites = activeTag
        ? allSites.filter(s => s.tags?.some(t => t.toLowerCase() === activeTag.toLowerCase()))
        : allSites;

    return (
        <div className="min-h-screen bg-[#FAF5FF] pb-20 font-kanit">
            {/* Header */}
            <div className="bg-[#2e1065] text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px]"></div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-orange-600/20 text-orange-400 text-[10px] font-bold tracking-widest uppercase mb-4 border border-orange-500/30 shadow-lg">
                        Cultural Learning Sites
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 drop-shadow-md">แหล่งเรียนรู้ทางวัฒนธรรม</h1>
                    <p className="text-purple-200/70 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                        บทความและข้อมูลเกี่ยวกับแหล่งเรียนรู้ทางวัฒนธรรมในเชียงราย
                        <br className="hidden md:block" />
                        พิพิธภัณฑ์ วัด โบราณสถาน และชุมชนท่องเที่ยว
                    </p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#FAF5FF] to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 py-16">
                {/* Active tag filter */}
                {activeTag && (
                    <div className="flex items-center justify-center gap-3 mb-10">
                        <span className="text-sm text-stone-500">กรองตามคำสำคัญ:</span>
                        <span className="inline-flex items-center gap-1.5 bg-purple-100 text-purple-800 px-4 py-1.5 rounded-sm text-sm font-semibold border border-purple-200">
                            #{activeTag}
                            <Link href="/chiang-rai-studies/learning-sites" className="ml-1 p-0.5 rounded-sm hover:bg-purple-200 transition">
                                <X size={14} />
                            </Link>
                        </span>
                        <span className="text-xs text-stone-400">({learningSites.length} รายการ)</span>
                    </div>
                )}

                {learningSites.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 max-w-6xl mx-auto">
                        {learningSites.map((site) => (
                            <article
                                key={site.id}
                                className="bg-white rounded-sm p-5 sm:p-6 shadow-sm border border-purple-100/80 hover:shadow-md hover:border-orange-300 transition-all duration-300 flex flex-col sm:flex-row gap-6 group"
                            >
                                {/* Thumbnail */}
                                <Link
                                    href={`/chiang-rai-studies/learning-sites/${site.slug}`}
                                    className="w-full sm:w-44 h-48 sm:h-auto sm:min-h-[176px] bg-stone-100 rounded-sm overflow-hidden flex-shrink-0 relative block"
                                >
                                    {site.thumbnailUrl ? (
                                        <Image
                                            src={getAssetUrl(site.thumbnailUrl)}
                                            alt={site.title}
                                            fill
                                            unoptimized
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            sizes="(max-width: 640px) 100vw, 180px"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-stone-300">
                                            <BookOpen size={36} />
                                        </div>
                                    )}
                                    {site.tags && site.tags.length > 0 && (
                                        <span className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm text-[#2e1065] text-[10px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider border border-purple-100 shadow-sm">
                                            {site.tags[0]}
                                        </span>
                                    )}
                                </Link>

                                {/* Content */}
                                <div className="flex-1 min-w-0 flex flex-col">
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2.5 text-xs text-stone-500">
                                        {site.publishedAt && (
                                            <span className="inline-flex items-center gap-1.5">
                                                <Calendar size={12} className="text-orange-500 shrink-0" />
                                                {format(new Date(site.publishedAt), 'd MMM yyyy', { locale: th })}
                                            </span>
                                        )}
                                        {site.publishedAt && site.author && (
                                            <span className="text-stone-300">•</span>
                                        )}
                                        {site.author && (
                                            <span className="inline-flex items-center gap-1.5 truncate max-w-[180px]">
                                                <BookOpen size={12} className="text-[#702963] shrink-0" />
                                                <span className="truncate">{site.author}</span>
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="text-lg sm:text-xl font-bold text-[#2e1065] mb-2 line-clamp-2 leading-snug group-hover:text-orange-600 transition-colors">
                                        <Link href={`/chiang-rai-studies/learning-sites/${site.slug}`}>
                                            {site.title}
                                        </Link>
                                    </h3>

                                    <p className="text-stone-500 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow">
                                        {site.description || 'ไม่มีคำอธิบาย'}
                                    </p>

                                    <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between">
                                        <Link
                                            href={`/chiang-rai-studies/learning-sites/${site.slug}`}
                                            className="inline-flex items-center gap-1.5 text-[#2e1065] font-bold text-sm hover:text-orange-600 transition-colors"
                                        >
                                            อ่านบทความ
                                            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32 bg-white rounded-sm border-2 border-dashed border-stone-200 max-w-4xl mx-auto px-10">
                        <div className="w-24 h-24 bg-stone-50 rounded-sm flex items-center justify-center mx-auto mb-8 shadow-inner border border-stone-100">
                            <BookOpen className="text-stone-300" size={48} />
                        </div>
                        <h3 className="text-2xl font-bold text-[#2e1065] mb-4">ยังไม่มีข้อมูลแหล่งเรียนรู้</h3>
                        <p className="text-stone-400 font-light text-lg mb-8 max-w-md mx-auto italic">
                            "ติดตามบทความและสาระน่ารู้เกี่ยวกับแหล่งเรียนรู้ทางวัฒนธรรมจากศูนย์เชียงรายศึกษาได้ที่นี่ เร็วๆ นี้"
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
