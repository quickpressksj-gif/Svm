import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function Layout({ children, title }: LayoutProps) {
  const [location] = useLocation();
  const progressRef = useRef<HTMLDivElement>(null);

  // Dynamic page title
  useEffect(() => {
    const base = 'SSPD SVM Inter College, Kasganj';
    document.title = title ? `${title} · ${base}` : base;
  }, [title]);

  // Scroll progress bar
  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const pct = scrollHeight <= clientHeight ? 0 : (scrollTop / (scrollHeight - clientHeight)) * 100;
      el.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Scroll progress bar */}
      <div
        ref={progressRef}
        id="scroll-progress"
        style={{ width: '0%' }}
        aria-hidden="true"
      />

      <Header />

      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>

      <Footer />
    </div>
  );
}
