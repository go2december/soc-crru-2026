'use client';

import { useEffect, useState, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    Users,
    Building2,
    Newspaper,
    FlaskConical,
    GraduationCap,
    Settings,
    UserCircle,
    LogOut,
    Menu,
    ChevronLeft,
    ExternalLink,
    ShieldCheck,
    Briefcase,
    CalendarDays,
    BookOpen,
    ClipboardList,
    Award,
    Handshake,
    Layers,
    FileCheck,
    BookMarked,
    Images
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
    hasModulePermission,
    type PermissionActionKey,
    type PermissionsMap,
} from '@/lib/permissions';

interface User {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
    roles: string[];
    permissions?: PermissionsMap;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    }, []);

    const [pendingCounts, setPendingCounts] = useState<{ news: number; procurement: number; resumeRequests: number }>({ news: 0, procurement: 0, resumeRequests: 0 });

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
                const res = await fetch(`${apiUrl}/api/auth/profile`, {
                    credentials: 'include',
                });

                if (!res.ok) {
                    throw new Error('Invalid session');
                }

                const userData = await res.json();
                setUser(userData);

                // Fetch pending review items count based on user's dynamic permissions
                const canReadNews = hasModulePermission(userData, 'news', 'canRead');
                const canReadProcurement = hasModulePermission(userData, 'procurement', 'canRead');
                const canReadStaff = hasModulePermission(userData, 'staff', 'canRead');

                if (canReadNews || canReadProcurement || canReadStaff) {
                    try {
                        const [newsRes, procRes, reqRes] = await Promise.all([
                            canReadNews
                                ? fetch(`${apiUrl}/api/news/admin/all?limit=100`, { credentials: 'include' })
                                : Promise.resolve(null),
                            canReadProcurement
                                ? fetch(`${apiUrl}/api/procurement/admin/all?limit=100`, { credentials: 'include' })
                                : Promise.resolve(null),
                            canReadStaff
                                ? fetch(`${apiUrl}/api/staff/resume-requests?status=PENDING&limit=1`, { credentials: 'include' })
                                : Promise.resolve(null),
                        ]);
                        let newsCount = 0;
                        let procCount = 0;
                        let reqCount = 0;
                        if (newsRes?.ok) {
                            const nData = await newsRes.json();
                            newsCount = (nData.data || []).filter((item: any) => item.publicationStatus === 'PENDING_REVIEW').length;
                        }
                        if (procRes?.ok) {
                            const pData = await procRes.json();
                            procCount = (pData.data || []).filter((item: any) => item.publicationStatus === 'PENDING_REVIEW').length;
                        }
                        if (reqRes?.ok) {
                            const rData = await reqRes.json();
                            reqCount = rData.total || 0;
                        }
                        setPendingCounts({ news: newsCount, procurement: procCount, resumeRequests: reqCount });
                    } catch (e) {
                        console.error('Failed to fetch pending review counts:', e);
                    }
                }
            } catch {
                localStorage.removeItem('admin_token');
                router.push('/admin/login');
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [router]);

    const handleLogout = async () => {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
        try {
            await fetch(`${apiUrl}/api/auth/logout`, { method: 'POST', credentials: 'include' });
        } catch {
            // Ignore network errors
        }
        localStorage.removeItem('admin_token');
        router.push('/admin/login');
    };

    // กำหนดลำดับขั้นของสิทธิ์ (Hierarchy)
    const ROLE_LEVELS: Record<string, number> = {
        'ADMIN': 3,
        'EDITOR': 2,
        'STAFF': 1,
        'GUEST': 0
    };

    const getUserRoleLevel = (roles: string[] | undefined) => {
        if (!roles || roles.length === 0) return 0;
        return Math.max(...roles.map(r => ROLE_LEVELS[r] || 0));
    };

    const getPrimaryRole = (roles: string[] | undefined) => {
        const level = getUserRoleLevel(roles);
        if (level >= 3) return 'ADMIN';
        if (level >= 2) return 'EDITOR';
        if (level >= 1) return 'STAFF';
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

    // Menu Definitions (Grouped with Lucide Icons + Dynamic RBAC)
    const menuGroups: {
        title: string;
        items: {
            href: string;
            label: string;
            icon: typeof LayoutDashboard;
            minLevel: number;
            moduleKey?: string;
            requiredActions?: PermissionActionKey | PermissionActionKey[];
            badgeKey?: 'news' | 'procurement' | 'resumeRequests';
        }[];
    }[] = [
        {
            title: 'Overview',
            items: [
                { href: '/admin/dashboard', label: 'หน้าหลัก', icon: LayoutDashboard, minLevel: 1, moduleKey: 'dashboard' },
            ]
        },
        {
            title: 'Organization',
            items: [
                { href: '/admin/staff', label: 'บุคลากร', icon: Users, minLevel: 2, moduleKey: 'staff' },
                { href: '/admin/staff/resume-requests', label: 'คำขอประวัติ/วิทยากร', icon: FileCheck, minLevel: 2, moduleKey: 'staff', badgeKey: 'resumeRequests' as const },
                { href: '/admin/positions', label: 'จัดการตำแหน่ง', icon: Briefcase, minLevel: 2, moduleKey: 'staff' },
                { href: '/admin/departments', label: 'จัดการสังกัด', icon: Building2, minLevel: 3, moduleKey: 'departments', requiredActions: ['canCreate', 'canUpdate', 'canDelete'] },
            ]
        },
        {
            title: 'Content',
            items: [
                { href: '/admin/banners', label: 'แบนเนอร์สไลด์หน้าแรก', icon: Images, minLevel: 2, moduleKey: 'banners' },
                { href: '/admin/news', label: 'ข่าวสาร', icon: Newspaper, minLevel: 2, moduleKey: 'news', badgeKey: 'news' as const },
                { href: '/admin/awards', label: 'เชิดชูเกียรติ & ผลงานดีเด่น', icon: Award, minLevel: 2, moduleKey: 'awards' },
                { href: '/admin/procurement', label: 'จัดซื้อจัดจ้าง', icon: ClipboardList, minLevel: 2, moduleKey: 'procurement', badgeKey: 'procurement' as const },
                { href: '/admin/research', label: 'งานวิจัย', icon: FlaskConical, minLevel: 2, moduleKey: 'research' },
                { href: '/admin/academic-services', label: 'บริการวิชาการ', icon: BookOpen, minLevel: 2, moduleKey: 'academic_services' },
                { href: '/admin/mou', label: 'ความร่วมมือและ MOU', icon: Handshake, minLevel: 2, moduleKey: 'mous' },
                { href: '/admin/journal', label: 'วารสารวิชาการ', icon: BookMarked, minLevel: 2, moduleKey: 'journal' },
                { href: '/admin/programs', label: 'หลักสูตร', icon: GraduationCap, minLevel: 2, moduleKey: 'programs' },
                { href: '/admin/short-courses', label: 'คอร์สระยะสั้น/Credit Bank', icon: Award, minLevel: 2, moduleKey: 'short_courses' },
                { href: '/admin/student-services', label: 'บริการนักศึกษา & เอกสาร', icon: Layers, minLevel: 2, moduleKey: 'student_services' },
                { href: '/admin/staff-services', label: 'บริการบุคลากร & เอกสาร', icon: Briefcase, minLevel: 2, moduleKey: 'staff_services' },
                { href: '/admin/admissions', label: 'รับสมัคร', icon: CalendarDays, minLevel: 3, moduleKey: 'admissions' },
            ]
        },
        {
            title: 'System',
            items: [
                { href: '/admin/site-settings', label: 'ตั้งค่าหน้าเว็บ & ข้อมูลคณะ', icon: Settings, minLevel: 2, moduleKey: 'site_settings' },
                { href: '/admin/users', label: 'จัดการสิทธิ์และผู้ใช้', icon: ShieldCheck, minLevel: 3, moduleKey: 'users' },
                { href: '/admin/profile', label: 'โปรไฟล์', icon: UserCircle, minLevel: 0 },
            ]
        }
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-primary/30 border-t-primary animate-spin"></div>
                    <p className="text-muted-foreground animate-pulse">กำลังโหลดข้อมูล...</p>
                </div>
            </div>
        );
    }

    if (!user) return null;

    const userLevel = getUserRoleLevel(user.roles);
    const primaryRole = getPrimaryRole(user.roles);
    const canAccessItem = (item: (typeof menuGroups)[number]['items'][number]) => {
        if (item.minLevel === 0) return true;
        if (item.moduleKey && user.permissions) {
            return hasModulePermission(user, item.moduleKey, item.requiredActions || 'canRead');
        }
        return userLevel >= item.minLevel;
    };
    const allMenuItems = menuGroups.flatMap((g) => g.items);
    const matchedMenuItem = allMenuItems
        .filter((item) => pathname === item.href || pathname?.startsWith(`${item.href}/`))
        .sort((a, b) => b.href.length - a.href.length)[0];
    const hasRouteAccess = matchedMenuItem
        ? canAccessItem(matchedMenuItem)
        : userLevel >= 1;

    return (
        <div className="min-h-screen bg-background flex text-foreground font-sans">
            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed h-full z-40 bg-card border-r border-border transition-all duration-300 ease-in-out flex flex-col shadow-sm",
                    sidebarOpen ? "w-64" : "w-[70px]"
                )}
            >
                {/* Logo Section */}
                <div className="h-16 flex items-center px-4 border-b border-border/50">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold shrink-0 shadow-sm">
                            S
                        </div>
                        <div className={cn(
                            "transition-opacity duration-300 whitespace-nowrap",
                            sidebarOpen ? "opacity-100" : "opacity-0 w-0"
                        )}>
                            <p className="font-bold text-sm tracking-tight text-foreground">SOC Admin</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Management</p>
                        </div>
                    </div>
                </div>

                {/* Menu Section */}
                <nav className="flex-1 py-6 px-3 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
                    {menuGroups.map((group, groupIdx) => {
                        const validItems = group.items.filter(canAccessItem);
                        if (validItems.length === 0) return null;

                        return (
                            <div key={groupIdx} className="space-y-1">
                                {sidebarOpen && (
                                    <h3 className="px-3 text-[10px] font-bold text-muted-foreground/70 uppercase tracking-wider mb-2">
                                        {group.title}
                                    </h3>
                                )}
                                {validItems.map((item: any) => {
                                    const Icon = item.icon;
                                    const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
                                    const badgeCount = item.badgeKey ? pendingCounts[item.badgeKey as keyof typeof pendingCounts] : 0;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={cn(
                                                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 group relative",
                                                isActive
                                                    ? "bg-primary/10 text-primary shadow-sm"
                                                    : "text-muted-foreground hover:bg-accent hover:text-foreground",
                                                !sidebarOpen && "justify-center px-0 h-10 w-10 mx-auto"
                                            )}
                                            title={!sidebarOpen ? item.label : undefined}
                                        >
                                            <div className="relative">
                                                <Icon className={cn("w-5 h-5 shrink-0 transition-transform duration-200 group-hover:scale-105", isActive && "text-primary")} />
                                                {!sidebarOpen && badgeCount > 0 && (
                                                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse" />
                                                )}
                                            </div>

                                            {sidebarOpen && <span className="flex-1">{item.label}</span>}

                                            {sidebarOpen && badgeCount > 0 && (
                                                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold text-amber-900 bg-amber-100 border border-amber-200 rounded-full">
                                                    {badgeCount}
                                                </span>
                                            )}

                                            {/* Active Indicator for collapsed state */}
                                            {!sidebarOpen && isActive && (
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-primary rounded-r-full" />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        );
                    })}
                </nav>

                {/* User Profile Section */}
                <div className="p-3 border-t border-border mt-auto mb-20 md:mb-0">
                    <div className={cn(
                        "rounded-xl bg-accent/50 border border-border/50 p-2 flex items-center gap-3 transition-all duration-300",
                        !sidebarOpen && "justify-center p-0 bg-transparent border-0"
                    )}>
                        <div className="relative shrink-0">
                            {user.avatar ? (
                                <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-background shadow-sm" />
                            ) : (
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center text-white font-bold ring-2 ring-background shadow-sm">
                                    {user.name?.charAt(0) || 'U'}
                                </div>
                            )}
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                        </div>

                        {sidebarOpen && (
                            <div className="overflow-hidden min-w-0 flex-1">
                                <p className="text-sm font-medium truncate text-foreground">{user.name}</p>
                                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                    <ShieldCheck className="w-3 h-3 text-primary" />
                                    <span className="truncate">{getRoleLabel(primaryRole)}</span>
                                </div>
                            </div>
                        )}

                        {sidebarOpen && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0"
                                onClick={handleLogout}
                                title="ออกจากระบบ"
                            >
                                <LogOut className="w-4 h-4" />
                            </Button>
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className={cn(
                "flex-1 flex flex-col min-h-screen transition-[margin] duration-300 ease-in-out",
                sidebarOpen ? "ml-64" : "ml-[70px]"
            )}>
                {/* Top Navbar */}
                <header className="h-16 sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border/50 px-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-foreground md:flex hidden"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>

                        {/* Mobile Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-foreground md:hidden flex"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                        >
                            <Menu className="w-5 h-5" />
                        </Button>

                        <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                            <span className="opacity-50">Admin Panel</span>
                            <span>/</span>
                            <span className="font-medium text-foreground capitalize">
                                {pathname.split('/').pop() || 'Dashboard'}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="/"
                            target="_blank"
                            className="hidden sm:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors px-3 py-1.5 rounded-md hover:bg-primary/5"
                        >
                            <ExternalLink className="w-4 h-4" />
                            <span>ดูหน้าเว็บไซต์</span>
                        </a>
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 p-6 md:p-8 bg-muted/20">
                    <div className="max-w-7xl mx-auto space-y-6">
                        {hasRouteAccess ? (
                            children
                        ) : (
                            <div className="bg-card border border-border rounded-sm p-8 text-center max-w-lg mx-auto mt-12 shadow-sm space-y-4">
                                <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center mx-auto">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-lg font-bold text-foreground">ไม่มีสิทธิ์เข้าถึงหน้านี้ (403)</h2>
                                    <p className="text-sm text-muted-foreground">
                                        บัญชีของคุณ ({getRoleLabel(primaryRole)}) ไม่มีสิทธิ์ใช้งานส่วนนี้ กรุณาติดต่อผู้ดูแลระบบหากต้องการขอสิทธิ์เพิ่มเติม
                                    </p>
                                </div>
                                <Button asChild className="rounded-sm">
                                    <Link href={userLevel >= 1 ? '/admin/dashboard' : '/admin/profile'}>
                                        {userLevel >= 1 ? 'กลับไปหน้าหลัก' : 'ไปที่หน้าโปรไฟล์'}
                                    </Link>
                                </Button>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
