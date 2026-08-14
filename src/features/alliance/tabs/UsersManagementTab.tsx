import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import { GlassCard, Button } from '../../../components/ui/Layout';
import {
  Search, Edit, Trash2, KeyRound, Power, UserCheck, AlertCircle, Clock,
  List as ListIcon, LayoutGrid, Plus, Filter, Check, ChevronLeft, ChevronRight, Table, AlignJustify, User, Shield, Activity, PowerOff, X, MoreVertical
} from 'lucide-react';

// --- MOCK DATA ---

type UserStatus = 'ACTIVE' | 'INACTIVE';
type UserRole = 'ADMIN' | 'PRO' | 'PATIENT';

interface UserData {
  id: string;
  name: string;
  role: UserRole;
  status: UserStatus;
  email: string;
  phone: string;
  lastLogin: string;
}

const MOCK_USERS: UserData[] = [
  { id: '1', name: 'Admin Principal', role: 'ADMIN', status: 'ACTIVE', email: 'admin@alliance.cd', phone: '+243 81 000 0000', lastLogin: 'Aujourd\'hui' },
  { id: '2', name: 'Dr. Kabeya Ilunga', role: 'PRO', status: 'ACTIVE', email: 'kabeya.ilunga@email.com', phone: '+243 81 000 0001', lastLogin: 'Hier' },
  { id: '3', name: 'Dr. Aminata Kante', role: 'PRO', status: 'INACTIVE', email: 'aminata.kante@email.com', phone: '+243 99 111 1111', lastLogin: '12 Oct 2026' },
  { id: '4', name: 'Jean Dupont', role: 'PATIENT', status: 'ACTIVE', email: 'jean.dupont@email.com', phone: '+243 82 222 2222', lastLogin: '14 Oct 2026' },
  { id: '5', name: 'Marie Claire', role: 'PATIENT', status: 'ACTIVE', email: 'marie.claire@email.com', phone: '+243 89 333 3333', lastLogin: 'Aujourd\'hui' },
  { id: '6', name: 'Direction Secrétariat', role: 'ADMIN', status: 'ACTIVE', email: 'secretariat@alliance.cd', phone: '+243 81 444 4444', lastLogin: 'Aujourd\'hui' },
  { id: '7', name: 'Albert Kazadi', role: 'PATIENT', status: 'INACTIVE', email: 'albert.kazadi@email.com', phone: '+243 82 666 6666', lastLogin: '01 Oct 2026' },
];

const ITEMS_PER_PAGE = 6;

const getColor = (id: string) => {
  const colors = [
    '#10B981', '#005BBB', '#F59E0B', '#CE1021', '#3B82F6', '#007FFF',
  ];
  return colors[parseInt(id) % colors.length] || colors[0];
};

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: UserStatus }) => {
  switch (status) {
    case 'ACTIVE':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"><UserCheck size={12} /> Actif</span>;
    case 'INACTIVE':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-red/10 text-rdc-red border border-rdc-red/20"><PowerOff size={12} /> Inactif</span>;
    default:
      return null;
  }
};

