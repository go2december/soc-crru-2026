'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    Mail,
    ShieldCheck,
    Building2,
    Clock,
    Calendar,
    LogOut,
    KeyRound,
    CheckCircle2,
    XCircle,
    AlertCircle,
    RefreshCw,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { StaffSelfProfileCard } from './components/StaffSelfProfileCard';

interface UserProfile {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
    roles: string[];
    departmentId: number | null;
    isActive: boolean;
    lastLoginAt: string | null;
    createdAt: string | null;
}

interface Department {
    id: number;
    nameTh: string;
    nameEn?: string | null;
}

const ROLE_META: Record<string, { label: string; description: string }> = {
    ADMIN: {
        label: 'ผู้ดูแลระบบ (Admin)',
        description: 'เข้าถึงและจัดการทุกโมดูล ตั้งค่าเว็บไซต์ จัดการผู้ใช้และสิทธิ์',
    },
    EDITOR: {
        label: 'บรรณาธิการ (Editor)',
        description: 'จัดการเนื้อหา ข่าวสาร หลักสูตร งานวิจัย และตรวจสอบอนุมัติรายการ',
    },
    STAFF: {
        label: 'บุคลากร (Staff)',
        description: 'เข้าถึงแดชบอร์ดและส่งข้อมูลตามสิทธิ์ที่ได้รับมอบหมาย',
    },
    GUEST: {
        label: 'ผู้เยี่ยมชม (Guest)',
        description: 'สิทธิ์อ่านข้อมูลพื้นฐานในระบบ',
    },
};

