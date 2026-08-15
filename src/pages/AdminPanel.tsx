import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, Users, Building2, Target, CalendarDays,
  ShieldAlert, Briefcase, FileText, Heart, Activity, Shield,
  Search, PanelLeftClose, PanelLeftOpen, LogOut, Globe, CircleDot, Map as MapIcon, ChevronRight, BookOpen,
  Moon, Sun, User, Bell, Menu
} from 'lucide-react';

interface PageProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

import DashboardTab from '../features/alliance/tabs/DashboardTab';
import ApplicationsTab from '../features/alliance/tabs/ApplicationsTab';
import DirectoryTab from '../features/alliance/tabs/DirectoryTab';
import InterventionsTab from '../features/alliance/tabs/InterventionsTab';
import QualityTab from '../features/alliance/tabs/QualityTab';
import BillingTab from '../features/alliance/tabs/BillingTab';
import ComplianceTab from '../features/alliance/tabs/ComplianceTab';
import UsersManagementTab from '../features/alliance/tabs/UsersManagementTab';
import NotificationsTab from '../features/alliance/tabs/NotificationsTab';

import ProDashboardTab from '../features/alliance/tabs/ProDashboardTab';
import ProPlanningTab from '../features/alliance/tabs/ProPlanningTab';
import ProMissionsTab from '../features/alliance/tabs/ProMissionsTab';
import ProReportsTab from '../features/alliance/tabs/ProReportsTab';
import ProFinancesTab from '../features/alliance/tabs/ProFinancesTab';
import ProDocsTab from '../features/alliance/tabs/ProDocsTab';

import PatientNewRequestTab from '../features/alliance/tabs/PatientNewRequestTab';
import PatientTrackingTab from '../features/alliance/tabs/PatientTrackingTab';
import PatientValidationTab from '../features/alliance/tabs/PatientValidationTab';

const getDirectionTabs = (): { id: string; label: string; icon: React.ReactNode }[] => [
  { id: 'dashboard',     label: 'Dashboard',                   icon: <TrendingUp size={17} /> },
  { id: 'applications',  label: 'Candidatures',                icon: <Users size={17} /> },
  { id: 'users_management', label: 'Gestion Utilisateurs',     icon: <User size={17} /> },
  { id: 'directory',     label: 'Annuaire',                    icon: <Building2 size={17} /> },
  { id: 'interventions', label: 'Interventions',               icon: <Target size={17} /> },
  { id: 'quality',       label: 'Qualité & Évaluations',       icon: <ShieldAlert size={17} /> },
  { id: 'billing',       label: 'Facturation Globale',         icon: <Briefcase size={17} /> },
  { id: 'compliance',    label: 'Conformité Documentaire',     icon: <FileText size={17} /> },
];

const getProTabs = (): { id: string; label: string; icon: React.ReactNode }[] => [
  { id: 'pro_dashboard', label: 'Mon Dashboard',                   icon: <TrendingUp size={17} /> },
  { id: 'pro_planning',  label: 'Mon Planning',                    icon: <CalendarDays size={17} /> },
  { id: 'pro_missions',  label: 'Mes Missions',                    icon: <Target size={17} /> },
  { id: 'pro_reports',   label: 'Rapports',                        icon: <FileText size={17} /> },
  { id: 'pro_finances',  label: 'Mes Finances',                    icon: <Briefcase size={17} /> },
  { id: 'pro_docs',      label: 'Gestion Documentaire',            icon: <BookOpen size={17} /> },
];

const getPatientTabs = (): { id: string; label: string; icon: React.ReactNode }[] => [
  { id: 'pat_new',       label: 'Nouvelle Demande',                icon: <Heart size={17} /> },
  { id: 'pat_tracking',  label: 'Suivi de Demande',                icon: <Activity size={17} /> },
  { id: 'pat_validation',label: 'Validation & Évaluation',         icon: <Shield size={17} /> },
];

