import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils';
import {
  Plus, LayoutGrid, List as ListIcon, Clock, MapPin,
  CalendarDays, Edit3, Trash2, X,
  ChevronRight, ChevronLeft, Users, FileText, Zap, CheckCircle,
  RefreshCw, Search, ChevronDown, Filter,
  Calendar, LayoutGrid as YearIcon, Settings, ShieldAlert, Moon, Home, Check, Map
} from 'lucide-react';

// ─── Config ───────────────────────────────────────────────────────────────────
const TYPE_CFG: Record<string, { label: string; color: string; bg: string; border: string; accent: string }> = {
  consultation: { label: 'Consultation', color: 'text-rdc-blue', bg: 'bg-rdc-blue/10', border: 'border-rdc-blue/30', accent: 'bg-rdc-blue' },
  surgery: { label: 'Chirurgie', color: 'text-rose-500', bg: 'bg-rose-500/10', border: 'border-rose-500/30', accent: 'bg-rose-500' },
  telemedicine: { label: 'Télémédecine', color: 'text-purple-500', bg: 'bg-purple-500/10', border: 'border-purple-500/30', accent: 'bg-purple-500' },
  unavailable: { label: 'Indisponible', color: 'text-text-secondary', bg: 'bg-bg-secondary', border: 'border-border-default', accent: 'bg-text-tertiary' },
};

const EVENT_TYPES = ['ALL', 'consultation', 'surgery', 'telemedicine', 'unavailable'] as const;
type FilterType = typeof EVENT_TYPES[number];
type ViewMode = 'calendar' | 'grid' | 'list';

const FR_DAYS        = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
const FR_MONTHS      = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const formatFullDate = (d: string | Date) => {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};
const formatTime = (d: string | Date) => {
  const date = typeof d === 'string' ? new Date(d) : d;
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
};
const isUpcoming = (d: string | Date) => new Date(d) > new Date();

function TypeBadge({ type, size = 'sm' }: { type: string; size?: 'xs' | 'sm' }) {
  const cfg = TYPE_CFG[type] || TYPE_CFG.consultation;
  return (
    <span className={cn(
      'inline-flex items-center gap-1 rounded-full border font-black uppercase tracking-widest',
      size === 'xs' ? 'px-1.5 py-0.5 text-[7px]' : 'px-2.5 py-1 text-[8px]',
      cfg.bg, cfg.color, cfg.border
    )}>
      {type === 'unavailable' ? <Clock size={size === 'xs' ? 7 : 9} /> : <CheckCircle size={size === 'xs' ? 7 : 9} />}
      {cfg.label}
    </span>
  );
}

// ─── Mock Data ───────────────────────────────────────────────────────────────
const now = new Date();
const MOCK_EVENTS = [
  { id: '1', title: 'Consultation Générale - Jean M.', date: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 10, 0).toISOString(), type: 'consultation', location: 'Clinique Gombé', duration: '1h' },
  { id: '2', title: 'Chirurgie - Marie K.', date: new Date(now.getFullYear(), now.getMonth(), now.getDate(), 14, 0).toISOString(), type: 'surgery', location: 'Polyclinique Limete', duration: '3h30' },
  { id: '3', title: 'Télémédecine - Paul L.', date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 9, 0).toISOString(), type: 'telemedicine', location: 'En ligne', duration: '1h' },
  { id: '4', title: 'Garde de Nuit', date: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2, 20, 0).toISOString(), type: 'unavailable', location: 'Hôpital Central', duration: '12h' }
];

