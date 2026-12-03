'use client';

import { createContext, useContext } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PermissionsMap } from '@/lib/permissions';

interface User {
    id: string;
    email: string;
    name: string;
    avatar: string | null;
    roles: string[];
    permissions?: PermissionsMap;
}

interface AdminContextType {
    user: User | null;
}

export const ChiangRaiAdminContext = createContext<AdminContextType>({ user: null });

export function useChiangRaiAdmin() {
    return useContext(ChiangRaiAdminContext);
}

export function ChiangRaiForbidden() {
    return (
        <div className="bg-white border border-purple-100 rounded-sm p-8 text-center max-w-lg mx-auto mt-12 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1">
                <h2 className="text-lg font-bold text-stone-900">ไม่มีสิทธิ์เข้าถึงส่วนนี้ (403)</h2>
                <p className="text-sm text-stone-600">
                    บัญชีของคุณไม่มีสิทธิ์ดำเนินการในหน้านี้ กรุณาติดต่อผู้ดูแลระบบ
                </p>
            </div>
            <Button asChild className="rounded-sm">
                <Link href="/chiang-rai-studies/admin">กลับสู่หน้าหลักศูนย์เชียงรายศึกษา</Link>
            </Button>
        </div>
    );
}
