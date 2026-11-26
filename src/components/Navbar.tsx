import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import {
  Menu, X, ChevronDown, Building2, Terminal, Bot, Laptop, Image
} from "lucide-react";

export function Navbar({ onOpenLogin }: { onOpenLogin?: () => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const SERVICE_ITEMS = [
    {
      title: "Company Tracks",
      desc: "TCS, Infosys, Accenture, Cognizant hiring sprints",
      to: "/companies",
      icon: Building2,
    },
    {
      title: "DSA Roadmap",
      desc: "450+ Curated problems & topic patterns",
      to: "/dsa",
      icon: Terminal,
    },
    {
      title: "AI Copilot",
      desc: "AI mock interviews & ATS resume reviewer",
      to: "/ai-copilot",
      icon: Bot,
    },
    {
      title: "Enterprise IT",
      desc: "Corporate software development & college MoUs",
      to: "/enterprise",
      icon: Laptop,
    },
    {
      title: "Campus Gallery",
      desc: "Authentic student classroom & training photos",
      to: "/#gallery",
      icon: Image,
      isAnchor: true,
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-blue-950/60 bg-[#0a192f] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Brand Logo with High-Visibility Clean Logo */}
        <Link to="/" className="flex items-center transition hover:opacity-95">
          <div className="flex items-center rounded-xl bg-white px-3.5 py-1.5 shadow-sm border border-slate-200/50">
            <img
              src="/shreevedha-logo-clean.png"
              alt="Shreevedha Solutions India Pvt Ltd"
              className="h-8 md:h-9 w-auto object-contain"
            />
          </div>
        </Link>

        {/* Desktop Navigation: ONLY HOME, LOGIN, COURSES, and SERVICES */}
        <div className="hidden sm:flex items-center gap-8">
          <div className="flex items-center gap-7 text-sm font-bold uppercase tracking-wider">
            <Link
              to="/"
              className={`transition hover:text-orange-400 ${
                currentPath === "/" ? "text-[#f97316] font-extrabold" : "text-[#f97316]"
              }`}
            >
              HOME
            </Link>

            <button
              onClick={onOpenLogin}
              className="text-[#f97316] transition hover:text-orange-300 cursor-pointer font-bold uppercase tracking-wider"
            >
              LOGIN
            </button>

            <Link
              to="/courses"
              className={`transition text-[#f97316] hover:text-orange-300 font-bold uppercase tracking-wider ${
                currentPath === "/courses"
                  ? "border-b-2 border-orange-500 pb-0.5"
                  : ""
              }`}
            >
              COURSES
            </Link>

            {/* SERVICES DROPDOWN - Holds all remaining headers */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="flex items-center gap-1.5 text-[#f97316] hover:text-orange-300 font-bold uppercase tracking-wider transition cursor-pointer py-1"
                aria-expanded={servicesOpen}
              >
                <span>SERVICES</span>
                <ChevronDown
                  className={`h-4 w-4 transition duration-200 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu Container */}
              {servicesOpen && (
                <div className="absolute right-0 top-full pt-2 w-80 z-50">
                  <div className="rounded-2xl border border-white/10 bg-[#071324]/95 p-3 shadow-2xl backdrop-blur-xl">
                    <div className="px-3 py-1.5 mb-1 border-b border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400">
                        Shreevedha Services
                      </span>
                      <span className="text-[9px] text-slate-400 font-medium">5 Offerings</span>
                    </div>

                    <div className="space-y-1">
                      {SERVICE_ITEMS.map((item) => {
                        const Icon = item.icon;
                        if (item.isAnchor) {
                          return (
                            <a
                              key={item.title}
                              href={item.to}
                              onClick={() => setServicesOpen(false)}
                              className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/10 group"
                            >
                              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="text-xs font-bold text-white group-hover:text-orange-400 transition">
                                  {item.title}
                                </p>
                                <p className="text-[11px] text-slate-400 leading-snug">
                                  {item.desc}
                                </p>
                              </div>
                            </a>
                          );
                        }
                        return (
                          <Link
                            key={item.title}
                            to={item.to}
                            onClick={() => setServicesOpen(false)}
                            className="flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-white/10 group"
                          >
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500/15 text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-xs font-bold text-white group-hover:text-orange-400 transition">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-slate-400 leading-snug">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="rounded-xl border border-white/10 p-2 text-slate-300 hover:text-white sm:hidden"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#071324] px-6 py-6 sm:hidden">
          <div className="flex flex-col gap-4 text-sm font-bold uppercase">
            <div className="flex items-center justify-around border-b border-white/10 pb-4 text-[#f97316]">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>HOME</Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin?.();
                }}
              >
                LOGIN
              </button>
              <Link to="/courses" onClick={() => setMobileMenuOpen(false)}>COURSES</Link>
            </div>

            {/* Services Group */}
            <div className="pt-1">
              <span className="text-[11px] font-bold tracking-widest text-orange-400">
                SERVICES
              </span>
              <div className="mt-3 flex flex-col gap-2.5">
                {SERVICE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  if (item.isAnchor) {
                    return (
                      <a
                        key={item.title}
                        href={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2.5 text-xs text-slate-200 hover:text-orange-400 font-semibold"
                      >
                        <Icon className="h-4 w-4 text-orange-400" />
                        <span>{item.title}</span>
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={item.title}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 text-xs text-slate-200 hover:text-orange-400 font-semibold"
                    >
                      <Icon className="h-4 w-4 text-orange-400" />
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
