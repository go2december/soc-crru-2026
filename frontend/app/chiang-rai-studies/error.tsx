'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ChiangRaiError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Chiang Rai Studies error:', error);
    }, [error]);

    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-[#faf5ff] px-4 py-16">
            <div className="max-w-md w-full bg-white border border-purple-100 rounded-2xl p-8 text-center shadow-sm space-y-5">
                <div className="w-14 h-14 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center mx-auto border border-orange-200">
                    <AlertTriangle className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                    <h2 className="text-xl font-bold text-[#2e1065]">
                        ไม่สามารถโหลดข้อมูลได้ในขณะนี้
                    </h2>
                    <p className="text-sm text-stone-600 leading-relaxed">
                        เกิดข้อผิดพลาดระหว่างการเชื่อมต่อข้อมูลศูนย์เชียงรายศึกษา กรุณาลองใหม่อีกครั้ง
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <Button
                        onClick={reset}
                        className="rounded-full bg-[#2e1065] hover:bg-purple-900 text-white gap-2"
                    >
                        <RotateCcw className="w-4 h-4 text-orange-400" />
                        ลองใหม่อีกครั้ง
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="rounded-full border-purple-200 text-[#2e1065] hover:bg-purple-50 gap-2"
                    >
                        <Link href="/chiang-rai-studies">
                            <Home className="w-4 h-4 text-orange-500" />
                            กลับหน้าแรกศูนย์ฯ
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
