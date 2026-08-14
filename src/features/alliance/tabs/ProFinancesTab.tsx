import React, { useState } from 'react';
import { cn } from '../../../lib/utils';
import { GlassCard } from '../../../components/ui/Layout';
import {
  Wallet, DollarSign, Download, CreditCard, Activity,
  TrendingUp, BarChart2, Filter, ChevronLeft, ChevronRight, CheckCircle2, Clock
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';

// --- MOCK DATA ---

const MONTHLY_REVENUE = [
  { name: 'Jan', revenusBruts: 4500, commissions: 675, net: 3825 },
  { name: 'Fév', revenusBruts: 5200, commissions: 780, net: 4420 },
  { name: 'Mar', revenusBruts: 4800, commissions: 720, net: 4080 },
  { name: 'Avr', revenusBruts: 6100, commissions: 915, net: 5185 },
  { name: 'Mai', revenusBruts: 5900, commissions: 885, net: 5015 },
  { name: 'Juin', revenusBruts: 7200, commissions: 1080, net: 6120 },
];

const MONTHLY_PRESTATIONS = [
  { name: 'Jan', count: 28 },
  { name: 'Fév', count: 32 },
  { name: 'Mar', count: 30 },
  { name: 'Avr', count: 35 },
  { name: 'Mai', count: 33 },
  { name: 'Juin', count: 42 },
];

const PRESTATION_CATEGORIES = [
  { name: 'À Domicile', value: 45 },
  { name: 'Clinique', value: 25 },
  { name: 'Garde', value: 20 },
  { name: 'Urgence', value: 10 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

type InvoiceStatus = 'PAID' | 'PENDING';

interface Invoice {
  id: string;
  ref: string;
  date: string;
  prestation: string;
  amountGross: number;
  commission: number;
  amountNet: number;
  status: InvoiceStatus;
}

const MOCK_INVOICES: Invoice[] = Array.from({ length: 15 }).map((_, i) => {
  const amountGross = 150 + (i * 50) % 300;
  const commission = amountGross * 0.15;
  return {
    id: `inv-${i}`,
    ref: `FAC-2023-${String(i+1).padStart(3, '0')}`,
    date: new Date(Date.now() - i * 86400000 * 2).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
    prestation: ['Consultation Domicile', 'Garde de Nuit', 'Soins Infirmiers', 'Consultation Clinique', 'Urgence'][i % 5],
    amountGross,
    commission,
    amountNet: amountGross - commission,
    status: i < 3 ? 'PENDING' : 'PAID'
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

export default function ProFinancesTab() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(MOCK_INVOICES.length / itemsPerPage);
  
  const currentInvoices = MOCK_INVOICES.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalRevenusNet = 6120;
  const totalEnAttente = 850;
  const totalPrestations = 42;

  const getStatusUi = (status: InvoiceStatus) => {
    switch (status) {
      case 'PAID': return { label: 'Payé', bg: 'bg-emerald-500/10', text: 'text-emerald-500', icon: <CheckCircle2 size={12} /> };
      case 'PENDING': return { label: 'En attente', bg: 'bg-rdc-yellow/10', text: 'text-rdc-yellow', icon: <Clock size={12} /> };
    }
  };

  return (
    <div className="h-full flex flex-col gap-2 sm:gap-4 overflow-hidden p-2 sm:p-4">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <DollarSign size={18} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-text-primary leading-none">{totalRevenusNet.toLocaleString()} $</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Revenus Nets (Mois)</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Clock size={18} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-rdc-yellow leading-none">{totalEnAttente.toLocaleString()} $</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Solde en Attente</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <Wallet size={18} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-emerald-500 leading-none">{(totalRevenusNet + totalEnAttente).toLocaleString()} $</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Total Généré (Mois)</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
            <Activity size={18} className="text-purple-500" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-purple-500 leading-none">{totalPrestations}</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Prestations Réalisées</div>
          </div>
        </div>
      </div>

      {/* ── Graph & Relevé ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 sm:gap-4 flex-1 min-h-0">
        
        {/* 4 Graphiques */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 h-full overflow-y-auto sm:overflow-hidden custom-scrollbar">
          
          {/* Graph 1: Revenus Nets */}
          <GlassCard className="flex flex-col p-3 sm:p-4 overflow-hidden relative group h-48 sm:h-full min-h-0">
            <div className="absolute inset-0 bg-gradient-to-br from-rdc-blue/5 to-transparent opacity-50 z-0 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-text-primary flex items-center gap-1.5"><TrendingUp size={12} className="text-rdc-blue" /> Revenus Nets</h3>
            </div>
            <div className="flex-1 w-full min-h-0 relative z-10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <AreaChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-default/30" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(val) => `${val}$`} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(var(--bg-primary), 0.9)', borderColor: 'var(--border-default)', fontSize: '10px', borderRadius: '8px' }} />
                  <Area type="monotone" dataKey="net" name="Revenus Nets" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorNet)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Graph 2: Revenus Bruts vs Commissions */}
          <GlassCard className="flex flex-col p-3 sm:p-4 overflow-hidden relative group h-48 sm:h-full min-h-0">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-text-primary flex items-center gap-1.5"><BarChart2 size={12} className="text-emerald-500" /> Brut vs Com.</h3>
            </div>
            <div className="flex-1 w-full min-h-0 relative z-10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <BarChart data={MONTHLY_REVENUE} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-default/30" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={(val) => `${val}$`} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(var(--bg-primary), 0.9)', borderColor: 'var(--border-default)', fontSize: '10px', borderRadius: '8px' }} />
                  <Bar dataKey="revenusBruts" name="Brut" fill="#10b981" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="commissions" name="Commissions" fill="#ef4444" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Graph 3: Volume de Prestations */}
          <GlassCard className="flex flex-col p-3 sm:p-4 overflow-hidden relative group h-48 sm:h-full min-h-0">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-text-primary flex items-center gap-1.5"><Activity size={12} className="text-purple-500" /> Volume Prestations</h3>
            </div>
            <div className="flex-1 w-full min-h-0 relative z-10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <LineChart data={MONTHLY_PRESTATIONS} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-border-default/30" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(var(--bg-primary), 0.9)', borderColor: 'var(--border-default)', fontSize: '10px', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="count" name="Prestations" stroke="#a855f7" strokeWidth={2} dot={{ r: 3, fill: '#a855f7' }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Graph 4: Répartition par Catégorie */}
          <GlassCard className="flex flex-col p-3 sm:p-4 overflow-hidden relative group h-48 sm:h-full min-h-0">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-text-primary flex items-center gap-1.5"><Wallet size={12} className="text-rdc-yellow" /> Catégories</h3>
            </div>
            <div className="flex-1 w-full min-h-0 relative z-10">
              <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <Pie
                    data={PRESTATION_CATEGORIES}
                    innerRadius={25}
                    outerRadius={45}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {PRESTATION_CATEGORIES.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(var(--bg-primary), 0.9)', borderColor: 'var(--border-default)', fontSize: '10px', borderRadius: '8px' }} />
                  <Legend wrapperStyle={{ fontSize: '9px' }} verticalAlign="bottom" height={24} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

        </div>

        {/* Historique des prestations */}
        <GlassCard className="flex flex-col p-0 overflow-hidden relative h-full min-h-0">
          <div className="p-3 sm:p-4 border-b border-border-default flex justify-between items-center bg-bg-secondary/50 flex-shrink-0">
            <h3 className="text-sm font-black uppercase tracking-widest text-text-primary">Historique Financier</h3>
            <button className="p-1.5 rounded-md text-text-secondary hover:bg-bg-primary hover:text-rdc-blue transition-colors">
              <Filter size={14} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar p-2 min-h-0">
            <div className="flex flex-col gap-2">
              {currentInvoices.map(invoice => {
                const statusUi = getStatusUi(invoice.status);
                return (
                  <div key={invoice.id} className="flex flex-col p-3 rounded-xl bg-bg-primary border border-border-default/50 hover:border-rdc-blue/30 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="text-[10px] font-black text-text-secondary">{invoice.date}</div>
                        <div className="text-xs font-bold text-text-primary mt-0.5">{invoice.prestation}</div>
                      </div>
                      <div className={cn("flex items-center gap-1 text-[9px] font-black uppercase px-2 py-1 rounded-md", statusUi.bg, statusUi.text)}>
                        {statusUi.icon}
                        {statusUi.label}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-border-default/50 mt-1">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-text-tertiary">Brut</span>
                        <span className="text-[10px] font-bold text-text-secondary">{invoice.amountGross}$</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-text-tertiary">Com. (15%)</span>
                        <span className="text-[10px] font-bold text-rdc-red">-{invoice.commission}$</span>
                      </div>
                      <div className="flex flex-col text-right">
                        <span className="text-[9px] font-bold text-text-tertiary">Net</span>
                        <span className="text-[11px] font-black text-rdc-blue">{invoice.amountNet}$</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="p-2 border-t border-border-default bg-bg-secondary/30">
            <Pagination currentPage={currentPage} totalPages={totalPages} onChange={setCurrentPage} />
          </div>
        </GlassCard>

      </div>
    </div>
  );
}
