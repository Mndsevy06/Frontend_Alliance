import React, { useState } from 'react';
import { cn } from '../../../lib/utils';
import { GlassCard } from '../../../components/ui/Layout';
import { AnimatePresence, motion } from 'framer-motion';
import {
  TrendingUp, Wallet, DollarSign, Download, CreditCard, CheckCircle2, Clock, FileText, ShieldAlert,
  BarChart2, Filter, X, ChevronLeft, ChevronRight, Target, PieChart as PieChartIcon, Activity,
  List as ListIcon, LayoutGrid, Table, AlignJustify
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

// --- MOCK DATA ---

const MONTHLY_REVENUE = [
  { name: 'Jan', revenus: 45000, commissions: 6750 },
  { name: 'Fév', revenus: 52000, commissions: 7800 },
  { name: 'Mar', revenus: 48000, commissions: 7200 },
  { name: 'Avr', revenus: 61000, commissions: 9150 },
  { name: 'Mai', revenus: 59000, commissions: 8850 },
  { name: 'Juin', revenus: 72000, commissions: 10800 },
];

const PRACTITIONER_REVENUE = [
  { name: 'Dr. Kazadi', value: 15400 },
  { name: 'Dr. Tshitenge', value: 12200 },
  { name: 'Dr. Mutombo', value: 9800 },
  { name: 'Dr. Marie', value: 8500 },
];

const REVENUE_BY_SOURCE = [
  { name: 'Consultations', value: 120000, color: '#3b82f6' },
  { name: 'Chirurgies', value: 180000, color: '#10b981' },
  { name: 'Laboratoire', value: 45000, color: '#facc15' },
  { name: 'Maternité', value: 65000, color: '#a855f7' },
];

const DELAYS_DATA = [
  { month: 'Jan', jours: 15 },
  { month: 'Fév', jours: 12 },
  { month: 'Mar', jours: 18 },
  { month: 'Avr', jours: 8 },
  { month: 'Mai', jours: 5 },
  { month: 'Juin', jours: 4 },
];

const TARGETS_DATA = [
  { month: 'Jan', realisé: 45000, objectif: 40000 },
  { month: 'Fév', realisé: 52000, objectif: 45000 },
  { month: 'Mar', realisé: 48000, objectif: 50000 },
  { month: 'Avr', realisé: 61000, objectif: 55000 },
];

const EXPENSES_DATA = [
  { category: 'Équipement', amount: 25000 },
  { category: 'Salaires', amount: 45000 },
  { category: 'Fournitures', amount: 15000 },
  { category: 'Marketing', amount: 5000 },
];

type InvoiceStatus = 'PAID' | 'PENDING' | 'OVERDUE';
type ViewMode = 'list-modern' | 'list-excel' | 'list-compact';

interface Invoice {
  id: string;
  ref: string;
  practitioner: string;
  amount: number;
  commission: number;
  date: string;
  status: InvoiceStatus;
}

const MOCK_INVOICES: Invoice[] = Array.from({ length: 24 }).map((_, i) => {
  const amount = 1000 + (i * 150) % 3000;
  return {
    id: `inv-${i}`,
    ref: `INV-2023-${String(i+1).padStart(3, '0')}`,
    practitioner: `Dr. ${['Kazadi', 'Tshitenge', 'Mutombo', 'Lumpungu', 'Kabange'][i % 5]}`,
    amount,
    commission: amount * 0.15,
    date: new Date(Date.now() - i * 86400000 * 3).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
    status: ['PAID', 'PENDING', 'OVERDUE', 'PAID', 'PENDING'][i % 5] as InvoiceStatus
  };
});

// --- PAGINATION COMPONENT ---
function Pagination({ currentPage, totalPages, onChange, className }: { currentPage: number, totalPages: number, onChange: (p: number) => void, className?: string }) {
  const pages = [];
  let start = Math.max(1, currentPage - 2);
  let end = Math.min(totalPages, start + 4);
  if (end - start < 4) start = Math.max(1, end - 4);
  for (let i = start; i <= end; i++) pages.push(i);

  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-center gap-1.5 py-2", className)}>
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
          'p-1.5 rounded-md transition-all flex items-center gap-1',
          viewMode.startsWith('list') ? 'bg-bg-primary text-rdc-blue shadow-sm' : 'text-text-secondary hover:bg-bg-primary hover:text-rdc-blue'
        )}
      >
        <current.icon size={14} />
      </button>
      
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}
              className="absolute right-0 top-full mt-2 w-40 bg-bg-primary/95 backdrop-blur-xl border border-border-default rounded-xl shadow-xl z-50 py-1 overflow-hidden"
            >
              {options.map(o => (
                <button
                  key={o.id}
                  onClick={() => { onChange(o.id); setOpen(false); }}
                  className={cn(
                    'w-full flex items-center justify-start gap-2.5 px-3 py-2 text-[10px] font-black uppercase transition-colors',
                    viewMode === o.id ? 'bg-rdc-blue/10 text-rdc-blue' : 'text-text-primary hover:bg-bg-secondary'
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

// --- MAIN COMPONENT ---

export default function BillingTab() {
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [isStatsModalOpen, setIsStatsModalOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'PAID' | 'PENDING' | 'OVERDUE'>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('list-modern');
  const [toast, setToast] = useState<{message: string, type: 'success'|'info'} | null>(null);

  const ITEMS_PER_PAGE = 8;
  
  const filteredInvoices = invoices.filter(inv => {
    if (filterStatus === 'ALL') return true;
    return inv.status === filterStatus;
  });

  const totalPages = Math.max(1, Math.ceil(filteredInvoices.length / ITEMS_PER_PAGE));
  const paginatedInvoices = filteredInvoices.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const formatCurrency = (val: number) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'USD' }).format(val);

  const showToast = (message: string, type: 'success'|'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleMarkAsPaid = (id: string) => {
    setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status: 'PAID' } : inv));
    showToast('Paiement validé avec succès', 'success');
  };

  const handleDownload = (id: string) => {
    showToast('Téléchargement de la facture...', 'info');
  };

  return (
    <div className="h-full flex flex-col gap-2 p-1">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <DollarSign size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">$337k</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Revenus Bruts (YTD)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <Wallet size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-blue leading-none">$50.5k</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Commissions (15%)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Clock size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">$1.9k</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">En Attente</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <CreditCard size={15} className="text-orange-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-orange-500 leading-none">$8.9k</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Payé ce mois</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col flex-shrink-0">
        <div className="flex flex-wrap items-center justify-end">
          
          <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
            
            {/* Toggles Vue (List vs Grid) */}
            <ListViewDropdown viewMode={viewMode} onChange={(v) => { setViewMode(v as ViewMode); setPage(1); }} />

            <div className="w-px h-4 bg-border-default/50 mx-1" />

            {/* Bouton Filtre (Custom Dropdown) */}
            <div className="relative group">
              <button 
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={cn(
                  "p-1.5 rounded-md transition-colors flex items-center justify-center",
                  isFilterOpen ? "bg-bg-primary text-rdc-blue" : "text-text-secondary hover:bg-bg-primary hover:text-rdc-blue"
                )}
                title="Filtrer les factures"
              >
                <Filter size={14} />
              </button>
              
              <AnimatePresence>
                {isFilterOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full mt-2 right-0 w-40 bg-bg-primary/95 backdrop-blur-xl border border-border-default rounded-xl shadow-2xl z-50 p-1 overflow-hidden"
                  >
                    {[
                      { id: 'ALL', label: 'Toutes' },
                      { id: 'PAID', label: 'Payées' },
                      { id: 'PENDING', label: 'En attente' },
                      { id: 'OVERDUE', label: 'En retard' },
                    ].map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => { setFilterStatus(opt.id as any); setIsFilterOpen(false); setPage(1); }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors",
                          filterStatus === opt.id ? "bg-rdc-blue/10 text-rdc-blue" : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-px h-4 bg-border-default/50 mx-1" />

            {/* Bouton Statistiques */}
            <button 
              onClick={() => setIsStatsModalOpen(true)}
              title="Voir les Graphiques de Facturation"
              className="p-1.5 rounded-md text-text-secondary hover:bg-bg-primary hover:text-rdc-blue transition-colors flex items-center justify-center"
            >
              <BarChart2 size={14} />
            </button>
            
          </div>
        </div>
      </div>

      {/* ── Transactions List ── */}
      <GlassCard className="flex-1 min-h-0 flex flex-col !p-0 overflow-hidden">
        <div className="p-4 border-b border-border-default/50 flex justify-between items-center bg-bg-secondary/30">
          <h3 className="text-xs font-black uppercase tracking-widest text-text-primary">Dernières Factures (Relevés Praticiens)</h3>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar p-0">
          
          {/* VIEW: TABLE & COMPACT */}
          {viewMode.startsWith('list') && (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className={cn("border-b border-border-default/50", viewMode === 'list-excel' ? 'bg-bg-secondary/80' : 'bg-bg-secondary/20')}>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]", viewMode === 'list-excel' && "border-r border-border-default/50 text-text-primary")}>Référence</th>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]", viewMode === 'list-excel' && "border-r border-border-default/50 text-text-primary")}>Praticien</th>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]", viewMode === 'list-excel' && "border-r border-border-default/50 text-text-primary")}>Date</th>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary text-right", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]", viewMode === 'list-excel' && "border-r border-border-default/50 text-text-primary")}>Montant Brut</th>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary text-right", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]", viewMode === 'list-excel' && "border-r border-border-default/50 text-text-primary")}>Commission</th>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary text-center", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]", viewMode === 'list-excel' && "border-r border-border-default/50 text-text-primary")}>Statut</th>
                  <th className={cn("font-black uppercase tracking-widest text-text-tertiary text-right", viewMode === 'list-compact' ? "px-2 py-2 text-[9px]" : "px-4 py-3 text-[10px]")}>Actions</th>
                </tr>
              </thead>
              <tbody className={cn("divide-y divide-border-default/50", viewMode === 'list-excel' && "divide-y-0")}>
                {paginatedInvoices.map((inv) => (
                  <tr key={inv.id} className={cn("transition-colors group", viewMode === 'list-excel' ? "hover:bg-bg-secondary/40 border-b border-border-default/50" : "hover:bg-bg-secondary/40")}>
                    <td className={cn(viewMode === 'list-compact' ? "px-2 py-1.5" : "px-4 py-3", viewMode === 'list-excel' && "border-r border-border-default/50")}>
                      <div className="flex items-center gap-2">
                        <FileText size={viewMode === 'list-compact' ? 12 : 14} className="text-text-tertiary" />
                        <span className={cn("font-mono font-bold text-text-primary", viewMode === 'list-compact' ? "text-[10px]" : "text-[11px]")}>{inv.ref}</span>
                      </div>
                    </td>
                    <td className={cn("font-bold text-text-secondary", viewMode === 'list-compact' ? "px-2 py-1.5 text-[10px]" : "px-4 py-3 text-[11px]", viewMode === 'list-excel' && "border-r border-border-default/50")}>{inv.practitioner}</td>
                    <td className={cn("text-text-tertiary", viewMode === 'list-compact' ? "px-2 py-1.5 text-[10px]" : "px-4 py-3 text-[11px]", viewMode === 'list-excel' && "border-r border-border-default/50")}>{inv.date}</td>
                    <td className={cn("font-mono font-bold text-text-primary text-right", viewMode === 'list-compact' ? "px-2 py-1.5 text-[10px]" : "px-4 py-3 text-[11px]", viewMode === 'list-excel' && "border-r border-border-default/50")}>{formatCurrency(inv.amount)}</td>
                    <td className={cn("font-mono font-bold text-rdc-blue text-right", viewMode === 'list-compact' ? "px-2 py-1.5 text-[10px]" : "px-4 py-3 text-[11px]", viewMode === 'list-excel' && "border-r border-border-default/50")}>{formatCurrency(inv.commission)}</td>
                    <td className={cn("text-center", viewMode === 'list-compact' ? "px-2 py-1.5" : "px-4 py-3", viewMode === 'list-excel' && "border-r border-border-default/50")}>
                      {inv.status === 'PAID' && <span className={cn("inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 text-emerald-500 font-black tracking-widest uppercase border border-emerald-500/20", viewMode === 'list-compact' ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-1 text-[9px]")}><CheckCircle2 size={viewMode === 'list-compact' ? 8 : 10} /> Payé</span>}
                      {inv.status === 'PENDING' && <span className={cn("inline-flex items-center gap-1 rounded-lg bg-rdc-yellow/10 text-rdc-yellow font-black tracking-widest uppercase border border-rdc-yellow/20", viewMode === 'list-compact' ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-1 text-[9px]")}><Clock size={viewMode === 'list-compact' ? 8 : 10} /> En attente</span>}
                      {inv.status === 'OVERDUE' && <span className={cn("inline-flex items-center gap-1 rounded-lg bg-rdc-red/10 text-rdc-red font-black tracking-widest uppercase border border-rdc-red/20", viewMode === 'list-compact' ? "px-1.5 py-0.5 text-[8px]" : "px-2 py-1 text-[9px]")}><ShieldAlert size={viewMode === 'list-compact' ? 8 : 10} /> En retard</span>}
                    </td>
                    <td className={cn("text-right", viewMode === 'list-compact' ? "px-2 py-1.5" : "px-4 py-3")}>
                      <div className="flex items-center justify-end gap-1.5">
                        {inv.status !== 'PAID' && (
                          <button 
                            onClick={() => handleMarkAsPaid(inv.id)}
                            title="Marquer comme payé"
                            className={cn("inline-flex items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-colors text-emerald-500", viewMode === 'list-compact' ? "w-6 h-6" : "w-7 h-7")}
                          >
                            <CheckCircle2 size={viewMode === 'list-compact' ? 10 : 12} />
                          </button>
                        )}
                        <button 
                          onClick={() => handleDownload(inv.id)}
                          title="Télécharger la facture" 
                          className={cn("inline-flex items-center justify-center rounded-lg bg-bg-secondary border border-border-default hover:border-rdc-blue hover:text-rdc-blue transition-colors text-text-tertiary", viewMode === 'list-compact' ? "w-6 h-6" : "w-7 h-7")}
                        >
                          <Download size={viewMode === 'list-compact' ? 10 : 12} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        <div className="border-t border-border-default/50 bg-bg-secondary/30 p-2">
          <Pagination currentPage={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </GlassCard>

      {/* ── Statistics Modal ── */}
      <AnimatePresence>
        {isStatsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-bg-primary/80 backdrop-blur-sm"
              onClick={() => setIsStatsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[95vw] lg:max-w-6xl max-h-[90vh] overflow-y-auto bg-bg-primary/95 backdrop-blur-xl border border-border-default rounded-3xl shadow-2xl p-4 sm:p-6 custom-scrollbar"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-black uppercase tracking-widest text-text-primary flex items-center gap-2">
                  <BarChart2 className="text-rdc-blue" size={20} />
                  Tableau de Bord Facturation Avancé
                </h2>
                <button 
                  onClick={() => setIsStatsModalOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-bg-secondary text-text-secondary hover:text-rdc-red hover:bg-rdc-red/10 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* 6 Powerful Charts Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                
                {/* Chart 1: Area (Revenus vs Commissions) */}
                <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><TrendingUp size={12}/> Évolution Mensuelle</h3>
                  </div>
                  <div className="w-full h-52">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <AreaChart data={MONTHLY_REVENUE} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorRevenus" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorComms" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} tickFormatter={(val) => `$${val/1000}k`} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px', color: '#fff' }}
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Area type="monotone" dataKey="revenus" name="Revenus Bruts" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenus)" />
                        <Area type="monotone" dataKey="commissions" name="Commissions" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorComms)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 2: Bar (Top Practiciens) */}
                <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><DollarSign size={12}/> Chiffre d'Affaire Praticien</h3>
                  </div>
                  <div className="w-full h-52">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <BarChart data={PRACTITIONER_REVENUE} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="name" tick={{ fill: '#888', fontSize: 9 }} axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} tickFormatter={(val) => `$${val/1000}k`} />
                        <Tooltip 
                          cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }}
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Bar dataKey="value" name="Revenus Générés" fill="#facc15" radius={[4, 4, 0, 0]} barSize={24} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 3: Pie (Répartition des Revenus) */}
                <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><PieChartIcon size={12}/> Par Département</h3>
                  </div>
                  <div className="w-full h-52">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <PieChart>
                        <Pie
                          data={REVENUE_BY_SOURCE}
                          cx="50%"
                          cy="45%"
                          innerRadius={45}
                          outerRadius={70}
                          paddingAngle={4}
                          dataKey="value"
                          stroke="none"
                        >
                          {REVENUE_BY_SOURCE.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} 
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 4: Line (Délai de Paiement) */}
                <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><Clock size={12}/> Délai Moyen Paiement</h3>
                  </div>
                  <div className="w-full h-52">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <LineChart data={DELAYS_DATA} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} 
                          formatter={(value: number) => `${value} jours`}
                        />
                        <Line type="monotone" name="Jours avant paiement" dataKey="jours" stroke="#a855f7" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#a855f7' }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 5: Line/Area (Réalisé vs Objectif) */}
                <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><Target size={12}/> Réalisé vs Objectifs</h3>
                  </div>
                  <div className="w-full h-52">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <LineChart data={TARGETS_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#888', fontSize: 10 }} tickFormatter={(val) => `$${val/1000}k`} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} 
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Legend verticalAlign="top" height={20} iconType="circle" wrapperStyle={{ fontSize: '10px' }} />
                        <Line type="monotone" name="Réalisé" dataKey="realisé" stroke="#10b981" strokeWidth={3} dot={false} />
                        <Line type="monotone" name="Objectif" dataKey="objectif" stroke="#facc15" strokeDasharray="5 5" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 6: Horizontal Bar (Dépenses) */}
                <div className="bg-bg-secondary/60 rounded-2xl border border-border-default p-4 flex flex-col justify-between transition-all hover:border-rdc-blue/30 hover:shadow-lg">
                  <div className="w-full flex justify-between items-center mb-4">
                    <h3 className="text-xs font-black uppercase tracking-widest text-text-secondary flex items-center gap-2"><Activity size={12}/> Structure des Dépenses</h3>
                  </div>
                  <div className="w-full h-52">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                      <BarChart layout="vertical" data={EXPENSES_DATA} margin={{ top: 0, right: 10, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                        <XAxis type="number" hide />
                        <YAxis dataKey="category" type="category" tick={{ fill: '#888', fontSize: 10, fontWeight: 'bold' }} axisLine={false} tickLine={false} width={65} />
                        <Tooltip 
                          cursor={{fill: 'rgba(255,255,255,0.05)'}} 
                          contentStyle={{ backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff', fontSize: '10px' }} 
                          formatter={(value: number) => formatCurrency(value)}
                        />
                        <Bar dataKey="amount" name="Dépenses" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={14} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Toast Notification ── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[60]"
          >
            <div className={cn(
              "px-4 py-3 rounded-2xl shadow-2xl border backdrop-blur-xl flex items-center gap-3",
              toast.type === 'success' ? 'bg-emerald-500/90 border-emerald-500 text-white' : 'bg-rdc-blue/90 border-rdc-blue text-white'
            )}>
              {toast.type === 'success' ? <CheckCircle2 size={18} /> : <Download size={18} />}
              <span className="text-[10px] font-black uppercase tracking-widest">{toast.message}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