function TabContent({ activeTab }: { activeTab: string }) {
  switch (activeTab) {
    case 'dashboard':     return <DashboardTab />;
    case 'applications':  return <ApplicationsTab />;
    case 'users_management': return <UsersManagementTab />;
    case 'directory':     return <DirectoryTab />;
    case 'interventions': return <InterventionsTab />;
    case 'quality':       return <QualityTab />;
    case 'billing':       return <BillingTab />;
    case 'compliance':    return <ComplianceTab />;
    
    case 'pro_dashboard': return <ProDashboardTab />;
    case 'pro_planning':  return <ProPlanningTab />;
    case 'pro_missions':  return <ProMissionsTab />;
    case 'pro_reports':   return <ProReportsTab />;
    case 'pro_finances':  return <ProFinancesTab />;
    case 'pro_docs':      return <ProDocsTab />;
    
    case 'pat_new':       return <PatientNewRequestTab />;
    case 'pat_tracking':  return <PatientTrackingTab />;
    case 'pat_validation':return <PatientValidationTab />;
    case 'notifications': return <NotificationsTab />;
    
    default:              return <DashboardTab />;
  }
}

export default function AdminPanel({ theme, onToggleTheme }: PageProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen]           = useState(false);
  const [showUserMenu, setShowUserMenu]         = useState(false);
  const [showNotificationsMenu, setShowNotificationsMenu] = useState(false);
  const [incomingMission, setIncomingMission] = useState<any | null>(null);

  let currentViewRole: 'DIRECTION' | 'PRO' | 'PATIENT' = 'DIRECTION';
  if (activeTab.startsWith('pro_')) currentViewRole = 'PRO';
  else if (activeTab.startsWith('pat_')) currentViewRole = 'PATIENT';
  
  const DIRECTION_TABS = getDirectionTabs();
  const PRO_TABS = getProTabs();
  const PATIENT_TABS = getPatientTabs();
  
  let navItems = DIRECTION_TABS;
  if (currentViewRole === 'DIRECTION') navItems = DIRECTION_TABS;
  else if (currentViewRole === 'PRO') navItems = PRO_TABS;
  else navItems = PATIENT_TABS;
  
  const activeTabMeta = navItems.find(tab => tab.id === activeTab) ?? (activeTab === 'notifications' ? { id: 'notifications', label: 'Notifications', icon: <Bell size={17} /> } : navItems[0]);

  const handleLogout = () => { navigate('/'); };

  return (
    <div className="h-screen overflow-hidden bg-bg-primary text-text-primary">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            type="button" onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 lg:hidden" />
        )}
      </AnimatePresence>

      {/* ── SIDEBAR ── */}
      <aside className={cn(
        'fixed inset-y-0 left-0 z-50 flex flex-col bg-bg-primary border-r border-border-default transition-all duration-300',
        sidebarCollapsed ? 'w-[64px]' : 'w-[240px]',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>

        {/* Header */}
        <div className={cn('flex items-center gap-3 px-4 h-16 border-b border-border-default flex-shrink-0', sidebarCollapsed && 'justify-center px-0')}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-rdc-blue text-white">
            <MapIcon size={15} />
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold text-rdc-blue uppercase tracking-widest leading-none">
                Alliance
              </p>
              <p className="text-xs font-medium text-text-primary truncate mt-0.5">Polyclinique</p>
            </div>
          )}
          <button
            type="button"
            onClick={() => { if (window.innerWidth < 1024) { setSidebarOpen(false); return; } setSidebarCollapsed(p => !p); }}
            className={cn('flex h-7 w-7 items-center justify-center rounded-lg text-text-tertiary hover:bg-bg-secondary hover:text-text-primary transition-colors flex-shrink-0', sidebarCollapsed && 'mt-0 mx-auto')}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 flex flex-col justify-between py-3 px-3 overflow-y-auto">
          {navItems.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                className={cn(
                  'relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                  sidebarCollapsed && 'justify-center px-0',
                  isActive
                    ? 'bg-rdc-blue/8 text-rdc-blue font-semibold'
                    : 'text-text-tertiary hover:bg-bg-secondary hover:text-text-primary font-medium'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-bar"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full bg-rdc-blue"
                  />
                )}
                <span className={cn('shrink-0', isActive ? 'text-rdc-blue' : 'text-text-tertiary')}>
                  {tab.icon}
                </span>
                {!sidebarCollapsed && (
                  <span className="flex-1 text-left text-[13px]">{tab.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-border-default px-3 py-3 space-y-1 flex-shrink-0">
          <div className="relative">
            <button type="button" onClick={() => setShowUserMenu(p => !p)}
              className={cn('flex w-full items-center gap-3 rounded-lg px-3 py-2 text-text-primary hover:bg-bg-secondary transition-colors', sidebarCollapsed && 'justify-center px-0')}>
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rdc-blue text-white text-[10px] font-bold">
                {currentViewRole === 'DIRECTION' ? 'DR' : currentViewRole === 'PRO' ? 'PR' : 'PT'}
              </div>
              {!sidebarCollapsed && (
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[12px] font-semibold text-text-primary truncate leading-tight">
                    {currentViewRole === 'DIRECTION' ? 'Direction' : currentViewRole === 'PRO' ? 'Professionnel' : 'Patient'}
                  </p>
                  <p className="text-[10px] text-text-tertiary truncate leading-tight">Admin Alliance</p>
                </div>
              )}
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.14 }}
                  className={cn(
                    'absolute z-30 w-48 rounded-xl border border-border-default bg-bg-primary shadow-lg p-1',
                    sidebarCollapsed ? 'bottom-0 left-[calc(100%+8px)]' : 'bottom-[calc(100%+6px)] left-0'
                  )}
                >
                  <button onClick={() => { setShowUserMenu(false); onToggleTheme(); }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium text-text-primary hover:bg-bg-secondary transition-colors">
                    {theme === 'light' ? <Moon size={14} className="text-rdc-blue" /> : <Sun size={14} className="text-rdc-blue" />}
                    Thème Sombre
                  </button>
                  <div className="h-px bg-border-default my-1" />
                  <button onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium text-rdc-red hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <LogOut size={14} /> Déconnexion
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </aside>

      {/* ── MAIN CONTENT ── */}
      <section className={cn('h-screen flex flex-col transition-all duration-300', sidebarCollapsed ? 'lg:pl-[64px]' : 'lg:pl-[240px]')}>

        {/* Topbar */}
        <div className="relative z-40 flex-shrink-0 flex h-12 sm:h-14 items-center justify-between bg-bg-primary/95 backdrop-blur-sm border-b border-border-default px-3 sm:px-4 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button type="button" onClick={() => setSidebarOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-default bg-bg-secondary text-text-secondary hover:text-text-primary hover:border-rdc-blue transition-colors lg:hidden flex-shrink-0 shadow-sm">
              <Menu size={18} />
            </button>
            <h1 className="text-sm sm:text-lg font-semibold text-text-primary truncate">{activeTabMeta?.label ?? 'Dashboard'}</h1>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            
            {currentViewRole === 'PRO' && (
              <button 
                onClick={() => setIncomingMission({
                  id: 'M-' + Math.floor(Math.random()*10000),
                  type: 'Urgence Traumatique',
                  patient: 'Lucas V.',
                  address: 'Polyclinique Limete',
                  distance: '1.2 km',
                  estimatedTime: '5 min'
                })}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 text-xs font-bold transition-colors border border-emerald-500/20"
              >
                <Target size={14} /> Simuler Mission
              </button>
            )}

            {/* Role Switcher in Topbar */}
            <select
              value={currentViewRole}
              onChange={(e) => {
                const role = e.target.value;
                if (role === 'DIRECTION') setActiveTab('dashboard');
                else if (role === 'PRO') setActiveTab('pro_dashboard');
                else setActiveTab('pat_new');
              }}
              className="bg-bg-secondary text-text-primary text-xs sm:text-sm font-medium rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border border-border-default outline-none cursor-pointer hover:border-rdc-blue transition-colors shadow-sm max-w-[120px] sm:max-w-none"
            >
              <option value="DIRECTION">Admin</option>
              <option value="PRO">Pro</option>
              <option value="PATIENT">Patient</option>
            </select>

            <div className="w-px h-5 bg-border-default hidden sm:block"></div>

            <div className="relative">
              <button 
                onClick={() => setShowNotificationsMenu(!showNotificationsMenu)}
                className="relative p-2 text-text-tertiary hover:bg-bg-secondary hover:text-text-primary rounded-lg transition-colors"
              >
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rdc-red rounded-full border border-bg-primary"></span>
              </button>
              
              <AnimatePresence>
                {showNotificationsMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-bg-primary border border-border-default rounded-xl shadow-xl overflow-hidden z-50"
                  >
                    <div className="p-3 border-b border-border-default flex justify-between items-center bg-bg-secondary/50">
                      <span className="font-semibold text-sm">Notifications</span>
                      <span className="text-[10px] bg-rdc-red text-white px-2 py-0.5 rounded-full font-bold">2 Nouvelles</span>
                    </div>
                    <div className="max-h-64 overflow-y-auto custom-scrollbar p-2 space-y-1">
                      <div className="p-2 hover:bg-bg-secondary rounded-lg cursor-pointer transition-colors bg-rdc-blue/5 border border-rdc-blue/10">
                        <p className="text-xs font-semibold text-text-primary">Nouvelle candidature urgente</p>
                        <p className="text-[10px] text-text-tertiary truncate mt-0.5">Le Dr. Kazadi a soumis une candidature...</p>
                      </div>
                      <div className="p-2 hover:bg-bg-secondary rounded-lg cursor-pointer transition-colors bg-rdc-blue/5 border border-rdc-blue/10">
                        <p className="text-xs font-semibold text-text-primary">Mise à jour système</p>
                        <p className="text-[10px] text-text-tertiary truncate mt-0.5">Le système sera en maintenance cette nuit...</p>
                      </div>
                      <div className="p-2 hover:bg-bg-secondary rounded-lg cursor-pointer transition-colors">
                        <p className="text-xs font-semibold text-text-secondary">Paiement validé</p>
                        <p className="text-[10px] text-text-tertiary truncate mt-0.5">La facture #F-2026-001 a été réglée.</p>
                      </div>
                    </div>
                    <div className="p-2 border-t border-border-default bg-bg-secondary/50">
                      <button 
                        onClick={() => {
                          setShowNotificationsMenu(false);
                          setActiveTab('notifications');
                        }}
                        className="w-full py-1.5 text-xs font-semibold text-rdc-blue hover:bg-rdc-blue/10 rounded-lg transition-colors"
                      >
                        Voir tout
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 min-h-0 overflow-hidden px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="h-full">
            <TabContent activeTab={activeTab} />
          </motion.div>
        </div>
      </section>

      {/* Incoming Mission Modal */}
      <AnimatePresence>
        {incomingMission && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 20 }} 
              className="relative bg-bg-primary border border-border-default rounded-[2rem] p-8 shadow-2xl w-full max-w-sm flex flex-col items-center text-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-rose-500/10 to-transparent pointer-events-none" />
              
              {/* Radar pulse animation */}
              <div className="relative w-20 h-20 mb-6">
                <motion.div 
                  animate={{ scale: [1, 1.5, 2], opacity: [0.5, 0.2, 0] }} 
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }} 
                  className="absolute inset-0 bg-rose-500 rounded-full"
                />
                <div className="absolute inset-0 bg-rose-500 rounded-full flex items-center justify-center shadow-lg shadow-rose-500/30">
                  <Bell size={32} className="text-white animate-pulse" />
                </div>
              </div>

              <h2 className="text-2xl font-black uppercase tracking-tight text-text-primary mb-1">Nouvelle Mission</h2>
              <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-6">Priorité Haute</p>

              <div className="w-full bg-bg-secondary border border-border-default rounded-2xl p-4 space-y-4 mb-8 text-left">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-1">Type d'intervention</div>
                  <div className="text-sm font-bold text-text-primary">{incomingMission.type}</div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <div className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-1">Patient</div>
                    <div className="text-sm font-bold text-text-primary">{incomingMission.patient}</div>
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-1">Distance</div>
                    <div className="text-sm font-bold text-text-primary text-emerald-500">{incomingMission.distance} ({incomingMission.estimatedTime})</div>
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-1">Lieu</div>
                  <div className="text-sm font-bold text-text-primary flex items-center gap-1.5"><MapIcon size={14} className="text-rdc-blue" /> {incomingMission.address}</div>
                </div>
              </div>

              <div className="flex w-full gap-3">
                <button 
                  onClick={() => setIncomingMission(null)} 
                  className="flex-1 py-4 rounded-xl border border-border-default bg-bg-secondary text-text-secondary hover:text-text-primary hover:bg-bg-primary text-xs font-black uppercase tracking-widest transition-all"
                >
                  Refuser
                </button>
                <button 
                  onClick={() => setIncomingMission(null)} 
                  className="flex-1 py-4 rounded-xl bg-rdc-blue text-white hover:bg-rdc-blue/90 text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-rdc-blue/30"
                >
                  Accepter
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
