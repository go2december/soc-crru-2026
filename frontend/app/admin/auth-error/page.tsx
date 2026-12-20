'use client';

import { Suspense, useEffect, useState, useSyncExternalStore } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ShieldAlert, ArrowLeft, Info, Clock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';

const REDIRECT_SECONDS_DOMAIN = 5;
const REDIRECT_SECONDS_PENDING = 10;

function AuthErrorContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const errorMessage =
        searchParams.get('error') ||
        'กรุณาใช้อีเมล @crru.ac.th ของมหาวิทยาลัยราชภัฏเชียงรายเท่านั้น';

    const isPendingOrDisabled =
        errorMessage.includes('อนุมัติ') || errorMessage.includes('ระงับ');

    const [countdown, setCountdown] = useState(
        isPendingOrDisabled ? REDIRECT_SECONDS_PENDING : REDIRECT_SECONDS_DOMAIN,
    );
    const loginPath = useSyncExternalStore(
        () => () => {},
        () => {
            const storedRedirect = localStorage.getItem('redirect_after_login');
            return storedRedirect?.startsWith('/chiang-rai-studies')
                ? '/chiang-rai-studies/admin/login'
                : '/admin/login';
        },
        () => '/admin/login',
    );

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    router.replace(loginPath);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [router, loginPath]);

    return (
        <Card
            className={`w-full max-w-md shadow-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm ${
                isPendingOrDisabled
                    ? 'border-amber-200 dark:border-amber-900/50'
                    : 'border-red-200 dark:border-red-900/50'
            }`}
        >
            <CardHeader className="space-y-2 items-center text-center">
                <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-2 ${
                        isPendingOrDisabled
                            ? 'bg-amber-100 dark:bg-amber-950/60'
                            : 'bg-red-100 dark:bg-red-950/60'
                    }`}
                >
                    {isPendingOrDisabled ? (
                        <Clock className="w-8 h-8 text-amber-600 dark:text-amber-400" />
                    ) : (
                        <ShieldAlert className="w-8 h-8 text-red-600 dark:text-red-400" />
                    )}
                </div>
                <CardTitle
                    className={`text-xl font-bold ${
                        isPendingOrDisabled
                            ? 'text-amber-700 dark:text-amber-400'
                            : 'text-red-700 dark:text-red-400'
                    }`}
                >
                    {isPendingOrDisabled
                        ? 'บัญชีอยู่ระหว่างรออนุมัติ / ระงับสิทธิ์'
                        : 'ไม่สามารถเข้าสู่ระบบได้'}
                </CardTitle>
                <CardDescription>
                    {isPendingOrDisabled
                        ? 'บัญชียังไม่พร้อมใช้งานในระบบจัดการ'
                        : 'บัญชี Google ที่เลือกไม่ได้รับอนุญาตให้เข้าใช้งาน'}
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                <div
                    role="alert"
                    className={`text-sm p-4 rounded-lg border text-center font-medium ${
                        isPendingOrDisabled
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-900/60'
                            : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900/60'
                    }`}
                >
                    {errorMessage}
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 text-xs p-3.5 rounded-lg flex items-start gap-2.5 border border-slate-200 dark:border-slate-700">
                    <Info className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                    <span className="leading-relaxed">
                        {isPendingOrDisabled ? (
                            <>
                                กรุณาติดต่อผู้ดูแลระบบ <strong>(Admin)</strong>{' '}
                                ของคณะสังคมศาสตร์ เพื่อเปิดใช้งานและกำหนดสิทธิ์บัญชีของคุณ
                            </>
                        ) : (
                            <>
                                กรุณากลับไปเลือกบัญชี Google ขององค์กร{' '}
                                <strong>(@crru.ac.th)</strong> เพื่อเข้าสู่ระบบใหม่อีกครั้ง
                            </>
                        )}
                    </span>
                </div>

                <p className="text-center text-xs text-muted-foreground">
                    กำลังพากลับไปหน้าเข้าสู่ระบบอัตโนมัติใน{' '}
                    <span className="font-semibold text-foreground">{countdown}</span>{' '}
                    วินาที...
                </p>
            </CardContent>

            <CardFooter className="flex flex-col gap-2 border-t border-slate-100 dark:border-slate-800 pt-5">
                <Button
                    onClick={() => router.replace(loginPath)}
                    className="w-full gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    กลับไปหน้าเข้าสู่ระบบทันที
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function AdminAuthErrorPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
            <Suspense
                fallback={
                    <div className="text-sm font-medium text-slate-500 dark:text-slate-400">
                        กำลังโหลด...
                    </div>
                }
            >
                <AuthErrorContent />
            </Suspense>
        </div>
    );
}