// ─── Event Modal ────────────────────────────────────────────────────────────
function EventModal({
  viewing, editing, form, setForm, onClose, onSubmit, isSubmitting
}: {
  viewing: any | null;
  editing: any | null;
  form: any;
  setForm: (fn: (f: any) => any) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isSubmitting: boolean;
}) {
  const isView = viewing && !editing;
  const isEdit = !!editing;

  const inputCls = "w-full bg-bg-secondary border border-border-default rounded-xl py-2.5 px-4 text-sm text-text-primary focus:border-rdc-blue focus:ring-1 focus:ring-rdc-blue/20 outline-none transition-all placeholder:text-text-secondary";

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[120] bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
        className="fixed inset-0 z-[130] flex items-center justify-center p-4 pointer-events-none"
      >
        <div className="pointer-events-auto w-full max-w-2xl bg-bg-primary border border-border-default rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
          {/* Header */}
          <div className={cn(
            'flex items-center justify-between px-7 py-5 border-b border-border-default flex-shrink-0',
            isView && viewing ? (TYPE_CFG[viewing.type]?.bg || 'bg-bg-secondary/40') : 'bg-bg-secondary/40'
          )}>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-text-primary">
                {isView ? 'Détails de l\'Événement' : isEdit ? 'Modifier l\'Événement' : 'Nouvel Événement'}
              </h3>
              <p className="text-[9px] font-black text-rdc-blue uppercase tracking-widest mt-0.5">
                Mon Planning
              </p>
            </div>
            <button aria-label="Fermer" title="Fermer" onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full border border-border-default text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-all">
              <X size={15} />
            </button>
          </div>

          <div className="overflow-y-auto flex-1">
            {isView && viewing ? (
              <div className="p-7 space-y-5">
                <div className={cn('h-1 w-full rounded-full', TYPE_CFG[viewing.type]?.accent || 'bg-rdc-blue')} />
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-text-primary leading-tight">{viewing.title}</h2>
                  <div className="mt-2"><TypeBadge type={viewing.type} /></div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: <CalendarDays size={13} className="text-rdc-blue" />, label: 'Date', value: formatFullDate(viewing.date) },
                    { icon: <Clock size={13} className="text-emerald-500" />, label: 'Heure & Durée', value: `${formatTime(viewing.date)} · ${viewing.duration || '-'}` },
                    { icon: <MapPin size={13} className="text-rose-500" />, label: 'Lieu', value: viewing.location || '-' },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3 p-3 rounded-xl bg-bg-secondary border border-border-default">
                      <div className="w-7 h-7 rounded-lg bg-bg-primary border border-border-default flex items-center justify-center flex-shrink-0 mt-0.5">{icon}</div>
                      <div className="min-w-0">
                        <div className="text-[8px] font-black uppercase tracking-widest text-text-secondary mb-0.5">{label}</div>
                        <div className="text-[11px] font-bold text-text-primary leading-tight">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="p-7 space-y-4">
                <div>
                  <label className="block text-[8px] font-black uppercase tracking-widest text-text-secondary mb-1.5">Titre *</label>
                  <input required value={form.title} onChange={e => setForm((f: any) => ({ ...f, title: e.target.value }))} placeholder="Titre..." className={inputCls} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[8px] font-black uppercase tracking-widest text-text-secondary mb-1.5">Date & Heure *</label>
                    <input required type="datetime-local" value={form.date} onChange={e => setForm((f: any) => ({ ...f, date: e.target.value }))} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[8px] font-black uppercase tracking-widest text-text-secondary mb-1.5">Type</label>
                    <select value={form.type} onChange={e => setForm((f: any) => ({ ...f, type: e.target.value as any }))} className={inputCls}>
                      <option value="consultation">Consultation</option>
                      <option value="surgery">Chirurgie</option>
                      <option value="telemedicine">Télémédecine</option>
                      <option value="unavailable">Indisponibilité</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[8px] font-black uppercase tracking-widest text-text-secondary mb-1.5">Lieu</label>
                    <input value={form.location} onChange={e => setForm((f: any) => ({ ...f, location: e.target.value }))} placeholder="Cabinet, Hôpital..." className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-[8px] font-black uppercase tracking-widest text-text-secondary mb-1.5">Durée</label>
                    <input value={form.duration} onChange={e => setForm((f: any) => ({ ...f, duration: e.target.value }))} placeholder="ex: 2h" className={inputCls} />
                  </div>
                </div>
                
                <div className="flex gap-3 pt-1">
                  <button type="button" onClick={onClose} className="flex-1 py-3 rounded-2xl border border-border-default text-text-secondary hover:text-text-primary text-[10px] font-black uppercase tracking-widest transition-all">Annuler</button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl bg-rdc-blue text-white text-[10px] font-black uppercase tracking-widest hover:bg-rdc-blue/90 transition-all disabled:opacity-50 shadow-lg shadow-rdc-blue/20">
                    {isSubmitting ? <><RefreshCw size={13} className="animate-spin" /> Traitement…</> : isEdit ? <><CheckCircle size={13} /> Enregistrer</> : <><Plus size={13} /> Ajouter</>}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}

// ─── Composant principal ──────────────────────────────────────────────────────
export default function ProPlanningTab() {
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [view, setView] = useState<ViewMode>('calendar');
  const [calendarScale, setCalendarScale] = useState<'month' | 'year'>('month');
  const [search, setSearch] = useState('');
  
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [viewing, setViewing] = useState<any | null>(null);
  const [selectedDayEvents, setSelectedDayEvents] = useState<{ date: Date; events: any[] } | null>(null);
  
  const [radius, setRadius] = useState(15);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [acceptsEmergencies, setAcceptsEmergencies] = useState(true);
  const [acceptsOnCall, setAcceptsOnCall] = useState(true);
  const [acceptsHomeCare, setAcceptsHomeCare] = useState(true);
  const [coveredZones, setCoveredZones] = useState<string[]>(['Gombe', 'Ngaliema']);
  const [zoneInput, setZoneInput] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    title: '', date: '', type: 'unavailable' as FilterType, location: '', duration: '1h'
  });

  // Calendar state
  const today = new Date();
  const [calendarDate, setCalendarDate] = useState({ year: today.getFullYear(), month: today.getMonth() });

  // ── Filtered events ──────────────────────────────────────────
  const filtered = useMemo(() =>
    events
      .filter(e => filter === 'ALL' || e.type === filter)
      .filter(e => !search || e.title.toLowerCase().includes(search.toLowerCase()) || e.location?.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [events, filter, search]);

  // KPIs
  const total         = events.length;
  const upcoming      = events.filter(e => isUpcoming(e.date)).length;
  const surgeries     = events.filter(e => e.type === 'surgery').length;
  const consultations = events.filter(e => e.type === 'consultation').length;

  // Calendar days grid
  const calendarDays = useMemo(() => {
    const { year, month } = calendarDate;
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    const cells: { date: Date; isCurrentMonth: boolean }[] = [];
    for (let i = startOffset - 1; i >= 0; i--)
      cells.push({ date: new Date(year, month - 1, daysInPrevMonth - i), isCurrentMonth: false });
    for (let d = 1; d <= daysInMonth; d++)
      cells.push({ date: new Date(year, month, d), isCurrentMonth: true });
    for (let d = 1; d <= 42 - cells.length; d++)
      cells.push({ date: new Date(year, month + 1, d), isCurrentMonth: false });
    return cells;
  }, [calendarDate]);

  // Events by date key
  const eventsByDate = useMemo(() => {
    const map: Record<string, any[]> = {};
    filtered.forEach(e => {
      const key = e.date?.slice(0, 10);
      if (!key) return;
      if (!map[key]) map[key] = [];
      map[key].push(e);
    });
    return map;
  }, [filtered]);

  const todayKey = today.toISOString().slice(0, 10);

  const prevPeriod = () => {
    if (calendarScale === 'month') setCalendarDate(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { year: c.year, month: c.month - 1 });
    else setCalendarDate(c => ({ ...c, year: c.year - 1 }));
  };
  const nextPeriod = () => {
    if (calendarScale === 'month') setCalendarDate(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { year: c.year, month: c.month + 1 });
    else setCalendarDate(c => ({ ...c, year: c.year + 1 }));
  };

  // ── Handlers ─────────────────────────────────────────────────
  const closeModal = () => { setShowModal(false); setViewing(null); setEditing(null); };
  const openCreate = () => {
    setEditing(null); setViewing(null);
    setForm({ title: '', date: '', type: 'unavailable', location: '', duration: '1h' });
    setShowModal(true);
  };
  const openView = (e: any) => { setViewing(e); setEditing(null); setShowModal(true); };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      if (editing) {
        setEvents(prev => prev.map(ev => ev.id === editing.id ? { ...ev, ...form } : ev));
      } else {
        setEvents(prev => [...prev, { id: Math.random().toString(), ...form }]);
      }
      setIsSubmitting(false);
      closeModal();
    }, 500);
  };

  const filterLabel = filter === 'ALL' ? 'Tous' : TYPE_CFG[filter]?.label || 'Filtrer';

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden px-2 sm:px-4 pb-2 sm:pb-4 pt-0">

      {/* ══ KPI strip ═══════════════════════════════════════════════════════════════ */}
      <div className="flex-shrink-0 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label: 'Total Missions', value: total, icon: <CalendarDays size={13} />, color: 'text-text-primary', bg: 'bg-bg-secondary', border: 'border-border-default' },
          { label: 'À venir', value: upcoming, icon: <CheckCircle size={13} />, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/5', border: 'border-emerald-500/20' },
          { label: 'Consultations', value: consultations, icon: <CheckCircle size={13} />, color: 'text-rdc-blue', bg: 'bg-rdc-blue/5', border: 'border-rdc-blue/20' },
          { label: 'Chirurgies', value: surgeries, icon: <Zap size={13} />, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/5', border: 'border-rose-500/20' },
        ].map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
            className={cn('rounded-2xl border-2 border-dashed px-4 py-3 flex items-center gap-3', s.bg, s.border)}>
            <div className={cn('flex-shrink-0', s.color)}>{s.icon}</div>
            <div>
              <div className={cn('text-2xl font-display font-black leading-none', s.color)}>{s.value}</div>
              <div className="text-[8px] font-black uppercase tracking-widest text-text-secondary mt-0.5">{s.label}</div>
            </div>
          </motion.div>
        ))}
      </div>



      {/* ══ TOOLBAR ═════════════════════════════════════════════════════ */}
      <div className="flex flex-wrap gap-3 items-center justify-between flex-shrink-0">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {view === 'calendar' ? (
              <div className="flex items-center gap-2">
                <button aria-label="Période précédente" title="Période précédente" onClick={prevPeriod} className="p-2 rounded-xl border border-border-default text-text-secondary hover:border-rdc-blue hover:text-rdc-blue transition-all">
                  <ChevronLeft size={16} />
                </button>

                <div className="flex items-center gap-2 sm:gap-3">
                  <motion.h3 key={`${calendarDate.year}-${calendarDate.month}-${calendarScale}`} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-sm font-black uppercase tracking-widest text-text-primary min-w-[100px] text-center">
                    {calendarScale === 'month' ? `${FR_MONTHS[calendarDate.month]} ${calendarDate.year}` : `${calendarDate.year}`}
                  </motion.h3>

                  {/* Filter dropdown inside calendar */}
                  <div className="relative">
                    <button onClick={() => setShowFilterMenu(v => !v)} className={cn('flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[8px] font-black uppercase tracking-widest transition-all', filter !== 'ALL' ? 'border-rdc-blue bg-rdc-blue/10 text-rdc-blue' : 'border-border-default bg-bg-secondary text-text-secondary hover:border-rdc-blue/30')}>
                      <Filter size={10} /> {filterLabel} <ChevronDown size={9} className={cn('transition-transform', showFilterMenu && 'rotate-180')} />
                    </button>
                    <AnimatePresence>
                      {showFilterMenu && (
                        <>
                          <div className="fixed inset-0 z-[50]" onClick={() => setShowFilterMenu(false)} />
                          <motion.div initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }} className="absolute left-0 top-full mt-1.5 z-[60] bg-bg-primary border border-border-default rounded-xl shadow-xl py-1 min-w-[180px]">
                            {EVENT_TYPES.map(t => (
                              <button key={t} onClick={() => { setFilter(t); setShowFilterMenu(false); }} className={cn('w-full text-left px-4 py-2.5 text-[9px] font-black uppercase tracking-widest transition-colors flex items-center gap-2', filter === t ? 'text-rdc-blue bg-rdc-blue/5' : 'text-text-secondary hover:bg-bg-secondary')}>
                                {t !== 'ALL' && <span className={cn('w-2 h-2 rounded-full', TYPE_CFG[t]?.accent || 'bg-border-default')} />}
                                {t === 'ALL' ? 'Tous' : TYPE_CFG[t]?.label}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mois / Année toggle */}
                  <div className="flex bg-bg-secondary p-0.5 rounded-lg border border-border-default">
                    <button onClick={() => setCalendarScale('month')} className={cn('px-2.5 py-1 rounded-md text-[8px] font-black uppercase tracking-widest transition-all', calendarScale === 'month' ? 'bg-rdc-blue text-white shadow' : 'text-text-secondary hover:text-text-primary')}>Mois</button>
                    <button onClick={() => setCalendarScale('year')} className={cn('px-2.5 py-1 rounded-md text-[8px] font-black uppercase tracking-widest transition-all', calendarScale === 'year' ? 'bg-rdc-blue text-white shadow' : 'text-text-secondary hover:text-text-primary')}>Année</button>
                  </div>
                </div>

                <button aria-label="Période suivante" title="Période suivante" onClick={nextPeriod} className="p-2 rounded-xl border border-border-default text-text-secondary hover:border-rdc-blue hover:text-rdc-blue transition-all">
                  <ChevronRight size={16} />
                </button>
              </div>
          ) : (
            <>
              {/* Search */}
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une mission…"
                  className="w-full pl-8 pr-3 py-2 bg-bg-secondary border border-border-default rounded-xl text-sm text-text-primary placeholder:text-text-secondary focus:border-rdc-blue outline-none transition-all" />
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* View toggle */}
          <div className="flex bg-bg-secondary p-0.5 rounded-xl border border-border-default">
            <button aria-label="Vue calendrier" title="Vue calendrier" onClick={() => setView('calendar')} className={cn('flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all', view === 'calendar' ? 'bg-rdc-blue text-white shadow' : 'text-text-secondary hover:text-text-primary')}>
              <Calendar size={12} /> <span className="hidden sm:inline">Calendrier</span>
            </button>
            <button aria-label="Vue grille" title="Vue grille" onClick={() => setView('grid')} className={cn('p-2 rounded-lg transition-all', view === 'grid' ? 'bg-rdc-blue text-white shadow' : 'text-text-secondary hover:text-text-primary')}>
              <LayoutGrid size={13} />
            </button>
            <button aria-label="Vue liste" title="Vue liste" onClick={() => setView('list')} className={cn('p-2 rounded-lg transition-all', view === 'list' ? 'bg-rdc-blue text-white shadow' : 'text-text-secondary hover:text-text-primary')}>
              <ListIcon size={13} />
            </button>
          </div>

          <button aria-label="Paramètres de Disponibilité" title="Paramètres de Disponibilité" onClick={() => setShowSettingsModal(true)} className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all border border-border-default bg-bg-secondary text-text-secondary hover:text-text-primary hover:border-rdc-blue/30 ml-1">
            <Settings size={12} /> <span className="hidden sm:inline">Disponibilité</span>
          </button>

          <button onClick={openCreate} className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-xl bg-rdc-blue text-white text-[9px] font-black uppercase tracking-widest hover:bg-rdc-blue/90 transition-all shadow-lg shadow-rdc-blue/20">
            <Plus size={14} /> <span className="hidden sm:inline">Nouveau</span><span className="sm:hidden">Nouveau</span>
          </button>
        </div>
      </div>

      {/* Séparateur */}
      <div className="w-full h-px bg-border-default my-2 flex-shrink-0" />

      {/* ══ Content ═════════════════════════════════════════════════════ */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">

          {/* ── VUE CALENDRIER ── */}
          {view === 'calendar' && (
            <motion.div key="calendar" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="h-full flex flex-col gap-2">

              <AnimatePresence mode="wait">

                {/* Vue MOIS */}
                {calendarScale === 'month' && (
                  <motion.div key="month" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.15 }} className="flex-1 min-h-0 flex flex-col gap-1">
                    {/* Day labels */}
                    <div className="flex-shrink-0 grid grid-cols-7 gap-1">
                      {FR_DAYS.map(d => (
                        <div key={d} className="text-center text-[8px] font-black uppercase tracking-widest text-text-secondary py-1">{d}</div>
                      ))}
                    </div>
                    {/* Grid */}
                    <div className="flex-1 min-h-0">
                      <div className="grid grid-cols-7 grid-rows-6 gap-1 h-full">
                        {calendarDays.map((cell, idx) => {
                          const key = cell.date.toISOString().slice(0, 10);
                          const dayEvents = eventsByDate[key] || [];
                          const isTodayCell = key === todayKey;
                          return (
                            <motion.div key={idx} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: idx * 0.003 }}
                              onClick={() => {
                                if (dayEvents.length > 0 && cell.isCurrentMonth) {
                                  if (dayEvents.length === 1) {
                                    openView(dayEvents[0]);
                                  } else {
                                    setSelectedDayEvents({ date: cell.date, events: dayEvents });
                                  }
                                }
                              }}
                              className={cn('rounded-xl border p-1.5 flex flex-col gap-0.5 transition-all overflow-hidden text-left',
                                cell.isCurrentMonth ? 'bg-bg-secondary/60 border-border-default' : 'bg-transparent border-transparent opacity-30',
                                isTodayCell && 'border-rdc-blue/50 bg-rdc-blue/5',
                                dayEvents.length > 0 && cell.isCurrentMonth && 'cursor-pointer hover:border-rdc-blue/30 hover:shadow-lg'
                              )}>
                              <div className={cn('w-6 h-6 rounded-lg flex items-center justify-center text-[11px] font-black leading-none self-start flex-shrink-0',
                                isTodayCell ? 'bg-rdc-blue text-white' : 'text-text-primary')}>
                                {cell.date.getDate()}
                              </div>
                              <div className="flex flex-col gap-0.5 overflow-hidden flex-1 pointer-events-none">
                                {dayEvents.slice(0, 3).map((s, i) => {
                                  const cfg = TYPE_CFG[s.type] || TYPE_CFG.consultation;
                                  return (
                                    <div key={s.id || i}
                                      className={cn('w-full text-left px-1.5 py-0.5 rounded-md text-[7.5px] font-bold truncate border', cfg.bg, cfg.color, cfg.border)}>
                                      <span className="flex items-center gap-0.5">
                                        <span className={cn('inline-block w-1.5 h-1.5 rounded-full flex-shrink-0', cfg.accent)} />
                                        <span className="truncate">{s.title}</span>
                                      </span>
                                    </div>
                                  );
                                })}
                                {dayEvents.length > 3 && (
                                  <span className="text-[7px] font-black text-text-secondary px-1 pointer-events-none">+{dayEvents.length - 3}</span>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Vue ANNÉE */}
                {calendarScale === 'year' && (
                  <motion.div key="year" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.15 }} className="flex-1 min-h-0">
                    <div className="grid grid-cols-4 grid-rows-3 gap-3 h-full">
                      {FR_MONTHS.map((monthName, mIdx) => {
                        const isCurrentMonth = mIdx === today.getMonth() && calendarDate.year === today.getFullYear();
                        const monthEvents = events.filter(s => {
                          const d = new Date(s.date);
                          return d.getFullYear() === calendarDate.year && d.getMonth() === mIdx && (filter === 'ALL' || s.type === filter);
                        });
                        const mCons = monthEvents.filter(s => s.type === 'consultation').length;
                        const mSurg = monthEvents.filter(s => s.type === 'surgery').length;
                        const mUnav = monthEvents.filter(s => s.type === 'unavailable').length;
                        const mTotal = monthEvents.length;
                        
                        return (
                          <motion.button key={mIdx} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: mIdx * 0.03 }}
                            onClick={() => { setCalendarDate(c => ({ ...c, month: mIdx })); setCalendarScale('month'); }}
                            className={cn('rounded-2xl border p-4 flex flex-col justify-between text-left transition-all hover:border-rdc-blue/50 hover:bg-rdc-blue/5 group',
                              isCurrentMonth ? 'border-rdc-blue/40 bg-rdc-blue/5' : 'border-border-default bg-bg-secondary/50',
                              mTotal === 0 && 'opacity-50'
                            )}>
                            <div>
                              <div className={cn('text-[11px] font-black uppercase tracking-widest', isCurrentMonth ? 'text-rdc-blue' : 'text-text-primary group-hover:text-rdc-blue transition-colors')}>{monthName}</div>
                              {isCurrentMonth && <div className="text-[7px] font-black uppercase tracking-widest text-rdc-blue/60 mt-0.5">Mois actuel</div>}
                            </div>
                            {mTotal > 0 ? (
                              <div className="space-y-1 mt-2">
                                <div className="text-[10px] font-black text-text-primary">{mTotal} événement{mTotal > 1 ? 's' : ''}</div>
                                <div className="flex gap-1 flex-wrap">
                                  {mCons > 0 && (
                                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-rdc-blue/10 border border-rdc-blue/20 text-[7px] font-black text-rdc-blue">
                                      {mCons}
                                    </span>
                                  )}
                                  {mSurg > 0 && (
                                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-rose-500/10 border border-rose-500/20 text-[7px] font-black text-rose-600">
                                      {mSurg}
                                    </span>
                                  )}
                                  {mUnav > 0 && (
                                    <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-bg-secondary border border-border-default text-[7px] font-black text-text-secondary">
                                      {mUnav}
                                    </span>
                                  )}
                                </div>
                                <div className="flex gap-0.5 h-1 rounded-full overflow-hidden mt-1">
                                  {mCons > 0 && <div className="bg-rdc-blue rounded-full" style={{ flex: Math.min(mCons, 31) }} />}
                                  {mSurg > 0 && <div className="bg-rose-500 rounded-full" style={{ flex: Math.min(mSurg, 31) }} />}
                                  {mUnav > 0 && <div className="bg-text-tertiary rounded-full" style={{ flex: Math.min(mUnav, 31) }} />}
                                </div>
                              </div>
                            ) : (
                              <div className="text-[9px] font-bold text-text-tertiary">Aucun événement</div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* ── AUTRES VUES (Liste, Grille) ── */}
          {view === 'grid' && (
            <motion.div key="grid" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="h-full overflow-y-auto pr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {filtered.map(e => {
                  const cfg = TYPE_CFG[e.type] || TYPE_CFG.consultation;
                  return (
                    <div key={e.id} onClick={() => openView(e)} className="flex flex-col bg-bg-primary border border-border-default rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-rdc-blue/30 transition-all cursor-pointer group relative overflow-hidden">
                      <div className={cn('absolute top-0 left-0 w-1 h-full', cfg.accent)} />
                      <div className="flex justify-between items-start mb-3 pl-2">
                        <TypeBadge type={e.type} />
                        <div className="text-[10px] text-text-tertiary font-mono">{formatTime(e.date)}</div>
                      </div>
                      <div className="pl-2">
                        <h4 className="text-sm font-black text-text-primary mb-1 group-hover:text-rdc-blue transition-colors truncate">{e.title}</h4>
                        <div className="flex items-center gap-1.5 text-[10px] font-medium text-text-secondary mb-1">
                          <CalendarDays size={12} className="text-text-tertiary" /> {formatFullDate(e.date)}
                        </div>
                        {e.location && (
                          <div className="flex items-center gap-1.5 text-[10px] font-medium text-text-secondary">
                            <MapPin size={12} className="text-text-tertiary" /> <span className="truncate">{e.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {filtered.length === 0 && (
                  <div className="col-span-full py-10 text-center text-[11px] font-bold text-text-tertiary">Aucun événement trouvé.</div>
                )}
              </div>
            </motion.div>
          )}

          {view === 'list' && (
            <motion.div key="list" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }} className="h-full overflow-y-auto pr-2">
              <div className="flex flex-col gap-2">
                {filtered.map(e => {
                  const cfg = TYPE_CFG[e.type] || TYPE_CFG.consultation;
                  return (
                    <div key={e.id} onClick={() => openView(e)} className="flex items-center justify-between p-3 rounded-xl bg-bg-primary border border-border-default hover:border-rdc-blue/30 transition-all cursor-pointer group">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', cfg.bg, cfg.color)}>
                          <CalendarDays size={16} />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-black text-text-primary group-hover:text-rdc-blue transition-colors truncate">{e.title}</div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-medium text-text-secondary mt-0.5">
                            <span className="flex items-center gap-1"><CalendarDays size={10} /> {formatFullDate(e.date)} à {formatTime(e.date)}</span>
                            {e.location && <span className="flex items-center gap-1 truncate"><MapPin size={10} /> {e.location}</span>}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0 pl-2">
                        <div className="hidden sm:block"><TypeBadge type={e.type} /></div>
                        <ChevronRight size={16} className="text-text-tertiary group-hover:text-rdc-blue transition-colors" />
                      </div>
                    </div>
                  );
                })}
                {filtered.length === 0 && (
                  <div className="py-10 text-center text-[11px] font-bold text-text-tertiary">Aucun événement trouvé.</div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showModal && (
        <EventModal
          viewing={viewing}
          editing={editing}
          form={form}
          setForm={setForm}
          onClose={closeModal}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      )}
      
      {/* Multi-events Modal (when clicking a day with multiple events) */}
      <AnimatePresence>
        {selectedDayEvents && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedDayEvents(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-bg-primary border border-border-default rounded-3xl p-6 shadow-2xl w-full max-w-md">
              <h3 className="text-lg font-black uppercase tracking-tight text-text-primary mb-4 border-b border-border-default pb-4">
                Événements du {selectedDayEvents.date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' })}
              </h3>
              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-2">
                {selectedDayEvents.events.map((e) => {
                  const cfg = TYPE_CFG[e.type] || TYPE_CFG.consultation;
                  return (
                    <button key={e.id} onClick={() => { setSelectedDayEvents(null); openView(e); }} className="w-full flex items-center gap-3 p-3 rounded-xl border border-border-default hover:border-rdc-blue/30 bg-bg-secondary text-left transition-colors group">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', cfg.bg, cfg.color)}><CalendarDays size={14} /></div>
                      <div>
                        <div className="text-xs font-bold text-text-primary group-hover:text-rdc-blue transition-colors truncate">{e.title}</div>
                        <div className="text-[10px] text-text-secondary mt-0.5">{formatTime(e.date)}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <button onClick={() => setSelectedDayEvents(null)} className="w-full mt-4 py-3 rounded-2xl border border-border-default text-text-secondary hover:bg-bg-secondary text-[10px] font-black uppercase tracking-widest transition-all">Fermer</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* Modal Paramètres de Disponibilité */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowSettingsModal(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-bg-primary border border-border-default rounded-3xl p-6 shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col">
              <div className="flex items-center justify-between mb-6 flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rdc-blue/10 flex items-center justify-center text-rdc-blue">
                    <Settings size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-tight text-text-primary">Disponibilité</h3>
                    <p className="text-[10px] text-text-secondary">Gérez vos préférences</p>
                  </div>
                </div>
                <button onClick={() => setShowSettingsModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-bg-secondary text-text-secondary hover:text-text-primary transition-colors">
                  <X size={14} />
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                {/* Gardes & Urgences */}
                <div className="space-y-3">
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-text-secondary border-b border-border-default pb-2">Gardes & Urgences</h4>
                  
                  <button onClick={() => setAcceptsEmergencies(!acceptsEmergencies)} className="w-full flex items-center justify-between p-3 rounded-xl bg-bg-secondary border border-border-default hover:border-rdc-blue/30 transition-all text-left">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', acceptsEmergencies ? 'bg-rose-500/10 text-rose-500' : 'bg-bg-primary text-text-tertiary')}>
                        <ShieldAlert size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-text-primary">Urgences vitales</div>
                        <div className="text-[9px] text-text-secondary">Accepter les requêtes CRITICAL</div>
                      </div>
                    </div>
                    <div className={cn('w-8 h-4 rounded-full p-0.5 transition-colors', acceptsEmergencies ? 'bg-rose-500' : 'bg-border-default')}>
                      <div className={cn('w-3 h-3 rounded-full bg-white transition-transform', acceptsEmergencies ? 'translate-x-4' : 'translate-x-0')} />
                    </div>
                  </button>

                  <button onClick={() => setAcceptsOnCall(!acceptsOnCall)} className="w-full flex items-center justify-between p-3 rounded-xl bg-bg-secondary border border-border-default hover:border-rdc-blue/30 transition-all text-left">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', acceptsOnCall ? 'bg-purple-500/10 text-purple-500' : 'bg-bg-primary text-text-tertiary')}>
                        <Moon size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-text-primary">Gardes de nuit</div>
                        <div className="text-[9px] text-text-secondary">Disponibilité pour les astreintes</div>
                      </div>
                    </div>
                    <div className={cn('w-8 h-4 rounded-full p-0.5 transition-colors', acceptsOnCall ? 'bg-purple-500' : 'bg-border-default')}>
                      <div className={cn('w-3 h-3 rounded-full bg-white transition-transform', acceptsOnCall ? 'translate-x-4' : 'translate-x-0')} />
                    </div>
                  </button>
                </div>

                {/* Domicile */}
                <div className="space-y-3">
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-text-secondary border-b border-border-default pb-2">Prestations à domicile</h4>
                  
                  <button onClick={() => setAcceptsHomeCare(!acceptsHomeCare)} className="w-full flex items-center justify-between p-3 rounded-xl bg-bg-secondary border border-border-default hover:border-rdc-blue/30 transition-all text-left">
                    <div className="flex items-center gap-3">
                      <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center', acceptsHomeCare ? 'bg-emerald-500/10 text-emerald-500' : 'bg-bg-primary text-text-tertiary')}>
                        <Home size={14} />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-text-primary">Soins à domicile</div>
                        <div className="text-[9px] text-text-secondary">Déplacements chez le patient</div>
                      </div>
                    </div>
                    <div className={cn('w-8 h-4 rounded-full p-0.5 transition-colors', acceptsHomeCare ? 'bg-emerald-500' : 'bg-border-default')}>
                      <div className={cn('w-3 h-3 rounded-full bg-white transition-transform', acceptsHomeCare ? 'translate-x-4' : 'translate-x-0')} />
                    </div>
                  </button>

                  <AnimatePresence>
                    {acceptsHomeCare && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden pt-2">
                        {/* Rayon */}
                        <div className="p-3 rounded-xl bg-bg-primary border border-border-default space-y-3">
                          <div className="flex justify-between items-center text-[10px] font-bold text-text-primary">
                            <span className="flex items-center gap-1.5"><MapPin size={12} className="text-text-tertiary"/> Rayon maximum</span>
                            <span className="text-rdc-blue bg-rdc-blue/10 px-2 py-0.5 rounded-md">{radius} km</span>
                          </div>
                          <input type="range" min="1" max="50" step="1" value={radius} onChange={e => setRadius(parseInt(e.target.value))} className="w-full accent-rdc-blue cursor-pointer" />
                        </div>
                        
                        {/* Zones */}
                        <div className="p-3 rounded-xl bg-bg-primary border border-border-default space-y-3">
                          <label className="flex items-center gap-1.5 text-[10px] font-bold text-text-primary"><Map size={12} className="text-text-tertiary"/> Zones couvertes</label>
                          <div className="flex flex-wrap gap-1.5">
                            {coveredZones.map(zone => (
                              <span key={zone} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rdc-blue/10 text-rdc-blue text-[9px] font-black uppercase tracking-widest">
                                {zone}
                                <button onClick={() => setCoveredZones(prev => prev.filter(z => z !== zone))} className="hover:text-rdc-blue/50"><X size={10} /></button>
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <input 
                              value={zoneInput} 
                              onChange={e => setZoneInput(e.target.value)} 
                              onKeyDown={e => {
                                if (e.key === 'Enter' && zoneInput.trim()) {
                                  e.preventDefault();
                                  if (!coveredZones.includes(zoneInput.trim())) {
                                    setCoveredZones([...coveredZones, zoneInput.trim()]);
                                  }
                                  setZoneInput('');
                                }
                              }}
                              placeholder="Ajouter une commune (ex: Gombe)" 
                              className="flex-1 bg-bg-secondary border border-border-default rounded-lg px-3 py-1.5 text-[11px] text-text-primary focus:border-rdc-blue outline-none placeholder:text-text-tertiary"
                            />
                            <button 
                              onClick={() => {
                                if (zoneInput.trim() && !coveredZones.includes(zoneInput.trim())) {
                                  setCoveredZones([...coveredZones, zoneInput.trim()]);
                                  setZoneInput('');
                                }
                              }}
                              className="px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-default text-text-secondary hover:text-text-primary hover:border-rdc-blue text-[11px] font-bold transition-colors">
                              Ajouter
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <div className="flex gap-2 mt-6 flex-shrink-0 pt-4 border-t border-border-default">
                <button onClick={() => setShowSettingsModal(false)} className="flex-1 py-3 rounded-xl bg-rdc-blue text-white hover:bg-rdc-blue/90 text-[10px] font-black uppercase tracking-widest transition-all shadow-md shadow-rdc-blue/20">Enregistrer les préférences</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