function formatDateTime(value: string | null): string {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return date.toLocaleString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

async function fetchProfileData(): Promise<{ userData: UserProfile; matchedDept: Department | null }> {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
    const res = await fetch(`${apiUrl}/api/auth/profile`, {
        credentials: 'include',
    });
    if (!res.ok) {
        throw new Error('ไม่สามารถโหลดข้อมูลโปรไฟล์ได้');
    }
    const userData: UserProfile = await res.json();

    let matchedDept: Department | null = null;
    if (userData.departmentId) {
        const deptRes = await fetch(`${apiUrl}/api/departments`);
        if (deptRes.ok) {
            const depts: Department[] = await deptRes.json();
            matchedDept = depts.find((d) => d.id === userData.departmentId) || null;
        }
    }

    return { userData, matchedDept };
}

export default function AdminProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [department, setDepartment] = useState<Department | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [loggingOut, setLoggingOut] = useState(false);

    const handleRetry = () => {
        setLoading(true);
        setError(null);
        fetchProfileData()
            .then(({ userData, matchedDept }) => {
                setProfile(userData);
                setDepartment(matchedDept);
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการโหลดข้อมูล');
            })
            .finally(() => {
                setLoading(false);
            });
    };

    useEffect(() => {
        let cancelled = false;
        fetchProfileData()
            .then(({ userData, matchedDept }) => {
                if (cancelled) return;
                setProfile(userData);
                setDepartment(matchedDept);
                setError(null);
            })
            .catch((err: unknown) => {
                if (cancelled) return;
                setError(err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการโหลดข้อมูล');
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    const handleLogout = async () => {
        setLoggingOut(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
        try {
            await fetch(`${apiUrl}/api/auth/logout`, {
                method: 'POST',
                credentials: 'include',
            });
        } catch {
            // Ignore network errors during logout
        } finally {
            localStorage.removeItem('admin_token');
            router.push('/admin/login');
        }
    };

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <Skeleton className="h-8 w-48 rounded-sm" />
                        <Skeleton className="h-4 w-72 rounded-sm" />
                    </div>
                    <Skeleton className="h-9 w-32 rounded-sm" />
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    <Skeleton className="h-64 rounded-sm" />
                    <Skeleton className="h-64 md:col-span-2 rounded-sm" />
                </div>
            </div>
        );
    }

    if (error || !profile) {
        return (
            <Card className="rounded-sm border-destructive/40">
                <CardContent className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                    <AlertCircle className="h-10 w-10 text-destructive" />
                    <div className="space-y-1">
                        <p className="font-semibold text-foreground">ไม่สามารถแสดงข้อมูลโปรไฟล์ได้</p>
                        <p className="text-sm text-muted-foreground">{error || 'ไม่พบข้อมูลผู้ใช้งาน'}</p>
                    </div>
                    <Button variant="outline" className="rounded-sm gap-2" onClick={handleRetry}>
                        <RefreshCw className="h-4 w-4" />
                        ลองใหม่อีกครั้ง
                    </Button>
                </CardContent>
            </Card>
        );
    }

    const roles = profile.roles?.length ? profile.roles : ['GUEST'];
    const isAdmin = roles.includes('ADMIN');

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">โปรไฟล์ผู้ใช้งาน</h1>
                    <p className="text-sm text-muted-foreground">
                        ข้อมูลบัญชีและสิทธิ์การเข้าใช้งานระบบจัดการเว็บไซต์คณะสังคมศาสตร์
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    {isAdmin && (
                        <Button asChild variant="outline" className="rounded-sm">
                            <Link href="/admin/users">จัดการผู้ใช้และสิทธิ์</Link>
                        </Button>
                    )}
                    <Button
                        variant="destructive"
                        className="rounded-sm gap-2"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        <LogOut className="h-4 w-4" />
                        {loggingOut ? 'กำลังออกจากระบบ...' : 'ออกจากระบบ'}
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Identity Summary */}
                <Card className="rounded-sm">
                    <CardContent className="flex flex-col items-center pt-6 text-center">
                        {profile.avatar ? (
                            <Image
                                src={profile.avatar}
                                alt={profile.name}
                                width={96}
                                height={96}
                                unoptimized
                                className="h-24 w-24 rounded-full object-cover ring-2 ring-border shadow-sm"
                            />
                        ) : (
                            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-foreground ring-2 ring-border shadow-sm">
                                {profile.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                        )}

                        <h2 className="mt-4 text-lg font-semibold text-foreground">{profile.name}</h2>
                        <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground break-all">
                            <Mail className="h-3.5 w-3.5 shrink-0" />
                            {profile.email}
                        </p>

                        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                            {roles.map((role) => (
                                <Badge key={role} variant="secondary" className="rounded-sm gap-1">
                                    <ShieldCheck className="h-3 w-3 text-primary" />
                                    {ROLE_META[role]?.label || role}
                                </Badge>
                            ))}
                        </div>

                        <div className="mt-4 pt-4 border-t border-border w-full flex items-center justify-center gap-2 text-xs">
                            {profile.isActive ? (
                                <span className="inline-flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                                    <CheckCircle2 className="h-3.5 w-3.5" />
                                    สถานะบัญชี: ใช้งานปกติ
                                </span>
                            ) : (
                                <span className="inline-flex items-center gap-1 font-medium text-destructive">
                                    <XCircle className="h-3.5 w-3.5" />
                                    สถานะบัญชี: ถูกระงับการใช้งาน
                                </span>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Account & Access Details */}
                <Card className="rounded-sm md:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-lg">รายละเอียดบัญชีและสิทธิ์การใช้งาน</CardTitle>
                        <CardDescription>
                            ข้อมูลโปรไฟล์เชื่อมต่อจากบัญชี Google Workspace ของมหาวิทยาลัย (ไม่สามารถแก้ไขชื่อหรืออีเมลโดยตรง)
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-sm border border-border bg-muted/30 p-3.5">
                                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <Building2 className="h-3.5 w-3.5" />
                                    สังกัด / สาขาวิชา
                                </div>
                                <p className="mt-1.5 text-sm font-medium text-foreground">
                                    {department ? department.nameTh : 'ยังไม่ระบุสังกัด'}
                                </p>
                                {department?.nameEn && (
                                    <p className="text-xs text-muted-foreground">{department.nameEn}</p>
                                )}
                            </div>

                            <div className="rounded-sm border border-border bg-muted/30 p-3.5">
                                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <KeyRound className="h-3.5 w-3.5" />
                                    รหัสอ้างอิงผู้ใช้ (User ID)
                                </div>
                                <p className="mt-1.5 font-mono text-xs text-foreground break-all">
                                    {profile.id}
                                </p>
                            </div>

                            <div className="rounded-sm border border-border bg-muted/30 p-3.5">
                                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <Clock className="h-3.5 w-3.5" />
                                    เข้าสู่ระบบล่าสุด
                                </div>
                                <p className="mt-1.5 text-sm text-foreground">
                                    {formatDateTime(profile.lastLoginAt)}
                                </p>
                            </div>

                            <div className="rounded-sm border border-border bg-muted/30 p-3.5">
                                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                                    <Calendar className="h-3.5 w-3.5" />
                                    วันที่สร้างบัญชีในระบบ
                                </div>
                                <p className="mt-1.5 text-sm text-foreground">
                                    {formatDateTime(profile.createdAt)}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-sm border border-border p-4 space-y-2">
                            <p className="text-sm font-medium text-foreground">ขอบเขตสิทธิ์ที่ได้รับ</p>
                            <ul className="space-y-1.5 text-sm text-muted-foreground">
                                {roles.map((role) => (
                                    <li key={role} className="flex items-start gap-2">
                                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                                        <span>
                                            <strong className="text-foreground">{ROLE_META[role]?.label || role}:</strong>{' '}
                                            {ROLE_META[role]?.description || 'สิทธิ์ตามที่ผู้ดูแลระบบกำหนด'}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Staff Self-Service Profile */}
            <StaffSelfProfileCard />
        </div>
    );
}
