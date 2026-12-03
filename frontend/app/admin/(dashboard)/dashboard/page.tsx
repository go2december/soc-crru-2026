'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
    Users,
    Newspaper,
    FlaskConical,
    GraduationCap,
    ShieldCheck,
    Plus,
    PenTool,
    ExternalLink,
    LayoutTemplate
} from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { hasModulePermission, type PermissionsMap } from '@/lib/permissions';

interface User {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
    roles: string[];
    permissions?: PermissionsMap;
    lastLoginAt: string;
}

interface Stats {
    totalStaff: number;
    totalNews: number;
    totalResearch: number;
    totalPrograms: number;
    totalUsers: number;
}

export default function AdminDashboardPage() {
    const [user, setUser] = useState<User | null>(null);
    const [stats, setStats] = useState<Stats>({ totalStaff: 0, totalNews: 0, totalResearch: 0, totalPrograms: 0, totalUsers: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';

            try {
                // Fetch user profile
                let canReadAdminNews = false;
                const profileRes = await fetch(`${apiUrl}/api/auth/profile`, {
                    credentials: 'include',
                });
                if (profileRes.ok) {
                    const profileData = await profileRes.json();
                    setUser(profileData);
                    canReadAdminNews = hasModulePermission(profileData, 'news', 'canRead');
                }

                // Fetch stats in parallel
                const newsUrl = canReadAdminNews ? `${apiUrl}/api/news/admin/all?limit=1` : `${apiUrl}/api/news?limit=1`;
                const [staffRes, newsRes, researchRes, programsRes] = await Promise.all([
                    fetch(`${apiUrl}/api/staff`),
                    fetch(newsUrl, { credentials: 'include' }),
                    fetch(`${apiUrl}/api/research/stats`),
                    fetch(`${apiUrl}/api/programs`),
                ]);

                if (staffRes.ok) {
                    const staffJson = await staffRes.json();
                    setStats(prev => ({ ...prev, totalStaff: staffJson.meta?.total || staffJson.data?.length || 0 }));
                }

                if (newsRes.ok) {
                    const newsJson = await newsRes.json();
                    setStats(prev => ({ ...prev, totalNews: newsJson.meta?.total || newsJson.total || newsJson.data?.length || 0 }));
                }

                if (researchRes.ok) {
                    const researchJson = await researchRes.json();
                    setStats(prev => ({ ...prev, totalResearch: researchJson.total || 0 }));
                }

                if (programsRes.ok) {
                    const programsJson = await programsRes.json();
                    setStats(prev => ({ ...prev, totalPrograms: programsJson.meta?.total || programsJson.data?.length || programsJson.length || 0 }));
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const getPrimaryRole = (roles: string[] | undefined) => {
        if (!roles || roles.length === 0) return 'GUEST';
        if (roles.includes('ADMIN')) return 'ADMIN';
        if (roles.includes('EDITOR')) return 'EDITOR';
        if (roles.includes('STAFF')) return 'STAFF';
        return 'GUEST';
    };

    const getRoleLabel = (role: string) => {
        switch (role) {
            case 'ADMIN': return 'ผู้ดูแลระบบ';
            case 'EDITOR': return 'บรรณาธิการ';
            case 'STAFF': return 'บุคลากร';
            default: return 'ผู้เยี่ยมชม';
        }
    };


    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                    <span className="text-muted-foreground animate-pulse">กำลังโหลดข้อมูล...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Welcome Header */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-xl">
                <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
                    <div className="shrink-0">
                        {user?.avatar ? (
                            <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-full border-4 border-white/10 shadow-inner" />
                        ) : (
                            <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center text-3xl font-bold border-4 border-white/10 backdrop-blur-sm">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                        )}
                    </div>
                    <div className="text-center md:text-left space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight">สวัสดี, {user?.name || 'ผู้ใช้'}</h1>
                        <p className="text-slate-300 max-w-xl">
                            ยินดีต้อนรับสู่ระบบจัดการเว็บไซต์คณะสังคมศาสตร์ - พื้นที่สำหรับการจัดการข้อมูลและเนื้อหาอย่างมีประสิทธิภาพ
                        </p>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                            <div className="px-3 py-1 rounded-full bg-primary/20 text-primary-foreground border border-primary/20 text-sm font-medium flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4" />
                                {getRoleLabel(getPrimaryRole(user?.roles))}
                            </div>
                            <span className="text-sm text-slate-400 font-mono">{user?.email}</span>
                        </div>
                    </div>
                </div>
                {/* Decorative Background */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">บุคลากรทั้งหมด</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalStaff}</div>
                        <p className="text-xs text-muted-foreground">รายการในระบบ</p>
                    </CardContent>
                </Card>
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">ข่าวสาร</CardTitle>
                        <Newspaper className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalNews}</div>
                        <p className="text-xs text-muted-foreground">บทความเผยแพร่</p>
                    </CardContent>
                </Card>
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">งานวิจัย</CardTitle>
                        <FlaskConical className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalResearch}</div>
                        <p className="text-xs text-muted-foreground">โครงการวิจัยทั้งหมด</p>
                    </CardContent>
                </Card>
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">หลักสูตร</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.totalPrograms}</div>
                        <p className="text-xs text-muted-foreground">เปิดสอนปัจจุบัน</p>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions & Permissions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visual Quick Actions */}
                <Card className="col-span-1 lg:col-span-2 shadow-sm border-slate-200 dark:border-slate-800">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            🚀 การจัดการด่วน
                        </CardTitle>
                        <CardDescription>ทางลัดสำหรับเข้าถึงฟังก์ชันที่ใช้งานบ่อย</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {hasModulePermission(user, 'staff', 'canRead') && (
                                <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-primary/5 hover:border-primary/30 group" asChild>
                                    <Link href="/admin/staff">
                                        <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                                            <Plus className="w-5 h-5 text-primary" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold text-foreground">บุคลากร</div>
                                            <div className="text-xs text-muted-foreground">จัดการข้อมูลอาจารย์/จนท.</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}

                            {hasModulePermission(user, 'news', 'canRead') && (
                                <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-orange-500/5 hover:border-orange-500/30 group" asChild>
                                    <Link href="/admin/news">
                                        <div className="bg-orange-500/10 p-2 rounded-lg group-hover:bg-orange-500/20 transition-colors">
                                            <PenTool className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold text-foreground">ข่าวสาร</div>
                                            <div className="text-xs text-muted-foreground">ประชาสัมพันธ์กิจกรรม</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}

                            {hasModulePermission(user, 'programs', 'canRead') && (
                                <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-blue-500/5 hover:border-blue-500/30 group" asChild>
                                    <Link href="/admin/programs">
                                        <div className="bg-blue-500/10 p-2 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                                            <LayoutTemplate className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold text-foreground">หลักสูตร</div>
                                            <div className="text-xs text-muted-foreground">แก้ไขข้อมูลรายวิชา</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}

                            {hasModulePermission(user, 'research', 'canRead') && (
                                <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-violet-500/5 hover:border-violet-500/30 group" asChild>
                                    <Link href="/admin/research">
                                        <div className="bg-violet-500/10 p-2 rounded-lg group-hover:bg-violet-500/20 transition-colors">
                                            <FlaskConical className="w-5 h-5 text-violet-600" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold text-foreground">งานวิจัย</div>
                                            <div className="text-xs text-muted-foreground">โครงการ ทีมวิจัย และผลผลิต</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}

                            {hasModulePermission(user, 'users', 'canRead') && (
                                <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-emerald-500/5 hover:border-emerald-500/30 group" asChild>
                                    <Link href="/admin/users">
                                        <div className="bg-emerald-500/10 p-2 rounded-lg group-hover:bg-emerald-500/20 transition-colors">
                                            <ShieldCheck className="w-5 h-5 text-emerald-600" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold text-foreground">จัดการผู้ใช้และสิทธิ์</div>
                                            <div className="text-xs text-muted-foreground">กำหนด Role และ Audit Logs</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}

                            {hasModulePermission(user, 'chiang_rai', 'canRead') && (
                                <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-orange-500/5 hover:border-orange-500/30 group" asChild>
                                    <Link href="/chiang-rai-studies/admin">
                                        <div className="bg-orange-500/10 p-2 rounded-lg group-hover:bg-orange-500/20 transition-colors">
                                            <LayoutTemplate className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-semibold text-foreground">ศูนย์เชียงรายศึกษา</div>
                                            <div className="text-xs text-muted-foreground">จัดการคลังข้อมูลและบทความ</div>
                                        </div>
                                    </Link>
                                </Button>
                            )}

                            <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-primary/5 hover:border-primary/30 group" asChild>
                                <Link href="/admin/profile">
                                    <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
                                        <Users className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-semibold text-foreground">โปรไฟล์ของฉัน</div>
                                        <div className="text-xs text-muted-foreground">ตรวจสอบบัญชีและสิทธิ์</div>
                                    </div>
                                </Link>
                            </Button>

                            <Button variant="outline" className="h-auto py-4 justify-start gap-4 hover:bg-slate-500/5 hover:border-slate-500/30 group" asChild>
                                <a href="/" target="_blank">
                                    <div className="bg-slate-500/10 p-2 rounded-lg group-hover:bg-slate-500/20 transition-colors">
                                        <ExternalLink className="w-5 h-5 text-slate-600" />
                                    </div>
                                    <div className="text-left">
                                        <div className="font-semibold text-foreground">ดูหน้าเว็บไซต์</div>
                                        <div className="text-xs text-muted-foreground">Preview หน้าเว็บจริง</div>
                                    </div>
                                </a>
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Permission Status */}
                <Card className="col-span-1 shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-base">📋 สิทธิ์การใช้งาน</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                                <span className="text-sm font-medium">จัดการเนื้อหา (ข่าว/หลักสูตร/วิจัย)</span>
                                {(hasModulePermission(user, 'news', ['canCreate', 'canUpdate']) ||
                                    hasModulePermission(user, 'programs', ['canCreate', 'canUpdate']) ||
                                    hasModulePermission(user, 'research', ['canCreate', 'canUpdate']))
                                    ? <span className="text-xs bg-green-500/15 text-green-600 px-2 py-0.5 rounded-full font-medium">อนุญาต</span>
                                    : <span className="text-xs bg-red-500/15 text-red-600 px-2 py-0.5 rounded-full font-medium">ไม่อนุญาต</span>
                                }
                            </div>
                            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                                <span className="text-sm font-medium">อนุมัติเผยแพร่ / รับสมัคร</span>
                                {(hasModulePermission(user, 'news', 'canApprove') ||
                                    hasModulePermission(user, 'admissions', 'canUpdate'))
                                    ? <span className="text-xs bg-green-500/15 text-green-600 px-2 py-0.5 rounded-full font-medium">อนุญาต</span>
                                    : <span className="text-xs bg-red-500/15 text-red-600 px-2 py-0.5 rounded-full font-medium">จำกัดสิทธิ์</span>
                                }
                            </div>
                            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/40">
                                <span className="text-sm font-medium">จัดการผู้ใช้และสังกัด</span>
                                {(hasModulePermission(user, 'users', 'canRead') ||
                                    hasModulePermission(user, 'departments', ['canCreate', 'canUpdate', 'canDelete']))
                                    ? <span className="text-xs bg-green-500/15 text-green-600 px-2 py-0.5 rounded-full font-medium">อนุญาต</span>
                                    : <span className="text-xs bg-red-500/15 text-red-600 px-2 py-0.5 rounded-full font-medium">ไม่อนุญาต</span>
                                }
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-border">
                            <p className="text-xs text-muted-foreground text-center">
                                * หากต้องการขอสิทธิ์เพิ่ม กรุณาติดต่อผู้ดูแลระบบสูงสุด
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
