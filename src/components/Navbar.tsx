import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Zap,
  Home,
  Lightbulb,
  Sun,
  Calculator,
  ShoppingBag,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowRight,
} from 'lucide-react';

const NAV_LINKS = [
  { id: 'beranda', href: '#beranda', label: 'Beranda', icon: Home },
  { id: 'tips-hemat', href: '#tips-hemat', label: 'Tips Hemat', icon: Lightbulb },
  {
    id: 'energi-terbarukan',
    href: '#energi-terbarukan',
    label: 'Energi Terbarukan',
    icon: Sun,
  },
  { id: 'kalkulator', href: '#kalkulator', label: 'Kalkulator', icon: Calculator },
  { id: 'produk', href: '#produk', label: 'Produk', icon: ShoppingBag },
];

interface NavbarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Navbar({ collapsed, onToggleCollapse }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('beranda');

  // Track active section while scrolling
  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile & Tablet Compact Top Bar (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 h-14 bg-[#F9FAFB]/95 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between gap-4">
        <a
          href="#beranda"
          onClick={() => handleNavClick('beranda')}
          className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#065F46] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981] rounded-md"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#065F46] text-white shrink-0">
            <Zap className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
          </span>
          <span>EcoVolt Indonesia</span>
        </a>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-label="Buka sidebar navigasi"
          className="inline-flex items-center gap-2 px-3 h-10 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#10B981]"
        >
          <Menu className="w-4 h-4 text-[#065F46]" />
          <span>Menu</span>
        </button>
      </header>

      {/* Mobile Sidebar Backdrop Overlay */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[2px] transition-opacity"
        />
      )}

      {/* Persistent Desktop Sidebar + Slide-Over Mobile Sidebar */}
      <aside
        aria-label="Navigasi sidebar EcoVolt Indonesia"
        className={`fixed top-0 left-0 bottom-0 z-50 bg-white border-r border-slate-200 flex flex-col justify-between transition-[transform,width] duration-200 ease-out ${
          mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        } lg:translate-x-0 lg:shadow-none ${
          collapsed ? 'w-[264px] lg:w-[80px]' : 'w-[264px]'
        }`}
      >
        {/* Top Section: Brand + Collapse/Close Control */}
        <div>
          <div
            className={`h-16 px-4 border-b border-slate-200/80 flex items-center ${
              collapsed ? 'justify-between lg:justify-center' : 'justify-between'
            }`}
          >
            <a
              href="#beranda"
              onClick={() => handleNavClick('beranda')}
              title="EcoVolt Indonesia"
              className={`inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-[#065F46] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#10B981] rounded-md ${
                collapsed ? 'lg:gap-0' : ''
              }`}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#065F46] text-white shrink-0">
                <Zap className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              </span>
              <span className={collapsed ? 'lg:hidden' : ''}>EcoVolt Indonesia</span>
            </a>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Tutup sidebar navigasi"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#10B981]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Desktop Collapse Button (when expanded) */}
            {!collapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Ciutkan sidebar"
                aria-label="Ciutkan sidebar"
                className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-500 hover:text-[#065F46] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#10B981]"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Desktop Expand Trigger (when collapsed) */}
          {collapsed && (
            <div className="hidden lg:flex justify-center pt-3 pb-1">
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Perluas sidebar"
                aria-label="Perluas sidebar"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-500 hover:text-[#065F46] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#10B981]"
              >
                <PanelLeftOpen className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Vertical Navigation Menu */}
          <nav aria-label="Menu utama" className="p-3 space-y-1">
            {!collapsed && (
              <p className="px-3 pt-2 pb-1.5 text-xs font-medium text-slate-400">
                Navigasi Utama
              </p>
            )}
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  title={collapsed ? item.label : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#10B981] ${
                    collapsed ? 'lg:justify-center lg:px-0' : ''
                  } ${
                    isActive
                      ? 'bg-emerald-50 text-[#065F46] font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon
                    className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#10B981]'
                        : 'text-slate-400 group-hover:text-[#065F46]'
                    }`}
                  />
                  <span className={collapsed ? 'lg:hidden' : ''}>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Primary CTA */}
        <div className="p-3 border-t border-slate-200/80">
          <a
            href="#kalkulator"
            onClick={() => handleNavClick('kalkulator')}
            title={collapsed ? 'Mulai Hemat' : undefined}
            className={`w-full inline-flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#054d39] active:scale-[0.99] rounded-xl transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
              collapsed ? 'px-4 lg:px-0' : 'px-4'
            }`}
          >
            <span className={collapsed ? 'lg:hidden' : ''}>Mulai Hemat</span>
            <ArrowRight className="w-4 h-4 text-[#F59E0B] shrink-0" />
          </a>
        </div>
      </aside>
    </>
  );
}
