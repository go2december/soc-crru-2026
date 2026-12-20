'use client';

import { Suspense, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Shield, ArrowLeft, Info, AlertCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

function AdminLoginForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const errorParam = searchParams.get('error');
    const error = errorParam ? decodeURIComponent(errorParam) : null;

    useEffect(() => {
        // ถ้ามี session (HttpOnly cookie) อยู่แล้ว redirect ไป dashboard
        fetch(`${API_URL}/api/auth/profile`, { credentials: 'include' })
            .then((res) => {
                if (res.ok) {
                    router.push('/admin/dashboard');
                }
            })
            .catch(() => {});
    }, [router]);

    const handleGoogleLogin = () => {
        window.location.href = `${API_URL}/api/auth/google`;
    };

    const handleDevLogin = () => {
        if (process.env.NODE_ENV === 'production') return;
        window.location.href = `${API_URL}/api/auth/dev/login`;
    };

    return (
        <Card className="w-full max-w-md shadow-xl border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            <CardHeader className="space-y-1 items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                    <Shield className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">
                    Admin Portal
                </CardTitle>
                <CardDescription>
                    คณะสังคมศาสตร์ มหาวิทยาลัยราชภัฏเชียงราย
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Error Message using shadcn-style alert */}
                {error && (
                    <div className="bg-destructive/15 text-destructive text-sm p-3 rounded-md flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                {/* Login Notice */}
                <div className="bg-primary/5 text-primary text-sm p-3 rounded-md flex items-start gap-3 border border-primary/10">
                    <Info className="w-4 h-4 mt-0.5 shrink-0" />
                    <span className="leading-snug">
                        กรุณาเข้าสู่ระบบด้วยบัญชี Google ขององค์กร <strong>(@crru.ac.th)</strong> เท่านั้น
                    </span>
                </div>

                {/* Google Login Button */}
                <Button
                    onClick={handleGoogleLogin}
                    className="w-full h-11 text-base font-normal bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 shadow-sm relative overflow-hidden group"
                    variant="outline"
                >
                    <div className="absolute inset-0 w-1 bg-blue-500 group-hover:w-full transition-all duration-300 opacity-5" />
                    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    เข้าสู่ระบบด้วย Google
                </Button>

                {process.env.NODE_ENV !== 'production' && (
                    <>
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t border-slate-200 dark:border-slate-700" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white dark:bg-slate-900 px-2 text-muted-foreground">
                                    สำหรับนักพัฒนา
                                </span>
                            </div>
                        </div>

                        <Button
                            onClick={handleDevLogin}
                            variant="ghost"
                            size="sm"
                            className="w-full text-amber-600 hover:text-amber-700 hover:bg-amber-50 dark:text-amber-500 dark:hover:bg-amber-950/30"
                        >
                            Developer Login (Bypass)
                        </Button>
                    </>
                )}
            </CardContent>

            <CardFooter className="flex flex-col gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                <Button
                    variant="link"
                    className="text-muted-foreground hover:text-primary gap-2 h-auto p-0"
                    onClick={() => router.push('/')}
                >
                    <ArrowLeft className="w-4 h-4" />
                    กลับหน้าเว็บไซต์หลัก
                </Button>

                <div className="text-[10px] text-muted-foreground/50 text-center font-mono">
                    System Ready • {process.env.NODE_ENV}
                </div>
            </CardFooter>
        </Card>
    );
}

export default function AdminLoginPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
            <Suspense fallback={
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400">กำลังโหลด...</div>
            }>
                <AdminLoginForm />
            </Suspense>
        </div>
    );
}

