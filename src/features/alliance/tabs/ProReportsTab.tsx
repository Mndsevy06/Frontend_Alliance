import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils';
import { GlassCard, Button } from '../../../components/ui/Layout';
import {
  Search, X, FileText, CheckCircle2, Clock, AlertCircle,
  List as ListIcon, LayoutGrid, Plus, Filter, Check, ChevronLeft, ChevronRight, Table, AlignJustify,
  FileEdit, Edit3, Eye, Download, Calendar
} from 'lucide-react';

// --- MOCK DATA ---
type ReportStatus = 'DRAFT' | 'SUBMITTED' | 'APPROVED';

interface Report {
  id: string;
  ref: string;
  patient: string;
  missionType: string;
  date: string;
  status: ReportStatus;
}

const INITIAL_REPORTS: Report[] = [
  { id: '1', ref: 'REP-2023-001', patient: 'Sophie T.', missionType: 'Consultation Générale', date: '10 Août 2023', status: 'DRAFT' },
  { id: '2', ref: 'REP-2023-002', patient: 'Marc D.', missionType: 'Suivi Post-op', date: '08 Août 2023', status: 'SUBMITTED' },
  { id: '3', ref: 'REP-2023-003', patient: 'Lucas V.', missionType: 'Urgence Traumatique', date: '05 Août 2023', status: 'APPROVED' },
  { id: '4', ref: 'REP-2023-004', patient: 'Jeanne B.', missionType: 'Consultation Cardio', date: '01 Août 2023', status: 'APPROVED' },
  { id: '5', ref: 'REP-2023-005', patient: 'Marie L.', missionType: 'Consultation Générale', date: '12 Août 2023', status: 'DRAFT' },
  { id: '6', ref: 'REP-2023-006', patient: 'Paul K.', missionType: 'Suivi Post-op', date: '14 Août 2023', status: 'SUBMITTED' },
  { id: '7', ref: 'REP-2023-007', patient: 'Léa M.', missionType: 'Urgence', date: '15 Août 2023', status: 'DRAFT' },
];

const MISSION_TYPES = ['TOUS', 'Consultation Générale', 'Suivi Post-op', 'Urgence Traumatique', 'Consultation Cardio', 'Urgence'];

const getColor = (id: string) => {
  const colors = [
    '#10B981', '#005BBB', '#F59E0B', '#CE1021', '#3B82F6', '#007FFF',
  ];
  return colors[parseInt(id) % colors.length] || colors[0];
};

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: ReportStatus }) => {
  switch (status) {
    case 'APPROVED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"><CheckCircle2 size={12} /> Validé</span>;
    case 'SUBMITTED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-blue/10 text-rdc-blue border border-rdc-blue/20"><CheckCircle2 size={12} /> Soumis</span>;
    case 'DRAFT':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-yellow/10 text-rdc-yellow border border-rdc-yellow/20"><Clock size={12} /> Brouillon</span>;
    default:
      return null;
  }
};

