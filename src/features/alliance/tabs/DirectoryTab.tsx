import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import { GlassCard, Button } from '../../../components/ui/Layout';
import {
  Search, Eye, X, FileText, UserCheck, CheckCircle2, AlertCircle, Clock,
  List as ListIcon, LayoutGrid, Plus, Filter, Check, ChevronLeft, ChevronRight, Table, AlignJustify,
  Building2, MapPin, Phone, Mail, Star, Shield, ShieldAlert, Activity, MoreHorizontal, ArrowUpRight
} from 'lucide-react';

// --- MOCK DATA ---

type PractitionerStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING';

interface Practitioner {
  id: string;
  name: string;
  speciality: string;
  location: string;
  status: PractitionerStatus;
  email: string;
  phone: string;
  rating: number;
  interventions: number;
}

const MOCK_PRACTITIONERS: Practitioner[] = [
  { id: '1', name: 'Dr. Jean Dupont', speciality: 'Chirurgie', location: 'Kinshasa', rating: 4.8, status: 'ACTIVE', interventions: 120, email: 'jean.dupont@alliance.cd', phone: '+243 81 000 0001' },
  { id: '2', name: 'Dr. Marie Claire', speciality: 'Pédiatrie', location: 'Lubumbashi', rating: 4.9, status: 'ACTIVE', interventions: 340, email: 'marie.claire@alliance.cd', phone: '+243 82 000 0002' },
  { id: '3', name: 'Dr. Albert Kazadi', speciality: 'Généraliste', location: 'Goma', rating: 3.2, status: 'SUSPENDED', interventions: 45, email: 'albert.kazadi@alliance.cd', phone: '+243 99 000 0003' },
  { id: '4', name: 'Dr. Sophie Tshitenge', speciality: 'Gynécologie', location: 'Kinshasa', rating: 4.7, status: 'ACTIVE', interventions: 89, email: 'sophie.tshitenge@alliance.cd', phone: '+243 81 000 0004' },
  { id: '5', name: 'Dr. Paul Mutombo', speciality: 'Cardiologie', location: 'Kisangani', rating: 4.5, status: 'ACTIVE', interventions: 67, email: 'paul.mutombo@alliance.cd', phone: '+243 89 000 0005' },
  { id: '6', name: 'Dr. Lucie Ngalula', speciality: 'Généraliste', location: 'Matadi', rating: 4.0, status: 'ACTIVE', interventions: 112, email: 'lucie.ngalula@alliance.cd', phone: '+243 85 000 0006' },
  { id: '7', name: 'Dr. Emmanuel Ilunga', speciality: 'Chirurgie', location: 'Kolwezi', rating: 4.6, status: 'ACTIVE', interventions: 95, email: 'emmanuel.ilunga@alliance.cd', phone: '+243 81 000 0007' },
  { id: '8', name: 'Dr. Chantal Kabasele', speciality: 'Pédiatrie', location: 'Kinshasa', rating: 0, status: 'PENDING', interventions: 0, email: 'chantal.k@alliance.cd', phone: '+243 82 000 0008' },
  { id: '9', name: 'Dr. Sarah Mulumba', speciality: 'Généraliste', location: 'Mbuji-Mayi', rating: 4.3, status: 'ACTIVE', interventions: 45, email: 'sarah.m@alliance.cd', phone: '+243 81 000 0009' },
  { id: '10', name: 'Dr. Yves Bamba', speciality: 'Cardiologie', location: 'Kinshasa', rating: 4.9, status: 'ACTIVE', interventions: 210, email: 'yves.bamba@alliance.cd', phone: '+243 82 000 0010' },
  { id: '11', name: 'Dr. Nadine Lwamba', speciality: 'Pédiatrie', location: 'Lubumbashi', rating: 4.1, status: 'ACTIVE', interventions: 78, email: 'nadine.l@alliance.cd', phone: '+243 99 000 0011' },
  { id: '12', name: 'Dr. Fabrice Makambo', speciality: 'Chirurgie', location: 'Goma', rating: 3.5, status: 'SUSPENDED', interventions: 12, email: 'fabrice.m@alliance.cd', phone: '+243 81 000 0012' },
  { id: '13', name: 'Dr. Clarisse Ndjoko', speciality: 'Gynécologie', location: 'Bukavu', rating: 4.6, status: 'ACTIVE', interventions: 134, email: 'clarisse.n@alliance.cd', phone: '+243 85 000 0013' },
  { id: '14', name: 'Dr. Patrick Kalonji', speciality: 'Généraliste', location: 'Kananga', rating: 0, status: 'PENDING', interventions: 0, email: 'patrick.k@alliance.cd', phone: '+243 89 000 0014' },
  { id: '15', name: 'Dr. Esther Paka', speciality: 'Cardiologie', location: 'Matadi', rating: 4.7, status: 'ACTIVE', interventions: 156, email: 'esther.p@alliance.cd', phone: '+243 82 000 0015' },
];

