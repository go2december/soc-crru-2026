
'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
                '/admin/dashboard',
            );

            // Clean up any legacy token in localStorage
            localStorage.removeItem('admin_token');

            try {
                const apiUrl = process.env.NEXT_PUBLIC_API_URL || '';
                const res = await fetch(`${apiUrl}/api/auth/profile`, {
                    credentials: 'include',
                });
                if (res.ok) {
                    localStorage.removeItem('redirect_after_login');
                    router.push(destination);
                } else {
                    router.push('/admin/login?error=Authentication%20failed');
                }
            } catch {
                router.push('/admin/login?error=Authentication%20failed');
            }
        };

        verifyAndRedirect();
    }, [searchParams, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200">
            <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-purple-50">
                <span className="loading loading-spinner loading-lg text-primary mb-4"></span>
                <p className="text-lg font-bold text-gray-800">กำลังยืนยันตัวตน...</p>
                <p className="text-sm text-gray-500 mt-2">กรุณารอสักครู่ ระบบกำลังนำท่านไปยังหน้าจัดการ</p>
            </div>
        </div>
    );
}

export default function AdminCallbackPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-base-200">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        }>
            <CallbackContent />
        </Suspense>
    );
}
