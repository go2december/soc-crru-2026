export default function ChiangRaiLoading() {
    return (
        <div className="min-h-[60vh] flex items-center justify-center bg-[#faf5ff] px-4">
            <div className="flex flex-col items-center gap-4 text-center">
                <div className="w-12 h-12 rounded-full border-4 border-purple-200 border-t-[#2e1065] animate-spin" />
                <p className="text-sm font-medium text-[#2e1065] animate-pulse">
                    กำลังโหลดข้อมูลศูนย์เชียงรายศึกษา...
                </p>
            </div>
        </div>
    );
}
