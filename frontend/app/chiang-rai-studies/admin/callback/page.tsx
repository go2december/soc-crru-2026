'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { safeRedirectPath } from '@/lib/admin-auth';

function CallbackContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const verifyAndRedirect = async () => {
            const redirectParam = searchParams.get('redirect');
            const storedRedirect = localStorage.getItem('redirect_after_login');
            const destination = safeRedirectPath(
                redirectParam || storedRedirect,
                '/chiang-rai-studies/admin',
            );

            localStorage.removeItem('admin_token');

            try {
                const res = await fetch('/api/auth/profile', {
                    credentials: 'include',
                });
                if (res.ok) {
                    localStorage.removeItem('redirect_after_login');
                    router.push(destination);
                } else {
                    router.push('/chiang-rai-studies/admin/login?error=Authentication%20failed');
                }
            } catch {
                router.push('/chiang-rai-studies/admin/login?error=Authentication%20failed');
            }
        };

        verifyAndRedirect();
    }, [searchParams, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#faf5ff] font-kanit p-4">
            <Card className="w-full max-w-md border-purple-100 shadow-lg">
                <CardContent className="p-8 text-center">
                    <div className="mx-auto mb-4 h-12 w-12 rounded-full border-4 border-purple-200 border-t-purple-800 animate-spin" />
                    <p className="text-lg font-bold text-purple-800">กำลังยืนยันตัวตน...</p>
                    <p className="mt-2 text-sm text-purple-500">กรุณารอสักครู่ ระบบกำลังนำท่านไปยังหน้าจัดการ</p>
                </CardContent>
            </Card>
        </div>
    );
}

export default function ChiangRaiAdminCallbackPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#faf5ff]">
                <div className="h-12 w-12 rounded-full border-4 border-purple-200 border-t-purple-800 animate-spin"></div>
            </div>
        }>
            <CallbackContent />
        </Suspense>
    );
}
