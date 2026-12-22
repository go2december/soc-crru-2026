import { Users } from 'lucide-react';
import { getAssetUrl } from '@/lib/api-config';
import type { StudentClubLeaderItem } from '@/lib/site-settings';

interface StudentClubLeaderCardProps {
  leader: StudentClubLeaderItem;
  featured?: boolean;
  variant?: 'default' | 'minimal';
}

export function StudentClubLeaderCard({
  leader,
  featured = false,
  variant = 'default',
}: StudentClubLeaderCardProps) {
  if (variant === 'minimal') {
    return (
      <article
        className={`bg-white rounded-sm p-4 flex items-center gap-4 transition-colors ${
          featured
            ? 'border border-slate-300 border-l-4 border-l-[#C2410C]'
            : 'border border-slate-200 hover:border-slate-300'
        }`}
      >
        <div className="size-16 sm:size-20 rounded-sm bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
          {leader.photoUrl ? (
            <img
              src={getAssetUrl(leader.photoUrl)}
              alt={leader.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400">
              <Users className="size-7 stroke-[1.5] opacity-60" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="text-xs font-semibold text-[#C2410C] truncate">
            {leader.position || 'คณะกรรมการสโมสรฯ'}
          </div>
          <h3 className="text-base font-bold text-slate-900 leading-snug truncate">
            {leader.name || 'รออัปเดตรายชื่อ'}
          </h3>
          {leader.department && (
            <p className="text-xs text-slate-500 truncate">
              {leader.department}
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      className={`bg-white rounded-sm p-4 sm:p-5 shadow-xs transition-colors flex flex-row gap-4 sm:gap-5 items-start ${
        featured
          ? 'border border-slate-300 border-l-4 border-l-[#C2410C]'
          : 'border border-slate-200 hover:border-[#C2410C]/60'
      }`}
    >
      {/* Left: Compact Portrait Photo */}
      <div className="w-24 sm:w-32 aspect-[3/4] rounded-sm bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
        {leader.photoUrl ? (
          <img
            src={getAssetUrl(leader.photoUrl)}
            alt={leader.name}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-slate-50 px-2 text-center">
            <Users className="size-7 sm:size-8 stroke-[1.5] mb-1 opacity-55" />
            <span className="text-[10px] font-medium leading-tight">
              รูปโปรไฟล์
            </span>
          </div>
        )}
      </div>

      {/* Right: Position, Identity & Responsibility */}
      <div className="min-w-0 flex-1 flex flex-col">
        <div>
          <span
            className={`inline-block px-2.5 py-0.5 rounded-sm text-[11px] font-bold tracking-wide ${
              featured
                ? 'bg-[#C2410C] text-white'
                : 'bg-[#0B132B] text-amber-300'
            }`}
          >
            {leader.position || 'คณะกรรมการสโมสรฯ'}
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mt-1.5">
            {leader.name || 'รออัปเดตรายชื่อ'}
          </h3>
          {leader.department && (
            <p className="text-xs font-medium text-[#C2410C] mt-0.5">
              {leader.department}
            </p>
          )}
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-100">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
            หน้าที่ความรับผิดชอบ
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {leader.duty || 'ร่วมขับเคลื่อนกิจกรรมพัฒนานักศึกษาของคณะสังคมศาสตร์'}
          </p>
        </div>
      </div>
    </article>
  );
}
