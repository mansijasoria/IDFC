import React, { useState } from 'react';
import {
  LayoutDashboard,
  FileText,
  Calculator,
  Layers,
  Clock,
  User,
  HelpCircle,
  LogOut,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { AppRoute, CustomerProfile } from '../../types';
import { SAMPLE_CUSTOMERS } from '../../data/sampleCustomers';
import { SimulatedBanner } from '../common/SimulatedBanner';

interface AppLayoutProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  activeCustomer: CustomerProfile;
  onSwitchCustomer: (customer: CustomerProfile) => void;
  onSignOut: () => void;
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  currentRoute,
  onNavigate,
  activeCustomer,
  onSwitchCustomer,
  onSignOut,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);

  const navItems = [
    { id: 'dashboard' as AppRoute, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'verify' as AppRoute, label: 'Apply for Loan', icon: FileText },
    { id: 'eligibility' as AppRoute, label: 'Check Eligibility', icon: Sparkles },
    { id: 'customize' as AppRoute, label: 'EMI Calculator', icon: Calculator },
    { id: 'track' as AppRoute, label: 'Track Application', icon: Clock },
    { id: 'practice-line' as AppRoute, label: 'Practice Line', icon: Layers },
    { id: 'profile' as AppRoute, label: 'My Profile', icon: User },
    { id: 'support' as AppRoute, label: 'Help & FAQs', icon: HelpCircle },
  ];

  const handleNavClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex flex-col text-[#172B30]">
      {/* 1. Subtle, Honest Demonstration Banner */}
      <SimulatedBanner />

      {/* 2. Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <div className="w-8 h-8 rounded-lg bg-[#A3172B] text-white flex items-center justify-center font-extrabold text-sm group-hover:bg-[#850E20] transition-colors shadow-2xs">
                U
              </div>
              <div>
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#172B30] block leading-tight">
                  IDFC FIRST <span className="text-[#A3172B]">UDAAN</span>
                </span>
                <span className="text-[10px] text-[#68777C] font-medium block -mt-0.5">
                  Har practice ko udaan
                </span>
              </div>
            </button>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Customer Profile Switcher */}
            <div className="relative">
              <button
                onClick={() => setCustomerDropdownOpen(!customerDropdownOpen)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-[#F7F8FA] hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
              >
                <img
                  src={activeCustomer.avatarUrl}
                  alt={activeCustomer.name}
                  className="w-6 h-6 rounded-full object-cover border border-slate-300"
                />
                <span className="hidden sm:inline font-bold text-slate-800 max-w-[130px] truncate">
                  {activeCustomer.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {customerDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50 animate-in fade-in duration-150">
                  <div className="px-3 py-1 text-[10px] uppercase font-bold text-slate-400">
                    Switch Sample Account
                  </div>
                  {SAMPLE_CUSTOMERS.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => {
                        onSwitchCustomer(c);
                        setCustomerDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center gap-2.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                        c.id === activeCustomer.id
                          ? 'bg-red-50 text-[#A3172B] font-bold'
                          : 'text-slate-700'
                      }`}
                    >
                      <img
                        src={c.avatarUrl}
                        alt={c.name}
                        className="w-7 h-7 rounded-full object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-semibold">{c.name}</div>
                        <div className="text-[10px] text-slate-500 truncate">{c.title}</div>
                      </div>
                      {c.id === activeCustomer.id && (
                        <Check className="w-4 h-4 text-[#A3172B] shrink-0" />
                      )}
                    </button>
                  ))}

                  <div className="border-t border-slate-100 mt-1.5 pt-1 px-1">
                    <button
                      onClick={() => {
                        setCustomerDropdownOpen(false);
                        onSignOut();
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs text-red-700 hover:bg-red-50 rounded-lg flex items-center gap-2 cursor-pointer transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* 3. Mobile Dropdown Drawer (When Hamburger Clicked) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 shadow-lg z-30 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-red-50 text-[#A3172B]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#A3172B]' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* 4. Body Content with Desktop Navigation Rail */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 flex gap-6">
        {/* Desktop Left Navigation Rail */}
        <aside className="hidden md:block w-60 shrink-0 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-2xs space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentRoute === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#A3172B] text-white shadow-xs font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Support Card on Desktop Sidebar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#A3172B] block">
              Professional Banking Desk
            </span>
            <p className="text-xs text-slate-600 leading-snug">
              Need personalized assistance with your equipment financing?
            </p>
            <button
              onClick={() => handleNavClick('support')}
              className="text-xs font-bold text-[#A3172B] hover:text-[#850E20] flex items-center gap-1 cursor-pointer transition-colors pt-1"
            >
              <span>Explore Help Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 pb-20 md:pb-8">
          {children}
        </main>
      </div>

      {/* 5. Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-slate-200 px-2 py-1.5 flex items-center justify-around shadow-lg">
        <button
          onClick={() => handleNavClick('dashboard')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[54px] rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
            currentRoute === 'dashboard' ? 'text-[#A3172B] font-bold' : 'text-slate-500'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => handleNavClick('verify')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[54px] rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
            currentRoute === 'verify' || currentRoute === 'eligibility' || currentRoute === 'offer'
              ? 'text-[#A3172B] font-bold'
              : 'text-slate-500'
          }`}
        >
          <FileText className="w-5 h-5 mb-0.5" />
          <span>Loans</span>
        </button>

        <button
          onClick={() => handleNavClick('customize')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[54px] rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
            currentRoute === 'customize' ? 'text-[#A3172B] font-bold' : 'text-slate-500'
          }`}
        >
          <Calculator className="w-5 h-5 mb-0.5" />
          <span>EMI</span>
        </button>

        <button
          onClick={() => handleNavClick('practice-line')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[54px] rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
            currentRoute === 'practice-line' ? 'text-[#A3172B] font-bold' : 'text-slate-500'
          }`}
        >
          <Layers className="w-5 h-5 mb-0.5" />
          <span>Practice</span>
        </button>

        <button
          onClick={() => handleNavClick('profile')}
          className={`flex flex-col items-center justify-center min-h-[44px] min-w-[54px] rounded-lg text-[10px] font-medium transition-colors cursor-pointer ${
            currentRoute === 'profile' || currentRoute === 'support'
              ? 'text-[#A3172B] font-bold'
              : 'text-slate-500'
          }`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
};
