import { BellRing } from 'lucide-react';
import { notices } from '@/data/school';

export default function NoticeBar() {
  const text = notices.map((n) => n.text).join('   •   ');

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto flex items-center">
        <div className="shrink-0 flex items-center gap-2 px-4 py-2 bg-yellow-500 text-yellow-900 font-semibold text-xs sm:text-sm">
          <BellRing className="h-4 w-4 animate-pulse" />
          <span className="hidden sm:block">NOTICE</span>
        </div>
        <div className="marquee-wrapper flex-1 py-2 px-2 overflow-hidden">
          <span className="marquee-text text-xs sm:text-sm text-white/90">
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
