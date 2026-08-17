import { Bell } from 'lucide-react';
import { notices as fallbackNotices } from '@/data/school';
import { useManagedContent } from '@/lib/content-api';

export default function NoticeBar() {
  const { data: managedContent } = useManagedContent();
  const notices = managedContent?.notices ?? fallbackNotices;
  // Duplicate notices for seamless loop
  const doubled = [...notices, ...notices];

  return (
    <div
      className="bg-amber-50 border-y border-amber-200"
      role="marquee"
      aria-label="School notices and announcements"
    >
      <div className="flex items-stretch">
        {/* Label badge */}
        <div className="flex-shrink-0 flex items-center gap-2 school-gradient px-4 md:px-6 py-2.5">
          <Bell className="w-4 h-4 text-amber-300 animate-pulse" aria-hidden="true" />
          <span className="text-white text-xs font-bold tracking-[0.18em] uppercase whitespace-nowrap">
            सूचनाएँ
          </span>
        </div>

        {/* Scrolling track */}
        <div className="marquee-wrapper flex-1 overflow-hidden py-2.5">
          <div className="marquee-track">
            {doubled.map((notice, i) => (
              <span key={i} className="inline-flex items-center gap-2 mr-10">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 flex-shrink-0" aria-hidden="true" />
                <span className="text-amber-900 text-sm font-medium">{notice.text}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
