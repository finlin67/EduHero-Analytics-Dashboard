import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Users,
  Brain,
  ShieldCheck,
  Menu,
} from 'lucide-react';
import HigherEDMarketingTile from './components/HigherEDMarketingTile';

export default function App() {
  return (
    <div className="bg-slate-50 font-sans text-slate-900 transition-colors duration-300">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        {/* CSS for grid pattern (simulated in Tailwind via arbitrary values, but keeping inline style for strict adherence to visual input) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#cbd5e1 0.8px, transparent 0.8px)',
            backgroundSize: '32px 32px',
          }}
        />

        <div className="layout-container flex h-full grow flex-col relative z-10">
          {/* Header */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 px-6 md:px-20 py-4 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
            <div className="flex items-center gap-3 text-[#06366c]">
              <div className="size-8 bg-[#06366c] rounded-lg flex items-center justify-center text-white">
                <BarChart3 size={20} />
              </div>
              <h2 className="text-[#06366c] text-xl font-extrabold leading-tight tracking-tight">
                EduHero
              </h2>
            </div>
            <div className="hidden md:flex flex-1 justify-center gap-10">
              <a
                className="text-slate-600 hover:text-[#06366c] text-sm font-semibold transition-colors"
                href="#"
              >
                Solutions
              </a>
              <a
                className="text-slate-600 hover:text-[#06366c] text-sm font-semibold transition-colors"
                href="#"
              >
                Platform
              </a>
              <a
                className="text-slate-600 hover:text-[#06366c] text-sm font-semibold transition-colors"
                href="#"
              >
                Analytics
              </a>
              <a
                className="text-slate-600 hover:text-[#06366c] text-sm font-semibold transition-colors"
                href="#"
              >
                Case Studies
              </a>
            </div>
            <div className="flex gap-3">
              <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-[#06366c] text-white text-sm font-bold tracking-wide hover:bg-[#06366c]/90 transition-all shadow-md">
                Get Started
              </button>
              <button className="flex min-w-[100px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-white border border-slate-200 text-slate-700 text-sm font-bold hover:bg-slate-50 transition-all">
                Sign In
              </button>
            </div>
          </header>

          <main className="flex-1 flex flex-col items-center justify-start px-6 py-12 md:py-20 max-w-7xl mx-auto w-full">
            <div className="@container w-full">
              <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
                {/* Left Content Column */}
                <div className="flex flex-col gap-8 flex-1">
                  <div className="flex flex-col gap-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06366c]/10 text-[#06366c] w-fit">
                      <TrendingUp size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">
                        Analytics Platform v4.0
                      </span>
                    </div>
                    <h1 className="text-[#06366c] text-5xl md:text-6xl font-black leading-[1.1] tracking-tight">
                      Data-Driven <br />
                      <span className="text-[#1d4ed8]">Student Success</span>
                    </h1>
                    <p className="text-slate-600 text-lg md:text-xl font-normal leading-relaxed max-w-[540px]">
                      Scale enrollment with precision. Track the student lifecycle
                      from lead to alumni with real-time analytics and predictive
                      modeling.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4">
                    <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-[#06366c] text-white text-base font-bold shadow-xl shadow-[#06366c]/20 hover:scale-[1.02] transition-transform">
                      Start Free Trial
                    </button>
                    <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-white border border-slate-200 text-[#06366c] text-base font-bold hover:bg-slate-50 transition-all shadow-sm">
                      View Demo
                    </button>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                    <div className="bg-white/70 backdrop-blur-md border border-white/50 p-5 rounded-xl shadow-sm">
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                        Enrollment Lift
                      </p>
                      <p className="text-[#06366c] text-3xl font-black">+38%</p>
                      <div className="flex items-center text-[#065f46] text-sm font-bold mt-1">
                        <TrendingUp size={16} className="mr-1" />
                        <span>12.4% YoY</span>
                      </div>
                    </div>
                    <div className="bg-white/70 backdrop-blur-md border border-white/50 p-5 rounded-xl shadow-sm">
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                        Retention Rate
                      </p>
                      <p className="text-[#06366c] text-3xl font-black">+15%</p>
                      <div className="flex items-center text-[#065f46] text-sm font-bold mt-1">
                        <TrendingUp size={16} className="mr-1" />
                        <span>5.2% YoY</span>
                      </div>
                    </div>
                    <div className="bg-white/70 backdrop-blur-md border border-white/50 p-5 rounded-xl shadow-sm hidden md:block">
                      <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                        LTV ROI
                      </p>
                      <p className="text-[#06366c] text-3xl font-black">4.2x</p>
                      <div className="flex items-center text-[#065f46] text-sm font-bold mt-1">
                        <TrendingUp size={16} className="mr-1" />
                        <span>0.8x Inc</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Content Column - The Component */}
                <div className="flex-1 w-full flex justify-center lg:justify-end">
                  <HigherEDMarketingTile />
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full">
              <div className="flex flex-col gap-4">
                <div className="size-12 rounded-xl bg-[#06366c]/10 flex items-center justify-center text-[#06366c]">
                  <Users size={24} />
                </div>
                <h4 className="text-xl font-bold text-[#06366c]">
                  Lifecycle Tracking
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Monitor student progress seamlessly from initial discovery call
                  through post-graduate alumni engagement.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="size-12 rounded-xl bg-[#06366c]/10 flex items-center justify-center text-[#06366c]">
                  <Brain size={24} />
                </div>
                <h4 className="text-xl font-bold text-[#06366c]">
                  Predictive Analytics
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  Early warning systems powered by ML identify at-risk students
                  before disenrollment becomes inevitable.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="size-12 rounded-xl bg-[#06366c]/10 flex items-center justify-center text-[#06366c]">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-xl font-bold text-[#06366c]">
                  Accessible Clarity
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  High-contrast emerald and sapphire palettes ensure data points
                  are legible for all decision-makers.
                </p>
              </div>
            </div>
          </main>

          <footer className="mt-auto py-10 px-6 border-t border-slate-200 bg-white/50">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-slate-400 text-sm">
                © 2024 EduHero Platforms Inc. All strategic insights reserved.
              </p>
              <div className="flex gap-8 text-slate-400 text-sm font-semibold">
                <a className="hover:text-[#06366c]" href="#">
                  Privacy
                </a>
                <a className="hover:text-[#06366c]" href="#">
                  Terms
                </a>
                <a className="hover:text-[#06366c]" href="#">
                  Security
                </a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}