function ListViewDropdown({ viewMode, onChange }: { viewMode: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);

  const options = [
    { id: 'list-modern', icon: ListIcon, label: 'Moderne' },
    { id: 'list-excel', icon: Table, label: 'Tableau (Excel)' },
    { id: 'list-compact', icon: AlignJustify, label: 'Compact' },
  ];

  const current = options.find(o => o.id === viewMode) || options[0];

  return (
    <div className="relative flex items-center">
      <button
        title="Options de liste"
        onClick={() => setOpen(v => !v)}
        className={cn(
          'p-1 rounded-md transition-all flex items-center gap-1',
          viewMode.startsWith('list') ? 'bg-bg-primary text-rdc-yellow shadow-sm' : 'text-text-secondary hover:text-text-primary'
        )}
      >
        <current.icon size={13} />
      </button>
      
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
              className="absolute right-0 top-full mt-2 w-40 bg-bg-primary border border-border-default rounded-xl shadow-xl z-50 py-1 overflow-hidden"
            >
              {options.map(o => (
                <button
                  key={o.id}
                  onClick={() => { onChange(o.id); setOpen(false); }}
                  className={cn(
                    'w-full flex items-center justify-start gap-2.5 px-3 py-2 text-[10px] font-black uppercase transition-colors',
                    viewMode === o.id ? 'bg-rdc-yellow/10 text-rdc-yellow' : 'text-text-primary hover:bg-bg-secondary'
                  )}
                >
                  <o.icon size={14} className="flex-shrink-0" />
                  <span className="truncate">{o.label}</span>
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function CategoryFilter({
  value, onChange
}: { value: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        title="Filtrer par type de mission"
        onClick={() => setOpen(v => !v)}
        className={cn(
          'p-1 rounded-md border transition-all',
          open || value !== 'TOUS' ? 'border-rdc-blue bg-bg-primary text-rdc-blue shadow-sm' : 'border-transparent text-text-secondary hover:text-text-primary'
        )}
      >
        <Filter size={13} />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
              className="absolute left-0 top-full mt-2 w-48 bg-bg-primary border border-border-default rounded-xl shadow-xl z-50 py-1 overflow-hidden"
            >
              {MISSION_TYPES.map(c => (
                <button
                  key={c}
                  onClick={() => { onChange(c); setOpen(false); }}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-2.5 text-[10px] font-black uppercase transition-colors',
                    value === c ? 'bg-rdc-blue/10 text-rdc-blue' : 'text-text-primary hover:bg-bg-secondary'
                  )}
                >
                  {c}
                  {value === c && <Check size={10} className="text-rdc-blue" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

const ITEMS_PER_PAGE = 4;

function ClassicPagination({
  currentPage, totalPages, onChange, className
}: { currentPage: number; totalPages: number; onChange: (p: number) => void; className?: string }) {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let end = Math.min(Math.max(1, totalPages), start + maxVisible - 1);

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) pages.push(i);

  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-center gap-1.5 py-3", className)}>
      <button
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className="flex items-center justify-center w-7 h-7 rounded-lg border border-border-default bg-bg-secondary text-text-secondary hover:border-rdc-blue hover:text-rdc-blue disabled:opacity-30 transition-all"
      >
        <ChevronLeft size={14} />
      </button>
      {start > 1 && (
        <>
          <button onClick={() => onChange(1)} className="w-7 h-7 rounded-lg text-xs font-black transition-all bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue border border-border-default/50">1</button>
          {start > 2 && <span className="text-text-secondary px-1">...</span>}
        </>
      )}
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={cn(
            'w-7 h-7 rounded-lg text-xs font-black transition-all',
            currentPage === p
              ? 'bg-rdc-blue text-white shadow-sm shadow-rdc-blue/30'
              : 'bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue border border-border-default/50'
          )}
        >
          {p}
        </button>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="text-text-secondary px-1">...</span>}
          <button onClick={() => onChange(totalPages)} className="w-7 h-7 rounded-lg text-xs font-black transition-all bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue border border-border-default/50">{totalPages}</button>
        </>
      )}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
        className="flex items-center justify-center w-7 h-7 rounded-lg border border-border-default bg-bg-secondary text-text-secondary hover:border-rdc-blue hover:text-rdc-blue disabled:opacity-30 transition-all"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

// --- MAIN COMPONENT ---

export default function ProReportsTab() {
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [viewMode, setViewMode] = useState<'list-modern' | 'list-excel' | 'list-compact' | 'grid'>('list-modern');
  const [filter, setFilter] = useState('TOUS');
  const [page, setPage] = useState(1);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const filtered = reports.filter(r => {
    const matchSearch = r.ref.toLowerCase().includes(searchQuery.toLowerCase()) || r.patient.toLowerCase().includes(searchQuery.toLowerCase()) || r.missionType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = filter === 'TOUS' || r.missionType === filter;
    return matchSearch && matchCat;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const totalDraft = reports.filter(r => r.status === 'DRAFT').length;
  const totalSubmitted = reports.filter(r => r.status === 'SUBMITTED').length;
  const totalApproved = reports.filter(r => r.status === 'APPROVED').length;

  const handleFilterChange = (c: string) => { setFilter(c); setPage(1); };
  const handleSearchChange = (newSearch: string) => { setSearchQuery(newSearch); setPage(1); };

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <FileText size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{reports.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Total Rapports</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">{totalApproved}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Validés</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-blue leading-none">{totalSubmitted}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Soumis</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Clock size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">{totalDraft}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Brouillons</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <div className="flex items-center gap-2">
            {/* Filter, View & Search toggle */}
            <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
              <CategoryFilter value={filter} onChange={handleFilterChange} />
              
              <div className="w-px h-3.5 bg-border-default mx-1" />
              
              <button onClick={() => setShowSearch(!showSearch)} title="Rechercher" aria-label="Rechercher" className={cn('p-1 rounded-md transition-all', showSearch || searchQuery ? 'bg-bg-primary text-rdc-blue shadow-sm' : 'text-text-secondary hover:text-text-primary')}>
                <Search size={13} />
              </button>
              
              <div className="w-px h-3.5 bg-border-default mx-1" />
              
              <ListViewDropdown viewMode={viewMode} onChange={(v) => setViewMode(v as any)} />
              
              <button onClick={() => setViewMode('grid')} title="Vue en grille" aria-label="Vue en grille" className={cn('p-1 rounded-md transition-all', viewMode === 'grid' ? 'bg-bg-primary text-rdc-yellow shadow-sm' : 'text-text-secondary hover:text-text-primary')}>
                <LayoutGrid size={13} />
              </button>
            </div>
            
            <Button variant="primary" onClick={() => { setIsEditorOpen(true); setCurrentStep(1); }} className="bg-rdc-blue text-white h-7 px-2.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-lg shadow-lg shadow-rdc-blue/20 hover:bg-rdc-blue-deep transition-colors">
              <FileEdit size={13} />
              <span className="hidden sm:inline">Nouveau Rapport</span>
              <span className="sm:hidden">Nouveau</span>
            </Button>
          </div>
        </div>

        {/* Expandable Search Input */}
        <AnimatePresence>
          {showSearch && (
            <motion.div initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: 'auto', marginTop: 4 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} className="w-full overflow-hidden flex justify-center">
              <div className="relative w-full sm:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Rechercher par référence, patient ou mission..." 
                  value={searchQuery}
                  onChange={e => handleSearchChange(e.target.value)}
                  className="w-full bg-bg-secondary/50 border border-border-default rounded-xl pl-9 pr-4 py-1.5 text-xs text-text-primary focus:outline-none focus:border-rdc-blue transition-colors placeholder:text-text-tertiary shadow-inner"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Table — flex-1 scrollable ── */}
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
        {viewMode.startsWith('list') ? (
          <GlassCard className="!p-0 flex-1 min-h-0 flex flex-col overflow-hidden">
            <table className="w-full text-left border-collapse hidden sm:table">
              <thead>
                <tr className={cn("bg-bg-secondary/50 border-b border-border-default", viewMode === 'list-excel' && "bg-bg-secondary/80")}>
                  {['Référence', 'Patient', 'Mission', 'Date', 'Statut', 'Actions'].map(h => (
                    <th key={h} className={cn(
                      "font-black uppercase tracking-widest text-text-tertiary",
                      viewMode === 'list-modern' && "px-4 sm:px-6 py-3 sm:py-4 text-[10px]",
                      viewMode === 'list-compact' && "px-2 sm:px-3 py-1 text-[8px]",
                      viewMode === 'list-excel' && "px-3 sm:px-4 py-2 text-[10px] border-r border-border-default/50 last:border-r-0 text-text-primary",
                      h === 'Actions' && 'text-right'
                    )}>{h}</th>
                  ))}
                </tr>
              </thead>
            </table>
            
            <div className="flex justify-between items-center px-4 py-3 bg-bg-secondary/50 border-b border-border-default sm:hidden">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Rapport</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Actions</span>
            </div>
  
            <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
              <table className="w-full text-left border-collapse hidden sm:table">
                <tbody className={cn("divide-y divide-border-default/50", viewMode === 'list-excel' && "divide-y-0")}>
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-text-tertiary">Aucun rapport trouvé.</td>
                    </tr>
                  ) : (
                    paginated.map(report => (
                      <tr key={report.id} className={cn(
                        "transition-colors group",
                        viewMode === 'list-excel' ? "hover:bg-bg-secondary/40 border-b border-border-default/50" : "hover:bg-bg-secondary"
                      )}>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          <div className={cn("font-mono font-bold text-text-primary", viewMode === 'list-compact' ? 'text-[9px]' : 'text-[11px]')}>{report.ref}</div>
                        </td>
                        <td className={cn(
                          "font-bold text-text-secondary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[10px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[11px] border-r border-border-default/50'
                        )}>{report.patient}</td>
                        <td className={cn(
                          "text-text-secondary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[9px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[10px] border-r border-border-default/50'
                        )}>{report.missionType}</td>
                        <td className={cn(
                          "text-text-tertiary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[9px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[10px] border-r border-border-default/50'
                        )}>{report.date}</td>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          {viewMode === 'list-excel' ? (
                            <span className="text-[10px] uppercase font-bold">{report.status}</span>
                          ) : (
                            <StatusBadge status={report.status} />
                          )}
                        </td>
                        <td className={cn(
                          "text-right",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5'
                        )}>
                          <div className="flex items-center justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            {report.status === 'DRAFT' ? (
                              <button onClick={() => { setIsEditorOpen(true); setCurrentStep(1); }} className={cn("inline-flex items-center justify-center rounded-lg bg-bg-secondary text-text-secondary hover:text-rdc-blue transition-colors border border-border-default hover:border-rdc-blue/30", viewMode === 'list-compact' ? 'w-5 h-5 rounded-md' : 'w-7 h-7')}><Edit3 size={viewMode === 'list-compact' ? 10 : 13} /></button>
                            ) : (
                              <button className={cn("inline-flex items-center justify-center rounded-lg bg-bg-secondary text-text-secondary hover:text-rdc-blue transition-colors border border-border-default hover:border-rdc-blue/30", viewMode === 'list-compact' ? 'w-5 h-5 rounded-md' : 'w-7 h-7')}><Eye size={viewMode === 'list-compact' ? 10 : 13} /></button>
                            )}
                            <button className={cn("inline-flex items-center justify-center rounded-lg bg-bg-secondary text-text-secondary hover:text-rdc-blue transition-colors border border-border-default hover:border-rdc-blue/30", viewMode === 'list-compact' ? 'w-5 h-5 rounded-md' : 'w-7 h-7')}><Download size={viewMode === 'list-compact' ? 10 : 13} /></button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              {/* Mobile Table */}
              <div className="sm:hidden divide-y divide-border-default/50">
                {paginated.length === 0 ? (
                  <div className="p-8 text-center text-text-tertiary text-xs">Aucun rapport trouvé.</div>
                ) : (
                  paginated.map(report => (
                    <div key={report.id} className="p-4 hover:bg-bg-secondary transition-colors">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div>
                          <div className="font-mono text-[11px] font-bold text-text-primary">{report.ref}</div>
                          <div className="text-xs font-bold text-text-secondary">{report.patient}</div>
                          <div className="text-[10px] font-medium text-text-tertiary mt-0.5">{report.missionType}</div>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          {report.status === 'DRAFT' ? (
                            <button onClick={() => { setIsEditorOpen(true); setCurrentStep(1); }} className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white transition-colors border border-border-default hover:border-rdc-blue"><Edit3 size={13} /></button>
                          ) : (
                            <button className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white transition-colors border border-border-default hover:border-rdc-blue"><Eye size={13} /></button>
                          )}
                          <button className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white transition-colors border border-border-default hover:border-rdc-blue"><Download size={13} /></button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <StatusBadge status={report.status} />
                        <div className="text-[10px] text-text-tertiary">{report.date}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            <div className="border-t border-border-default bg-bg-secondary/30 mt-auto flex-shrink-0">
              <ClassicPagination currentPage={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </GlassCard>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
                {paginated.map(report => {
                  const color = getColor(report.id);
                  return (
                  <motion.div
                    whileHover={{ y: -4 }}
                    key={report.id}
                    className="bg-bg-primary border border-border-default rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                  >
                    <div className="h-[144px] relative p-4 flex items-end justify-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>
                      <div className="absolute inset-0 opacity-[0.18]" style={{
                        backgroundImage: `linear-gradient(120deg, transparent 30%, #fff 31%, transparent 32%), linear-gradient(40deg, transparent 40%, #fff 41%, transparent 42%)`,
                        backgroundSize: '48px 48px'
                      }} />
                      
                      <div className="absolute left-4 top-4 bg-white/95 rounded-full shadow-sm overflow-hidden flex items-center justify-center scale-90 origin-top-left">
                        <StatusBadge status={report.status} />
                      </div>
                      
                      <div className="absolute right-2.5 top-2.5 flex items-center gap-1 z-10">
                        {report.status === 'DRAFT' ? (
                          <button onClick={() => { setIsEditorOpen(true); setCurrentStep(1); }} className="w-[30px] h-[30px] rounded-lg bg-black/10 text-white flex items-center justify-center hover:bg-black/20 transition-colors" title="Modifier">
                            <Edit3 size={16} />
                          </button>
                        ) : (
                          <button className="w-[30px] h-[30px] rounded-lg bg-black/10 text-white flex items-center justify-center hover:bg-black/20 transition-colors" title="Voir">
                            <Eye size={16} />
                          </button>
                        )}
                        <button className="w-[30px] h-[30px] rounded-lg bg-black/10 text-white flex items-center justify-center hover:bg-black/20 transition-colors" title="Télécharger">
                          <Download size={16} />
                        </button>
                      </div>
                      
                      <div className="z-10 -mb-2">
                        <div className="w-[86px] h-[86px] rounded-full bg-white flex items-center justify-center p-1 shadow-md">
                          <div className="w-full h-full rounded-full border-2 border-border-default bg-bg-secondary flex items-center justify-center font-black text-3xl text-text-tertiary">
                            <FileText size={36} />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-[17px] bg-bg-primary flex-1 flex flex-col">
                      <span className="block text-text-tertiary text-[10px] tracking-[0.1em] uppercase font-bold mb-1 truncate">{report.missionType}</span>
                      <h3 className="font-bold text-[15px] text-text-primary mb-1 leading-tight truncate" title={report.patient}>{report.patient}</h3>
                      <div className="font-mono text-[10px] font-bold text-rdc-blue mb-3.5">{report.ref}</div>
                      
                      <div className="mt-auto space-y-2 text-text-secondary text-[10px] pt-3 border-t border-border-default/50">
                        <div className="flex items-center gap-2">
                          <Calendar size={11} className="w-4 text-text-tertiary" /> 
                          <span>{report.date}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )})}
              </div>
            </div>
            {/* Pagination for grid view */}
            <div className="flex-shrink-0 bg-bg-primary rounded-xl border border-border-default mt-2">
              <ClassicPagination currentPage={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </div>
        )}
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {isEditorOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditorOpen(false)} />
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} className="relative w-full max-w-3xl bg-bg-primary border border-border-default rounded-3xl shadow-2xl flex flex-col max-h-[90vh]">
              <div className="flex justify-between items-center p-4 sm:p-6 border-b border-border-default bg-bg-secondary/50">
                <div>
                  <h3 className="text-lg font-black text-text-primary">Édition du Rapport</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-text-tertiary">Mission: Consultation Générale</p>
                </div>
                <button onClick={() => setIsEditorOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-bg-secondary hover:bg-rdc-red/10 hover:text-rdc-red transition-colors text-text-secondary"><X size={16} /></button>
              </div>
              
              {/* Stepper */}
              <div className="flex px-4 sm:px-6 py-4 bg-bg-primary border-b border-border-default items-center justify-between">
                {[
                  { id: 1, label: "Horaires & Contexte" },
                  { id: 2, label: "Bilan Médical" },
                  { id: 3, label: "Prise en charge" },
                  { id: 4, label: "Clôture" }
                ].map(step => (
                  <div key={step.id} className="flex flex-col items-center gap-2 flex-1 relative">
                    <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors z-10", currentStep === step.id ? "bg-rdc-blue text-white shadow-lg shadow-rdc-blue/30" : currentStep > step.id ? "bg-emerald-500 text-white" : "bg-bg-secondary text-text-tertiary border border-border-default")}>
                      {currentStep > step.id ? <Check size={14} /> : step.id}
                    </div>
                    <span className={cn("text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-center", currentStep >= step.id ? "text-text-primary" : "text-text-tertiary")}>{step.label}</span>
                    {step.id !== 4 && (
                      <div className="absolute top-4 left-1/2 w-full h-[2px] bg-border-default -z-0">
                        <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: currentStep > step.id ? '100%' : '0%' }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex-1 overflow-x-hidden overflow-y-auto custom-scrollbar p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Heure d'arrivée</label>
                          <input type="time" className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue" />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Heure de départ</label>
                          <input type="time" className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue" />
                        </div>
                      </div>
                      
                      <div className="space-y-1.5 mt-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Observations Cliniques / Contexte</label>
                        <textarea rows={4} className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-rdc-blue custom-scrollbar" placeholder="Détails de l'arrivée, état initial du patient..." />
                      </div>
                    </motion.div>
                  )}
                  {currentStep === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Actes réalisés</label>
                        <input type="text" className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue" placeholder="Ex: Suture, Injection intraveineuse, ECG..." />
                      </div>
                      
                      <div className="space-y-1.5 mt-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Diagnostic Posé</label>
                        <textarea rows={4} className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-rdc-blue custom-scrollbar" placeholder="Diagnostic médical complet..." />
                      </div>
                    </motion.div>
                  )}
                  {currentStep === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Traitement administré sur place</label>
                        <textarea rows={2} className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-rdc-blue custom-scrollbar" placeholder="Médicaments donnés sur place, soins..." />
                      </div>
                      
                      <div className="space-y-1.5 mt-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Prescriptions & Ordonnance</label>
                        <textarea rows={2} className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-rdc-blue custom-scrollbar" placeholder="Liste des médicaments prescrits..." />
                      </div>
                      
                      <div className="space-y-1.5 mt-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Examens Complémentaires Demandés</label>
                        <textarea rows={2} className="w-full bg-bg-secondary/50 border border-border-default rounded-xl px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-rdc-blue custom-scrollbar" placeholder="Prise de sang, Radio..." />
                      </div>
                    </motion.div>
                  )}
                  {currentStep === 4 && (
                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="space-y-6">
                      <div className="bg-bg-secondary/30 p-4 rounded-xl border border-border-default">
                        <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary mb-2 block">Signature du Professionnel</label>
                        <div className="w-full h-24 bg-bg-primary border-2 border-dashed border-border-default rounded-xl flex flex-col items-center justify-center text-text-tertiary hover:border-rdc-blue/40 transition-all cursor-crosshair">
                          <Edit3 size={20} className="mb-2 opacity-40" />
                          <span className="text-[10px] font-medium">Signez ici</span>
                        </div>
                        <div className="flex items-start gap-2 mt-3">
                          <input type="checkbox" id="certify-pro" className="accent-rdc-blue rounded w-4 h-4 mt-0.5 border-border-default cursor-pointer flex-shrink-0" />
                          <label htmlFor="certify-pro" className="text-[10px] font-bold text-text-primary cursor-pointer leading-tight">Je certifie l'exactitude des informations médicales et actes saisis dans les étapes précédentes.</label>
                        </div>
                      </div>
                      
                      <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/20">
                        <label className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-2 block">Signature du Patient (Confirmation)</label>
                        <div className="w-full h-24 bg-bg-primary border-2 border-dashed border-emerald-500/30 rounded-xl flex flex-col items-center justify-center text-emerald-600/60 hover:border-emerald-500/50 transition-all cursor-crosshair">
                          <Edit3 size={20} className="mb-2 opacity-40" />
                          <span className="text-[10px] font-medium">Le patient signe ici</span>
                        </div>
                        <div className="flex items-start gap-2 mt-3">
                          <input type="checkbox" id="certify-pat" className="accent-emerald-600 rounded w-4 h-4 mt-0.5 border-border-default cursor-pointer flex-shrink-0" />
                          <label htmlFor="certify-pat" className="text-[10px] font-bold text-text-primary cursor-pointer leading-tight">Je confirme que la prestation a bien été réalisée aux horaires indiqués.</label>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <div className="p-4 sm:p-6 border-t border-border-default flex justify-between items-center bg-bg-secondary/50">
                <Button onClick={() => currentStep > 1 ? setCurrentStep(p => p - 1) : setIsEditorOpen(false)} variant="ghost" className="text-xs font-bold text-text-secondary hover:bg-bg-primary rounded-xl px-4">
                  {currentStep > 1 ? "Retour" : "Annuler"}
                </Button>
                
                <div className="flex gap-2">
                  <Button variant="ghost" className="hidden sm:block text-[10px] font-bold text-text-tertiary px-3">Brouillon</Button>
                  {currentStep < 4 ? (
                    <Button onClick={() => setCurrentStep(p => p + 1)} className="bg-text-primary text-bg-primary text-xs font-bold rounded-xl px-6 hover:opacity-90 flex items-center gap-2">
                      Suivant <ChevronRight size={14} />
                    </Button>
                  ) : (
                    <Button onClick={() => setIsEditorOpen(false)} className="bg-rdc-blue text-white text-xs font-bold rounded-xl px-6 hover:bg-rdc-blue-deep flex items-center gap-2 shadow-lg shadow-rdc-blue/30">
                      <CheckCircle2 size={14} /> Soumettre
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