const RoleBadge = ({ role }: { role: UserRole }) => {
  switch (role) {
    case 'ADMIN':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-blue/10 text-rdc-blue border border-rdc-blue/20"><Shield size={12} /> Admin</span>;
    case 'PRO':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-yellow/10 text-rdc-yellow border border-rdc-yellow/20"><Activity size={12} /> Pro Santé</span>;
    case 'PATIENT':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-500/10 text-gray-500 border border-gray-500/20"><User size={12} /> Patient</span>;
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

function StatusFilter({
  value, onChange
}: { value: string; onChange: (c: string) => void }) {
  const [open, setOpen] = useState(false);
  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'admin', label: 'Admins' },
    { id: 'pro', label: 'Pros de santé' },
    { id: 'patient', label: 'Patients' },
    { id: 'active', label: 'Actifs' },
    { id: 'inactive', label: 'Inactifs' },
  ];

  return (
    <div className="relative">
      <button
        title="Filtrer"
        onClick={() => setOpen(v => !v)}
        className={cn(
          'p-1 rounded-md border transition-all',
          open || value !== 'all' ? 'border-rdc-blue bg-bg-primary text-rdc-blue shadow-sm' : 'border-transparent text-text-secondary hover:text-text-primary'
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
              className="absolute right-0 top-full mt-2 w-40 bg-bg-primary border border-border-default rounded-xl shadow-xl z-50 py-1 overflow-hidden"
            >
              {categories.map(c => (
                <button
                  key={c.id}
                  onClick={() => { onChange(c.id); setOpen(false); }}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-2.5 text-[10px] font-black uppercase transition-colors',
                    value === c.id ? 'bg-rdc-blue/10 text-rdc-blue' : 'text-text-primary hover:bg-bg-secondary'
                  )}
                >
                  <span className="flex items-center gap-2">
                    {c.label}
                  </span>
                  {value === c.id && <Check size={10} className="text-rdc-blue" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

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

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (totalPages <= 1) return null;

  return (
    <div className={cn("flex items-center justify-center gap-1.5 py-2 px-4", className)}>
      <button
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className="flex items-center justify-center w-7 h-7 rounded-lg border border-border-default bg-bg-secondary text-text-secondary hover:border-rdc-blue hover:text-rdc-blue disabled:opacity-30 transition-all"
      >
        <ChevronLeft size={14} />
      </button>

      {start > 1 && (
        <>
          <button onClick={() => onChange(1)} className="w-7 h-7 rounded-lg text-[10px] font-black transition-all bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 border border-border-default/50">1</button>
          {start > 2 && <span className="text-text-secondary px-1 text-xs">...</span>}
        </>
      )}

      {pages.map(p => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={cn(
            'w-7 h-7 rounded-lg text-[10px] font-black transition-all',
            currentPage === p
              ? 'bg-rdc-blue text-white shadow-sm shadow-rdc-blue/30'
              : 'bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 border border-border-default/50'
          )}
        >
          {p}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="text-text-secondary px-1 text-xs">...</span>}
          <button onClick={() => onChange(totalPages)} className="w-7 h-7 rounded-lg text-[10px] font-black transition-all bg-bg-secondary text-text-secondary hover:bg-rdc-blue/10 border border-border-default/50">{totalPages}</button>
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
function UserActionDropdown({ user, onAction, viewMode, index, total }: { user: UserData, onAction: (action: 'edit' | 'reset' | 'status' | 'delete', user: UserData) => void, viewMode?: string, index?: number, total?: number }) {
  const [open, setOpen] = useState(false);
  const isBottom = index !== undefined && total !== undefined && index >= total - 2 && total > 2;

  return (
    <div className="relative flex items-center justify-center w-full h-full">
      <button 
        onClick={() => setOpen(!open)}
        className={cn(
          "inline-flex items-center justify-center transition-colors",
          viewMode === 'cover' ? "w-[30px] h-[30px] rounded-lg bg-black/10 text-white hover:bg-black/20" :
          (viewMode === 'grid' ? 'w-full h-8 px-0 text-[10px] font-black uppercase tracking-widest text-text-primary gap-1.5 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white border border-border-default hover:border-rdc-blue' :
          (viewMode === 'list-modern' ? 'w-8 h-8 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white border border-border-default hover:border-rdc-blue' : 
          (viewMode === 'list-compact' ? 'w-5 h-5 rounded-md bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white border border-border-default hover:border-rdc-blue' : 'w-6 h-6 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white border border-border-default hover:border-rdc-blue')))
        )}
      >
        <MoreVertical size={viewMode === 'list-compact' ? 10 : (viewMode === 'list-modern' ? 14 : (viewMode === 'cover' ? 18 : 12))} />
        {viewMode === 'grid' && "Options"}
      </button>
      
      <AnimatePresence>
        {open && (
           <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: isBottom ? 5 : -5 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: isBottom ? 5 : -5 }}
              className={cn(
                "absolute right-0 w-48 bg-bg-primary border border-border-default rounded-xl shadow-xl z-[60] py-1 overflow-hidden",
                isBottom ? "bottom-full mb-1" : "top-full mt-1"
              )}
            >
              <button onClick={() => { setOpen(false); onAction('edit', user); }} className="w-full flex items-center gap-2 px-3 py-2 text-[10px] font-bold text-text-primary hover:bg-bg-secondary transition-colors">
                <Edit size={12} className="text-text-tertiary" /> Modifier
              </button>
              <button onClick={() => { setOpen(false); onAction('reset', user); }} className="w-full flex items-center gap-2 px-3 py-2 text-[10px] font-bold text-text-primary hover:bg-bg-secondary transition-colors">
                <KeyRound size={12} className="text-text-tertiary" /> Réinitialiser mot de passe
              </button>
              <button onClick={() => { setOpen(false); onAction('status', user); }} className="w-full flex items-center gap-2 px-3 py-2 text-[10px] font-bold text-text-primary hover:bg-bg-secondary transition-colors">
                <Power size={12} className={user.status === 'ACTIVE' ? "text-rdc-yellow" : "text-emerald-500"} /> {user.status === 'ACTIVE' ? 'Désactiver' : 'Activer'}
              </button>
              <div className="my-1 border-t border-border-default/50" />
              <button onClick={() => { setOpen(false); onAction('delete', user); }} className="w-full flex items-center gap-2 px-3 py-2 text-[10px] font-bold text-rdc-red hover:bg-rdc-red/10 transition-colors">
                <Trash2 size={12} /> Supprimer
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function UsersManagementTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [viewMode, setViewMode] = useState<'list-modern' | 'list-excel' | 'list-compact' | 'grid'>('list-modern');
  const [filter, setFilter] = useState<'all' | 'admin' | 'pro' | 'patient' | 'active' | 'inactive'>('all');
  const [users, setUsers] = useState<UserData[]>(MOCK_USERS);
  const [actionModal, setActionModal] = useState<{ type: 'edit' | 'reset' | 'status' | 'delete', user: UserData } | null>(null);
  const [page, setPage] = useState(1);

  const filtered = users.filter(user => {
    const matchSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        user.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchFilter = true;
    if (filter === 'admin') matchFilter = user.role === 'ADMIN';
    if (filter === 'pro') matchFilter = user.role === 'PRO';
    if (filter === 'patient') matchFilter = user.role === 'PATIENT';
    if (filter === 'active') matchFilter = user.status === 'ACTIVE';
    if (filter === 'inactive') matchFilter = user.status === 'INACTIVE';
    
    return matchSearch && matchFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const totalUsers = users.length;
  const totalAdmins = users.filter(a => a.role === 'ADMIN').length;
  const totalPros = users.filter(a => a.role === 'PRO').length;
  const totalPatients = users.filter(a => a.role === 'PATIENT').length;

  const handleUpdateStatus = (id: string, status: UserStatus) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status } : u));
  };
  
  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    setActionModal(null);
  };

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter as any);
    setPage(1);
  };

  const handleSearchChange = (newSearch: string) => {
    setSearchQuery(newSearch);
    setPage(1);
  };

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-text-primary/10 flex items-center justify-center flex-shrink-0">
            <User size={15} className="text-text-primary" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{totalUsers}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Total</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-rdc-blue/10 rounded-xl p-2.5 sm:p-3 border border-rdc-blue/20">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <Shield size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-blue leading-none">{totalAdmins}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Admins</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-rdc-yellow/10 rounded-xl p-2.5 sm:p-3 border border-rdc-yellow/20">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Activity size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">{totalPros}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Professionnels</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-gray-500/10 rounded-xl p-2.5 sm:p-3 border border-gray-500/20">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-500/10 flex items-center justify-center flex-shrink-0">
            <UserCheck size={15} className="text-gray-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-gray-500 leading-none">{totalPatients}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Patients</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
              <StatusFilter value={filter} onChange={handleFilterChange} />
              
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
            
            <Button variant="primary" onClick={() => {}} className="bg-rdc-blue text-white h-7 px-2.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-lg shadow-lg shadow-rdc-blue/20">
              <Plus size={13} />
              <span className="hidden sm:inline">Nouvel Utilisateur</span>
              <span className="sm:hidden">Ajouter</span>
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {showSearch && (
            <motion.div initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: 'auto', marginTop: 4 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} className="w-full overflow-hidden flex justify-end">
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Rechercher par nom ou email..." 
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
                  {['Utilisateur', 'Rôle', 'Dernière Connexion', 'Statut', 'Actions'].map(h => (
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
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Utilisateur</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Actions</span>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
              <table className="w-full text-left border-collapse hidden sm:table">
                <tbody className={cn("divide-y divide-border-default/50", viewMode === 'list-excel' && "divide-y-0")}>
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-text-tertiary">Aucun utilisateur trouvé.</td>
                    </tr>
                  ) : (
                    paginated.map((user, index) => (
                      <tr key={user.id} className={cn(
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
                              <span className="font-bold text-text-primary truncate text-[11px]">{user.name}</span>
                              <span className="text-[9px] text-text-secondary truncate">{user.email}</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <div className={cn(
                                "rounded-xl bg-bg-secondary border border-border-default flex items-center justify-center font-bold text-text-tertiary flex-shrink-0",
                                viewMode === 'list-modern' ? 'w-8 h-8 text-xs' : 'w-5 h-5 rounded-md text-[9px]'
                              )}>
                                {user.name.charAt(0)}
                              </div>
                              <div className="min-w-0">
                                <div className={cn("font-bold text-text-primary truncate", viewMode === 'list-modern' ? 'text-xs' : 'text-[10px]')}>{user.name}</div>
                                <div className={cn("text-text-secondary truncate", viewMode === 'list-modern' ? 'text-[10px]' : 'text-[8.5px]')}>{user.email}</div>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className={cn(
                          "font-medium text-text-primary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[10px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[11px] border-r border-border-default/50 font-mono'
                        )}>
                           <RoleBadge role={user.role} />
                        </td>
                        <td className={cn(
                          "text-text-secondary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[9px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[10px] border-r border-border-default/50 font-mono'
                        )}>{user.lastLogin}</td>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          {viewMode === 'list-excel' ? (
                            <span className="text-[10px] uppercase font-bold">{user.status}</span>
                          ) : (
                            <StatusBadge status={user.status} />
                          )}
                        </td>
                        <td className={cn(
                          "text-right",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5'
                        )}>
                          <UserActionDropdown user={user} onAction={(type, user) => setActionModal({ type, user })} viewMode={viewMode} index={index} total={paginated.length} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>

              <div className="sm:hidden divide-y divide-border-default/50">
                {paginated.length === 0 ? (
                  <div className="p-8 text-center text-text-tertiary text-xs">Aucun utilisateur trouvé.</div>
                ) : (
                  paginated.map((user, index) => (
                    <div key={user.id} className="p-4 hover:bg-bg-secondary transition-colors">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-bg-secondary border border-border-default flex items-center justify-center font-bold text-text-tertiary">
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-text-primary">{user.name}</div>
                            <div className="text-[10px] font-medium text-text-primary"><RoleBadge role={user.role} /></div>
                          </div>
                        </div>
                        <UserActionDropdown user={user} onAction={(type, user) => setActionModal({ type, user })} viewMode="list-modern" index={index} total={paginated.length} />
                      </div>
                      <div className="flex justify-between items-center mt-2 pl-11">
                        <StatusBadge status={user.status} />
                        <span className="text-[10px] text-text-secondary">{user.lastLogin}</span>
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
                {paginated.map((user, index) => {
                  const color = getColor(user.id);
                  return (
                  <motion.div
                    whileHover={{ y: -4 }}
                    key={user.id}
                    className="bg-bg-primary border border-border-default rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                  >
                    <div className="h-[144px] relative p-4 flex items-end justify-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>
                      <div className="absolute inset-0 opacity-[0.18]" style={{
                        backgroundImage: `linear-gradient(120deg, transparent 30%, #fff 31%, transparent 32%), linear-gradient(40deg, transparent 40%, #fff 41%, transparent 42%)`,
                        backgroundSize: '48px 48px'
                      }} />
                      
                      <div className="absolute left-4 top-4 bg-white/95 rounded-full shadow-sm overflow-hidden flex items-center justify-center scale-90 origin-top-left">
                        <StatusBadge status={user.status} />
                      </div>
                      
                      <div className="absolute right-2.5 top-2.5 z-10">
                         <UserActionDropdown user={user} onAction={(type, user) => setActionModal({ type, user })} viewMode="cover" index={index} total={paginated.length} />
                      </div>
                      
                      <div className="z-10 -mb-2">
                        <div className="w-[86px] h-[86px] rounded-full bg-white flex items-center justify-center p-1 shadow-md">
                          <div className="w-full h-full rounded-full border-2 border-border-default bg-bg-secondary flex items-center justify-center font-black text-3xl text-text-tertiary">
                            {user.name.charAt(0).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-[17px] bg-bg-primary flex-1 flex flex-col">
                      <div className="mb-2"><RoleBadge role={user.role} /></div>
                      <h3 className="font-bold text-[15px] text-text-primary mb-3.5 leading-tight truncate" title={user.name}>{user.name}</h3>
                      
                      <div className="mt-auto space-y-2 text-text-secondary text-[10px] pt-3 border-t border-border-default/50">
                        <div className="flex items-center gap-2">
                          <span className="w-4 flex justify-center text-text-tertiary">@</span> 
                          <span className="truncate">{user.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={11} className="w-4 text-text-tertiary" /> 
                          <span>{user.lastLogin}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )})}
              </div>
            </div>
            <div className="flex-shrink-0 bg-bg-primary rounded-xl border border-border-default mt-2">
              <ClassicPagination currentPage={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {actionModal?.type === 'edit' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActionModal(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-bg-primary rounded-2xl p-6 w-full max-w-md shadow-2xl border border-border-default" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-black mb-4">Modifier l'utilisateur</h3>
              <div className="space-y-4">
                 <div>
                    <label className="text-[10px] font-bold text-text-secondary uppercase mb-1 block">Nom</label>
                    <input type="text" defaultValue={actionModal.user.name} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary focus:border-rdc-blue outline-none" />
                 </div>
                 <div>
                    <label className="text-[10px] font-bold text-text-secondary uppercase mb-1 block">Email</label>
                    <input type="email" defaultValue={actionModal.user.email} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary focus:border-rdc-blue outline-none" />
                 </div>
                 <div>
                    <label className="text-[10px] font-bold text-text-secondary uppercase mb-1 block">Téléphone</label>
                    <input type="text" defaultValue={actionModal.user.phone} className="w-full bg-bg-secondary border border-border-default rounded-lg px-3 py-2 text-sm text-text-primary focus:border-rdc-blue outline-none" />
                 </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <Button variant="outline" onClick={() => setActionModal(null)}>Annuler</Button>
                <Button variant="primary" onClick={() => { /* In a real app, save here */ setActionModal(null); }}>Enregistrer</Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {actionModal?.type === 'reset' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActionModal(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-bg-primary rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-border-default text-center" onClick={e => e.stopPropagation()}>
              <div className="w-12 h-12 rounded-full bg-rdc-blue/10 flex items-center justify-center mx-auto mb-4">
                <KeyRound size={24} className="text-rdc-blue" />
              </div>
              <h3 className="text-lg font-black mb-2">Réinitialiser le mot de passe</h3>
              <p className="text-xs text-text-secondary mb-6">Un email contenant un lien de réinitialisation sera envoyé à <strong className="text-text-primary">{actionModal.user.email}</strong>.</p>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => setActionModal(null)}>Annuler</Button>
                <Button variant="primary" onClick={() => setActionModal(null)}>Envoyer l'email</Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {actionModal?.type === 'status' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActionModal(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-bg-primary rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-border-default text-center" onClick={e => e.stopPropagation()}>
              <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4", actionModal.user.status === 'ACTIVE' ? "bg-rdc-yellow/10" : "bg-emerald-500/10")}>
                <Power size={24} className={actionModal.user.status === 'ACTIVE' ? "text-rdc-yellow" : "text-emerald-500"} />
              </div>
              <h3 className="text-lg font-black mb-2">{actionModal.user.status === 'ACTIVE' ? 'Désactiver' : 'Activer'} le compte</h3>
              <p className="text-xs text-text-secondary mb-6">Êtes-vous sûr de vouloir {actionModal.user.status === 'ACTIVE' ? 'désactiver' : 'activer'} le compte de <strong className="text-text-primary">{actionModal.user.name}</strong> ?</p>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => setActionModal(null)}>Annuler</Button>
                <Button variant="primary" onClick={() => { handleUpdateStatus(actionModal.user.id, actionModal.user.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'); setActionModal(null); }}>Confirmer</Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {actionModal?.type === 'delete' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActionModal(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-bg-primary rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-border-default text-center" onClick={e => e.stopPropagation()}>
              <div className="w-12 h-12 rounded-full bg-rdc-red/10 flex items-center justify-center mx-auto mb-4">
                <Trash2 size={24} className="text-rdc-red" />
              </div>
              <h3 className="text-lg font-black mb-2 text-rdc-red">Supprimer l'utilisateur</h3>
              <p className="text-xs text-text-secondary mb-6">Cette action est irréversible. Êtes-vous sûr de vouloir supprimer <strong className="text-text-primary">{actionModal.user.name}</strong> ?</p>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => setActionModal(null)}>Annuler</Button>
                <button onClick={() => { handleDeleteUser(actionModal.user.id); setActionModal(null); }} className="px-4 py-2 bg-rdc-red text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-rdc-red/90 transition-colors">Supprimer</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