const SPECIALITIES = ['TOUS', 'Généraliste', 'Chirurgie', 'Pédiatrie', 'Gynécologie', 'Cardiologie'];

const getColor = (id: string) => {
  // Couleurs du thème Alliance (Polyclinique / RDC)
  const colors = [
    '#10B981', // emerald (santé)
    '#005BBB', // rdc-blue-deep
    '#F59E0B', // gold
    '#CE1021', // rdc-red
    '#3B82F6', // brand-blue
    '#007FFF', // rdc-blue
  ];
  return colors[parseInt(id) % colors.length] || colors[0];
};

const SimpleRing = ({ value, color, size = 64 }: { value: number, color: string, size?: number }) => {
  const radius = (size - 8) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;
  
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth="3" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
        <strong className="text-lg font-black leading-none drop-shadow-sm">{value > 0 ? (value/20).toFixed(1) : '0'}</strong>
        <span className="text-[8px] font-medium opacity-80 mt-0.5 uppercase tracking-wider">Note</span>
      </div>
    </div>
  );
};

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: PractitionerStatus }) => {
  switch (status) {
    case 'ACTIVE':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"><CheckCircle2 size={12} /> Actif</span>;
    case 'SUSPENDED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-red/10 text-rdc-red border border-rdc-red/20"><ShieldAlert size={12} /> Suspendu</span>;
    case 'PENDING':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-yellow/10 text-rdc-yellow border border-rdc-yellow/20"><Clock size={12} /> En attente</span>;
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
        title="Filtrer par spécialité"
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
              {SPECIALITIES.map(c => (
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

export default function DirectoryTab() {
  const [practitioners, setPractitioners] = useState<Practitioner[]>(MOCK_PRACTITIONERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [viewMode, setViewMode] = useState<'list-modern' | 'list-excel' | 'list-compact' | 'grid'>('grid');
  const [filter, setFilter] = useState('TOUS');
  const [page, setPage] = useState(1);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    speciality: 'Généraliste',
    location: '',
    email: '',
    phone: '',
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPractitioner: Practitioner = {
      id: Math.random().toString(36).substring(7),
      name: formData.name,
      speciality: formData.speciality,
      location: formData.location,
      status: 'PENDING',
      email: formData.email,
      phone: formData.phone,
      rating: 0,
      interventions: 0,
    };
    setPractitioners([newPractitioner, ...practitioners]);
    setIsAddOpen(false);
    setFormData({ name: '', speciality: 'Généraliste', location: '', email: '', phone: '' });
  };

  const filtered = practitioners.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.speciality.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = filter === 'TOUS' || p.speciality === filter;
    return matchSearch && matchCat;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const totalActive = practitioners.filter(p => p.status === 'ACTIVE').length;
  const totalSuspended = practitioners.filter(p => p.status === 'SUSPENDED').length;
  const totalInterventions = practitioners.reduce((acc, p) => acc + p.interventions, 0);

  const handleFilterChange = (c: string) => { setFilter(c); setPage(1); };
  const handleSearchChange = (newSearch: string) => { setSearchQuery(newSearch); setPage(1); };

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <UserCheck size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{practitioners.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Total Praticiens</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">{totalActive}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Actifs</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Activity size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">{totalInterventions}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Interventions</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-red/10 flex items-center justify-center flex-shrink-0">
            <ShieldAlert size={15} className="text-rdc-red" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-red leading-none">{totalSuspended}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Suspendus</div>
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
            
            <Button variant="primary" onClick={() => setIsAddOpen(true)} className="bg-rdc-blue text-white h-7 px-2.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-lg shadow-lg shadow-rdc-blue/20">
              <Plus size={13} />
              <span className="hidden sm:inline">Ajouter Praticien</span>
              <span className="sm:hidden">Ajouter</span>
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
                  placeholder="Rechercher par nom ou spécialité..." 
                  value={searchQuery}
                  onChange={e => handleSearchChange(e.target.value)}
                  className="w-full bg-bg-secondary/50 border border-border-default rounded-xl pl-9 pr-4 py-1.5 text-xs text-text-primary focus:outline-none focus:border-rdc-blue transition-colors placeholder:text-text-tertiary shadow-inner"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Table / Grid — flex-1 scrollable ── */}
      <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
        {viewMode.startsWith('list') ? (
          <GlassCard className="!p-0 flex-1 min-h-0 flex flex-col overflow-hidden">
            <table className="w-full text-left border-collapse hidden sm:table">
              <thead>
                <tr className={cn("bg-bg-secondary/50 border-b border-border-default", viewMode === 'list-excel' && "bg-bg-secondary/80")}>
                  {['Praticien', 'Spécialité', 'Localisation', 'Note', 'Statut', 'Actions'].map(h => (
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
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Praticien</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Actions</span>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
              <table className="w-full text-left border-collapse hidden sm:table">
                <tbody className={cn("divide-y divide-border-default/50", viewMode === 'list-excel' && "divide-y-0")}>
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-text-tertiary">Aucun praticien trouvé.</td>
                    </tr>
                  ) : (
                    paginated.map(p => (
                      <tr key={p.id} className={cn(
                        "transition-colors group",
                        viewMode === 'list-excel' ? "hover:bg-bg-secondary/40 border-b border-border-default/50" : "hover:bg-bg-secondary"
                      )}>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          {viewMode === 'list-excel' ? (
                            <div className="flex flex-col">
                              <span className="font-bold text-text-primary truncate text-[11px]">{p.name}</span>
                              <span className="text-[9px] text-text-secondary truncate">{p.email}</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <div className={cn(
                                "rounded-xl bg-bg-secondary border border-border-default flex items-center justify-center font-bold text-text-tertiary flex-shrink-0",
                                viewMode === 'list-modern' ? 'w-8 h-8 text-xs' : 'w-5 h-5 rounded-md text-[9px]'
                              )}>
                                {p.name.charAt(4)}
                              </div>
                              <div className="min-w-0">
                                <div className={cn("font-bold text-text-primary truncate", viewMode === 'list-modern' ? 'text-xs' : 'text-[10px]')}>{p.name}</div>
                                <div className={cn("text-text-secondary truncate", viewMode === 'list-modern' ? 'text-[10px]' : 'text-[8.5px]')}>{p.email}</div>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className={cn(
                          "font-medium text-text-primary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[10px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[11px] border-r border-border-default/50 font-mono'
                        )}>{p.speciality}</td>
                        <td className={cn(
                          "text-text-secondary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[9px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[10px] border-r border-border-default/50 font-mono'
                        )}>{p.location}</td>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          {p.rating > 0 ? (
                            <div className="flex items-center gap-1">
                              <Star size={viewMode === 'list-compact' ? 10 : 12} className="text-rdc-yellow fill-rdc-yellow" />
                              <span className={cn("font-bold", viewMode === 'list-compact' ? 'text-[10px]' : 'text-xs')}>{p.rating}</span>
                            </div>
                          ) : (
                            <span className="text-[10px] text-text-tertiary">-</span>
                          )}
                        </td>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          {viewMode === 'list-excel' ? (
                            <span className="text-[10px] uppercase font-bold">{p.status}</span>
                          ) : (
                            <StatusBadge status={p.status} />
                          )}
                        </td>
                        <td className={cn(
                          "text-right",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5'
                        )}>
                          <button 
                            className={cn(
                              "inline-flex items-center justify-center rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white transition-colors border border-border-default hover:border-rdc-blue",
                              viewMode === 'list-modern' ? 'w-8 h-8' : (viewMode === 'list-compact' ? 'w-5 h-5 rounded-md' : 'w-6 h-6')
                            )}
                          >
                            <Eye size={viewMode === 'list-compact' ? 10 : 12} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="sm:hidden divide-y divide-border-default/50">
                {paginated.length === 0 ? (
                  <div className="p-8 text-center text-text-tertiary text-xs">Aucun praticien trouvé.</div>
                ) : (
                  paginated.map(p => (
                    <div key={p.id} className="p-4 hover:bg-bg-secondary transition-colors">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-bg-secondary border border-border-default flex items-center justify-center font-bold text-text-tertiary">
                            {p.name.charAt(4)}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-text-primary">{p.name}</div>
                            <div className="text-[10px] font-medium text-text-primary">{p.speciality}</div>
                          </div>
                        </div>
                        <button className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white transition-colors border border-border-default hover:border-rdc-blue">
                          <Eye size={14} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2 pl-11">
                        <StatusBadge status={p.status} />
                        <div className="flex items-center gap-1 text-[10px] font-bold text-rdc-yellow">
                          <Star size={10} className="fill-rdc-yellow" /> {p.rating || '-'}
                        </div>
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
            <div className="flex-1 overflow-y-auto custom-scrollbar pb-8">
              {paginated.length === 0 ? (
                <div className="py-20 text-center border-2 border-dashed border-border-default rounded-[2rem] bg-bg-secondary/30 mt-4 mx-2">
                  <UserCheck size={48} className="mx-auto mb-4 opacity-10" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Aucun praticien trouvé</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 px-1 pb-4">
                  {paginated.map((p, i) => {
                    const color = getColor(p.id);
                    return (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      whileHover={{ y: -4 }}
                      key={p.id}
                      className="bg-bg-primary border border-border-default rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                    >
                      <div className="h-[144px] relative p-4 flex items-end justify-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>
                        <div className="absolute inset-0 opacity-[0.18]" style={{
                          backgroundImage: `linear-gradient(120deg, transparent 30%, #fff 31%, transparent 32%), linear-gradient(40deg, transparent 40%, #fff 41%, transparent 42%)`,
                          backgroundSize: '48px 48px'
                        }} />
                        
                        <div className="absolute left-4 top-4 bg-white/95 rounded-full shadow-sm overflow-hidden flex items-center justify-center scale-90 origin-top-left">
                          <StatusBadge status={p.status} />
                        </div>
                        
                        <button className="absolute right-2.5 top-2.5 w-[30px] h-[30px] rounded-lg bg-black/10 text-white flex items-center justify-center hover:bg-black/20 transition-colors z-10">
                          <MoreHorizontal size={18} />
                        </button>
                        
                        <div className="z-10 -mb-2">
                          <SimpleRing value={p.rating * 20} color="#fff" size={86} />
                        </div>
                      </div>
                      
                      <div className="p-[17px] bg-bg-primary flex-1 flex flex-col">
                        <span className="block text-text-tertiary text-[10px] tracking-[0.1em] uppercase font-bold mb-1">{p.speciality}</span>
                        <h3 className="font-bold text-[15px] text-text-primary mb-3.5 leading-tight">{p.name}</h3>
                        
                        <div className="flex items-center gap-[7px] text-text-secondary text-[10px] mb-4">
                          <div className="w-[26px] h-[26px] rounded-md bg-bg-secondary flex items-center justify-center font-bold text-text-tertiary shadow-inner border border-border-default flex-shrink-0">
                            {p.name.charAt(4).toUpperCase()}
                          </div>
                          <span className="truncate">{p.email}</span>
                          <span className="ml-auto flex items-center gap-1 whitespace-nowrap"><MapPin size={12}/> {p.location}</span>
                        </div>
                        
                        <div className="h-1.5 w-full bg-bg-secondary rounded-full overflow-hidden mt-auto mb-3 border border-border-default/50">
                          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${Math.min(100, p.interventions)}%`, backgroundColor: color }} />
                        </div>
                        
                        <div className="flex items-center gap-3 text-text-secondary text-[10px]">
                          <span><strong>{p.interventions}</strong> actes</span>
                          <span><Phone size={11} className="inline mr-1 text-text-tertiary"/> {p.phone}</span>
                          <ArrowUpRight size={15} className="ml-auto text-primary group-hover:text-rdc-blue group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </div>
                    </motion.div>
                  )})}
                </div>
              )}
            </div>
            
            <div className="bg-bg-primary pt-2 flex-shrink-0">
              <ClassicPagination currentPage={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </div>
        )}
      </div>

      {/* ── Add Modal ── */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-md bg-bg-primary border border-border-default rounded-2xl shadow-2xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-between p-4 border-b border-border-default bg-bg-secondary/50">
                <h2 className="text-sm font-black uppercase tracking-widest text-text-primary">Ajouter un Praticien</h2>
                <button onClick={() => setIsAddOpen(false)} className="p-1 rounded-md text-text-secondary hover:bg-bg-primary hover:text-text-primary transition-colors">
                  <X size={16} />
                </button>
              </div>
              <form onSubmit={handleAddSubmit} className="p-4 flex flex-col gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-text-secondary mb-1">Nom complet</label>
                  <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-xs text-text-primary focus:border-rdc-blue focus:outline-none transition-colors" placeholder="Dr. Prénom Nom" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-text-secondary mb-1">Spécialité</label>
                    <select value={formData.speciality} onChange={e => setFormData({...formData, speciality: e.target.value})} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-xs text-text-primary focus:border-rdc-blue focus:outline-none transition-colors">
                      {SPECIALITIES.filter(s => s !== 'TOUS').map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-text-secondary mb-1">Localisation</label>
                    <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-xs text-text-primary focus:border-rdc-blue focus:outline-none transition-colors" placeholder="Ville" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-text-secondary mb-1">Email</label>
                  <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-xs text-text-primary focus:border-rdc-blue focus:outline-none transition-colors" placeholder="email@exemple.com" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-text-secondary mb-1">Téléphone</label>
                  <input required type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-xs text-text-primary focus:border-rdc-blue focus:outline-none transition-colors" placeholder="+243 ..." />
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <Button variant="outline" type="button" onClick={() => setIsAddOpen(false)} className="text-xs px-4 py-2 h-auto">Annuler</Button>
                  <Button variant="primary" type="submit" className="text-xs px-4 py-2 h-auto bg-rdc-blue text-white shadow-lg shadow-rdc-blue/20">Ajouter</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
