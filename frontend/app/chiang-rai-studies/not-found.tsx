import Link from 'next/link';
import { Compass, Home, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ChiangRaiNotFound() {
    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-[#faf5ff] px-4 py-16">
            <div className="max-w-md w-full bg-white border border-purple-100 rounded-2xl p-8 text-center shadow-sm space-y-5">
                <div className="w-14 h-14 rounded-full bg-purple-50 text-[#2e1065] flex items-center justify-center mx-auto border border-purple-200">
                    <Compass className="w-7 h-7 text-orange-500" />
                </div>
                <div className="space-y-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
                        404 — Not Found
                    </p>
                    <h2 className="text-xl font-bold text-[#2e1065]">
                        ไม่พบข้อมูลที่ท่านต้องการ
                    </h2>
                    <p className="text-sm text-stone-600 leading-relaxed">
                        หน้านี้อาจถูกย้าย ลบ หรือ URL ไม่ถูกต้อง ท่านสามารถกลับไปยังหน้าแรกหรือสืบค้นในคลังข้อมูลได้
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <Button
                        asChild
                        className="rounded-full bg-[#2e1065] hover:bg-purple-900 text-white gap-2"
                    >
                        <Link href="/chiang-rai-studies">
                            <Home className="w-4 h-4 text-orange-400" />
                            หน้าแรกศูนย์ฯ
                        </Link>
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="rounded-full border-purple-200 text-[#2e1065] hover:bg-purple-50 gap-2"
                    >
                        <Link href="/chiang-rai-studies/archive">
                            <Search className="w-4 h-4 text-orange-500" />
                            คลังข้อมูล 5 อัตลักษณ์
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
