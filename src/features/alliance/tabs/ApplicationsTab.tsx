import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import { GlassCard, Button } from '../../../components/ui/Layout';
import {
  Search, Eye, X, FileText, UserCheck, CheckCircle2, AlertCircle, Clock,
  List as ListIcon, LayoutGrid, Plus, Filter, Check, ChevronLeft, ChevronRight, Table, AlignJustify, Briefcase
} from 'lucide-react';
import OnboardingPage from '../../../pages/OnboardingPage';

// --- MOCK DATA ---

type ApplicationStatus = 'PENDING' | 'MISSING_DOCS' | 'REJECTED' | 'APPROVED' | 'SUSPENDED' | 'DEACTIVATED';

interface Application {
  id: string;
  name: string;
  speciality: string;
  date: string;
  status: ApplicationStatus;
  email: string;
  phone: string;
  experience: number;
  documents: { name: string; status: 'VERIFIED' | 'PENDING' | 'MISSING' }[];
  photo?: string;
  gender?: string;
  birthDate?: string;
  nationality?: string;
  address?: string;
  profession?: string;
  orderNumber?: string;
  languages?: string[];
}

const MOCK_APPLICATIONS: Application[] = [
  { id: '1', name: 'Dr. Kabeya Ilunga', speciality: 'Chirurgie', date: '12 Oct 2026', status: 'PENDING', email: 'kabeya.ilunga@email.com', phone: '+243 81 000 0000', experience: 5, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Curriculum vitae', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'PENDING' }, { name: 'Licence', status: 'PENDING' }, { name: 'Attestation CNOM', status: 'PENDING' }, { name: 'Assurance RC', status: 'PENDING' }, { name: 'Certificats', status: 'MISSING' }, { name: 'Casier Judiciaire', status: 'VERIFIED' }], photo: 'https://i.pravatar.cc/150?u=kabeya', gender: 'Homme', birthDate: '1985-04-12', nationality: 'Congolaise', address: '12, Av. des Cliniques, Gombe, Kinshasa', profession: 'Médecin Spécialiste', orderNumber: 'CNOM-1234-K', languages: ['Français', 'Lingala', 'Anglais'] },
  { id: '2', name: 'Dr. Aminata Kante', speciality: 'Pédiatrie', date: '14 Oct 2026', status: 'MISSING_DOCS', email: 'aminata.kante@email.com', phone: '+243 99 111 1111', experience: 3, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'MISSING' }, { name: 'Assurance RC', status: 'VERIFIED' }] },
  { id: '3', name: 'Dr. Samuel Nshuti', speciality: 'Généraliste', date: '15 Oct 2026', status: 'PENDING', email: 'samuel.nshuti@email.com', phone: '+243 82 222 2222', experience: 8, documents: [{ name: 'Carte d\'identité', status: 'PENDING' }, { name: 'Diplôme de Médecine', status: 'PENDING' }, { name: 'Attestation CNOM', status: 'PENDING' }, { name: 'Assurance RC', status: 'PENDING' }] },
  { id: '4', name: 'Dr. Elise Mateta', speciality: 'Gynécologie', date: '16 Oct 2026', status: 'REJECTED', email: 'elise.mateta@email.com', phone: '+243 89 333 3333', experience: 2, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'MISSING' }, { name: 'Assurance RC', status: 'MISSING' }] },
  { id: '5', name: 'Dr. Jean Dupont', speciality: 'Cardiologie', date: '17 Oct 2026', status: 'APPROVED', email: 'jean.dupont@email.com', phone: '+243 81 444 4444', experience: 10, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'VERIFIED' }, { name: 'Assurance RC', status: 'VERIFIED' }] },
  { id: '6', name: 'Dr. Marie Claire', speciality: 'Pédiatrie', date: '18 Oct 2026', status: 'APPROVED', email: 'marie.claire@email.com', phone: '+243 99 555 5555', experience: 4, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'VERIFIED' }, { name: 'Assurance RC', status: 'VERIFIED' }] },
  { id: '7', name: 'Dr. Albert Kazadi', speciality: 'Généraliste', date: '19 Oct 2026', status: 'PENDING', email: 'albert.kazadi@email.com', phone: '+243 82 666 6666', experience: 1, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'PENDING' }, { name: 'Attestation CNOM', status: 'PENDING' }, { name: 'Assurance RC', status: 'PENDING' }] },
  { id: '8', name: 'Dr. Sophie Tshitenge', speciality: 'Gynécologie', date: '20 Oct 2026', status: 'MISSING_DOCS', email: 'sophie.tshitenge@email.com', phone: '+243 89 777 7777', experience: 6, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'VERIFIED' }, { name: 'Assurance RC', status: 'MISSING' }] },
  { id: '9', name: 'Dr. Paul Mutombo', speciality: 'Cardiologie', date: '21 Oct 2026', status: 'APPROVED', email: 'paul.mutombo@email.com', phone: '+243 81 888 8888', experience: 12, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'VERIFIED' }, { name: 'Assurance RC', status: 'VERIFIED' }] },
  { id: '10', name: 'Dr. Lucie Ngalula', speciality: 'Généraliste', date: '22 Oct 2026', status: 'PENDING', email: 'lucie.ngalula@email.com', phone: '+243 99 999 9999', experience: 3, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'PENDING' }, { name: 'Attestation CNOM', status: 'PENDING' }, { name: 'Assurance RC', status: 'PENDING' }] },
  { id: '11', name: 'Dr. Emmanuel Ilunga', speciality: 'Chirurgie', date: '23 Oct 2026', status: 'REJECTED', email: 'emmanuel.ilunga@email.com', phone: '+243 82 101 0101', experience: 7, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'MISSING' }, { name: 'Assurance RC', status: 'MISSING' }] },
  { id: '12', name: 'Dr. Sarah Kamano', speciality: 'Gynécologie', date: '24 Oct 2026', status: 'APPROVED', email: 'sarah.kamano@email.com', phone: '+243 89 202 0202', experience: 5, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'VERIFIED' }, { name: 'Assurance RC', status: 'VERIFIED' }] },
  { id: '13', name: 'Dr. Alain Mbuyi', speciality: 'Pédiatrie', date: '25 Oct 2026', status: 'PENDING', email: 'alain.mbuyi@email.com', phone: '+243 81 303 0303', experience: 2, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'PENDING' }, { name: 'Attestation CNOM', status: 'PENDING' }, { name: 'Assurance RC', status: 'PENDING' }] },
  { id: '14', name: 'Dr. Chantal Tshilolo', speciality: 'Généraliste', date: '26 Oct 2026', status: 'MISSING_DOCS', email: 'chantal.tshilolo@email.com', phone: '+243 99 404 0404', experience: 9, documents: [{ name: 'Carte d\'identité', status: 'VERIFIED' }, { name: 'Diplôme de Médecine', status: 'VERIFIED' }, { name: 'Attestation CNOM', status: 'MISSING' }, { name: 'Assurance RC', status: 'VERIFIED' }] },
];

const ITEMS_PER_PAGE = 6;

const getColor = (id: string) => {
  const colors = [
    '#10B981', '#005BBB', '#F59E0B', '#CE1021', '#3B82F6', '#007FFF',
  ];
  return colors[parseInt(id) % colors.length] || colors[0];
};

// --- COMPONENTS ---

const StatusBadge = ({ status }: { status: ApplicationStatus }) => {
  switch (status) {
    case 'PENDING':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-blue/10 text-rdc-blue border border-rdc-blue/20"><Clock size={12} /> En attente</span>;
    case 'MISSING_DOCS':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-yellow/10 text-rdc-yellow border border-rdc-yellow/20"><AlertCircle size={12} /> Complément requis</span>;
    case 'REJECTED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rdc-red/10 text-rdc-red border border-rdc-red/20"><X size={12} /> Rejetée</span>;
    case 'APPROVED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"><CheckCircle2 size={12} /> Approuvée</span>;
    case 'SUSPENDED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-500/10 text-orange-500 border border-orange-500/20"><AlertCircle size={12} /> Suspendue</span>;
    case 'DEACTIVATED':
      return <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-zinc-500/10 text-zinc-500 border border-zinc-500/20"><X size={12} /> Désactivée</span>;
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
    { id: 'all', label: 'Toutes' },
    { id: 'pending', label: 'En attente' },
    { id: 'missing', label: 'Incomplets' },
    { id: 'approved', label: 'Approuvées' },
    { id: 'rejected', label: 'Rejetées' },
    { id: 'suspended', label: 'Suspendues' },
    { id: 'deactivated', label: 'Désactivées' },
  ];

  return (
    <div className="relative">
      <button
        title="Filtrer par statut"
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

export default function ApplicationsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [viewMode, setViewMode] = useState<'list-modern' | 'list-excel' | 'list-compact' | 'grid'>('list-modern');
  const [filter, setFilter] = useState<'all' | 'pending' | 'missing' | 'approved' | 'rejected' | 'suspended' | 'deactivated'>('all');
  const [applications, setApplications] = useState<Application[]>(MOCK_APPLICATIONS);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = applications.filter(app => {
    const matchSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        app.speciality.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchFilter = true;
    if (filter === 'pending') matchFilter = app.status === 'PENDING';
    if (filter === 'missing') matchFilter = app.status === 'MISSING_DOCS';
    if (filter === 'approved') matchFilter = app.status === 'APPROVED';
    if (filter === 'rejected') matchFilter = app.status === 'REJECTED';
    if (filter === 'suspended') matchFilter = app.status === 'SUSPENDED';
    if (filter === 'deactivated') matchFilter = app.status === 'DEACTIVATED';
    
    return matchSearch && matchFilter;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const totalPending = applications.filter(a => a.status === 'PENDING').length;
  const totalMissing = applications.filter(a => a.status === 'MISSING_DOCS').length;
  const totalRejected = applications.filter(a => a.status === 'REJECTED').length;
  const totalApproved = applications.filter(a => a.status === 'APPROVED').length;

  const handleUpdateStatus = (id: string, status: ApplicationStatus) => {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, status } : app));
    setSelectedApp(null);
  };

  const handleAddCandidate = (formData: any) => {
    const newApp: Application = {
      id: Date.now().toString(),
      name: `${formData.prenom} ${formData.nom}`.trim() || 'Sans nom',
      speciality: formData.specialite || 'Non spécifiée',
      date: new Date().toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: formData.statut || 'PENDING',
      email: formData.email || 'N/A',
      phone: formData.telephone || 'N/A',
      experience: parseInt(formData.experience) || 0,
      documents: [
        { name: "Carte d'identité", status: formData.doc_identite ? 'VERIFIED' : 'MISSING' },
        { name: "Curriculum vitae", status: formData.doc_cv ? 'VERIFIED' : 'MISSING' },
        { name: "Diplôme de Médecine", status: formData.doc_diplomes ? 'VERIFIED' : 'MISSING' },
        { name: "Licence", status: formData.doc_licence ? 'VERIFIED' : 'MISSING' },
        { name: "Attestation CNOM", status: formData.doc_attestation ? 'VERIFIED' : 'MISSING' },
        { name: "Assurance RC", status: formData.doc_assurance ? 'VERIFIED' : 'MISSING' },
        { name: "Certificats", status: formData.doc_certificats ? 'VERIFIED' : 'MISSING' },
        { name: "Casier Judiciaire", status: formData.doc_casier ? 'VERIFIED' : 'MISSING' }
      ],
      photo: formData.photo,
      gender: formData.sexe,
      birthDate: formData.dateNaissance,
      nationality: formData.nationalite,
      address: formData.adresse,
      profession: formData.profession,
      orderNumber: formData.numOrdre,
      languages: formData.langues ? formData.langues.split(', ').filter(Boolean) : []
    };
    setApplications(prev => [newApp, ...prev]);
    setShowAddModal(false);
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
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <Clock size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{totalPending}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">En attente</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <AlertCircle size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{totalMissing}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Incomplets</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-emerald-500/10 rounded-xl p-2.5 sm:p-3 border border-emerald-500/20">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">{totalApproved}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Approuvées</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-rdc-red/10 rounded-xl p-2.5 sm:p-3 border border-rdc-red/20">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-red/10 flex items-center justify-center flex-shrink-0">
            <X size={15} className="text-rdc-red" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-red leading-none">{totalRejected}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Rejetées</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <div className="flex items-center gap-2">
            {/* Filter, View & Search toggle */}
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
            
            <Button variant="primary" onClick={() => setShowAddModal(true)} className="bg-rdc-blue text-white h-7 px-2.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-lg shadow-lg shadow-rdc-blue/20">
              <Plus size={13} />
              <span className="hidden sm:inline">Nouvelle Candidature</span>
              <span className="sm:hidden">Ajouter</span>
            </Button>
          </div>
        </div>

        {/* Expandable Search Input */}
        <AnimatePresence>
          {showSearch && (
            <motion.div initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: 'auto', marginTop: 4 }} exit={{ opacity: 0, height: 0, marginTop: 0 }} className="w-full overflow-hidden flex justify-end">
              <div className="relative w-full sm:w-72">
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
            {/* Desktop table header */}
            <table className="w-full text-left border-collapse hidden sm:table">
              <thead>
                <tr className={cn("bg-bg-secondary/50 border-b border-border-default", viewMode === 'list-excel' && "bg-bg-secondary/80")}>
                  {['Candidat', 'Spécialité', 'Date', 'Statut', 'Détails'].map(h => (
                    <th key={h} className={cn(
                      "font-black uppercase tracking-widest text-text-tertiary",
                      viewMode === 'list-modern' && "px-4 sm:px-6 py-3 sm:py-4 text-[10px]",
                      viewMode === 'list-compact' && "px-2 sm:px-3 py-1 text-[8px]",
                      viewMode === 'list-excel' && "px-3 sm:px-4 py-2 text-[10px] border-r border-border-default/50 last:border-r-0 text-text-primary",
                      h === 'Détails' && 'text-right'
                    )}>{h}</th>
                  ))}
                </tr>
              </thead>
            </table>
            
            {/* Mobile table header */}
            <div className="flex justify-between items-center px-4 py-3 bg-bg-secondary/50 border-b border-border-default sm:hidden">
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Candidat</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Détails</span>
            </div>

            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto custom-scrollbar min-h-0">
              {/* Desktop table body */}
              <table className="w-full text-left border-collapse hidden sm:table">
                <tbody className={cn("divide-y divide-border-default/50", viewMode === 'list-excel' && "divide-y-0")}>
                  {paginated.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-text-tertiary">Aucune candidature trouvée.</td>
                    </tr>
                  ) : (
                    paginated.map(app => (
                      <tr key={app.id} className={cn(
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
                              <span className="font-bold text-text-primary truncate text-[11px]">{app.name}</span>
                              <span className="text-[9px] text-text-secondary truncate">{app.email}</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 sm:gap-2">
                              <div className={cn(
                                "rounded-xl bg-bg-secondary border border-border-default flex items-center justify-center font-bold text-text-tertiary flex-shrink-0",
                                viewMode === 'list-modern' ? 'w-8 h-8 text-xs' : 'w-5 h-5 rounded-md text-[9px]'
                              )}>
                                {app.name.charAt(4)}
                              </div>
                              <div className="min-w-0">
                                <div className={cn("font-bold text-text-primary truncate", viewMode === 'list-modern' ? 'text-xs' : 'text-[10px]')}>{app.name}</div>
                                <div className={cn("text-text-secondary truncate", viewMode === 'list-modern' ? 'text-[10px]' : 'text-[8.5px]')}>{app.email}</div>
                              </div>
                            </div>
                          )}
                        </td>
                        <td className={cn(
                          "font-medium text-text-primary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[10px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[11px] border-r border-border-default/50 font-mono'
                        )}>{app.speciality}</td>
                        <td className={cn(
                          "text-text-secondary",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4 text-xs',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1 text-[9px]',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 text-[10px] border-r border-border-default/50 font-mono'
                        )}>{app.date}</td>
                        <td className={cn(
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5 border-r border-border-default/50'
                        )}>
                          {viewMode === 'list-excel' ? (
                            <span className="text-[10px] uppercase font-bold">{app.status}</span>
                          ) : (
                            <StatusBadge status={app.status} />
                          )}
                        </td>
                        <td className={cn(
                          "text-right",
                          viewMode === 'list-modern' && 'px-4 sm:px-6 py-3 sm:py-4',
                          viewMode === 'list-compact' && 'px-2 sm:px-3 py-1',
                          viewMode === 'list-excel' && 'px-3 sm:px-4 py-1.5'
                        )}>
                          <button 
                            onClick={() => setSelectedApp(app)}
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

              {/* Mobile body */}
              <div className="sm:hidden divide-y divide-border-default/50">
                {paginated.length === 0 ? (
                  <div className="p-8 text-center text-text-tertiary text-xs">Aucune candidature trouvée.</div>
                ) : (
                  paginated.map(app => (
                    <div key={app.id} className="p-4 hover:bg-bg-secondary transition-colors">
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-xl bg-bg-secondary border border-border-default flex items-center justify-center font-bold text-text-tertiary">
                            {app.name.charAt(4)}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-text-primary">{app.name}</div>
                            <div className="text-[10px] font-medium text-text-primary">{app.speciality}</div>
                          </div>
                        </div>
                        <button 
                          onClick={() => setSelectedApp(app)}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-bg-secondary text-text-tertiary hover:bg-rdc-blue hover:text-white transition-colors border border-border-default hover:border-rdc-blue"
                        >
                          <Eye size={14} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center mt-2 pl-11">
                        <StatusBadge status={app.status} />
                        <span className="text-[10px] text-text-secondary">{app.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            
            {/* Pagination fixed at bottom */}
            <div className="border-t border-border-default bg-bg-secondary/30 mt-auto flex-shrink-0">
              <ClassicPagination currentPage={page} totalPages={totalPages} onChange={setPage} />
            </div>
          </GlassCard>
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
                {paginated.map(app => {
                  const color = getColor(app.id);
                  return (
                  <motion.div
                    whileHover={{ y: -4 }}
                    key={app.id}
                    className="bg-bg-primary border border-border-default rounded-2xl overflow-hidden text-left shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
                  >
                    <div className="h-[144px] relative p-4 flex items-end justify-center overflow-hidden" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)` }}>
                      <div className="absolute inset-0 opacity-[0.18]" style={{
                        backgroundImage: `linear-gradient(120deg, transparent 30%, #fff 31%, transparent 32%), linear-gradient(40deg, transparent 40%, #fff 41%, transparent 42%)`,
                        backgroundSize: '48px 48px'
                      }} />
                      
                      <div className="absolute left-4 top-4 bg-white/95 rounded-full shadow-sm overflow-hidden flex items-center justify-center scale-90 origin-top-left">
                        <StatusBadge status={app.status} />
                      </div>
                      
                      <button 
                        onClick={() => setSelectedApp(app)}
                        className="absolute right-2.5 top-2.5 w-[30px] h-[30px] rounded-lg bg-black/10 text-white flex items-center justify-center hover:bg-black/20 transition-colors z-10"
                        title="Voir Dossier"
                      >
                        <Eye size={16} />
                      </button>
                      
                      <div className="z-10 -mb-2">
                        <div className="w-[86px] h-[86px] rounded-full bg-white flex items-center justify-center p-1 shadow-md">
                          <div className="w-full h-full rounded-full border-2 border-border-default bg-bg-secondary flex items-center justify-center font-black text-3xl text-text-tertiary">
                            {app.name.charAt(4).toUpperCase()}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-[17px] bg-bg-primary flex-1 flex flex-col">
                      <span className="block text-text-tertiary text-[10px] tracking-[0.1em] uppercase font-bold mb-1 truncate">{app.speciality}</span>
                      <h3 className="font-bold text-[15px] text-text-primary mb-3.5 leading-tight truncate" title={app.name}>{app.name}</h3>
                      
                      <div className="mt-auto space-y-2 text-text-secondary text-[10px] pt-3 border-t border-border-default/50">
                        <div className="flex items-center gap-2">
                          <span className="w-4 flex justify-center text-text-tertiary">@</span> 
                          <span className="truncate">{app.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={11} className="w-4 text-text-tertiary" /> 
                          <span>{app.date}</span>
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

      {/* Review Modal */}
      <AnimatePresence>
        {selectedApp && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={() => setSelectedApp(null)}
            >
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-bg-primary border border-border-default rounded-2xl shadow-2xl w-full max-w-3xl max-h-full flex flex-col overflow-hidden"
                onClick={e => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-6 border-b border-border-default flex justify-between items-start bg-bg-secondary/30">
                  <div className="flex gap-4 items-center">
                    <div className="w-14 h-14 rounded-2xl bg-bg-secondary border border-border-default flex items-center justify-center font-black text-2xl text-text-tertiary shadow-inner overflow-hidden">
                      {selectedApp.photo ? (
                         <img src={selectedApp.photo} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                         selectedApp.name.charAt(4).toUpperCase()
                      )}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-text-primary">{selectedApp.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm font-bold text-text-primary">{selectedApp.profession || 'Médecin'}</span>
                        <span className="w-1 h-1 rounded-full bg-border-default"></span>
                        <span className="text-sm font-medium text-text-secondary">{selectedApp.speciality}</span>
                        <span className="w-1 h-1 rounded-full bg-border-default"></span>
                        <span className="text-sm font-medium text-text-secondary">{selectedApp.experience} ans d'expérience</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setSelectedApp(null)} className="p-2 text-text-tertiary hover:text-text-primary rounded-lg hover:bg-bg-secondary transition-colors">
                    <X size={20} />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
                  
                  {/* Status Banner */}
                  <div className="flex items-center justify-between p-4 rounded-xl border border-border-default bg-bg-secondary/50">
                    <div>
                      <div className="text-xs font-bold text-text-secondary uppercase mb-1">Statut de la candidature</div>
                      <StatusBadge status={selectedApp.status} />
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-text-secondary uppercase mb-1">Date de soumission</div>
                      <div className="text-sm font-medium text-text-primary">{selectedApp.date}</div>
                    </div>
                  </div>

                  {/* Info Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-xs font-black text-text-secondary uppercase tracking-widest mb-3 flex items-center gap-2">
                        <UserCheck size={14} className="text-rdc-blue" /> Informations Personnelles
                      </h4>
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Sexe</div>
                          <div className="text-sm font-medium text-text-primary">{selectedApp.gender || '-'}</div>
                        </div>
                        <div className="p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Naissance</div>
                          <div className="text-sm font-medium text-text-primary">{selectedApp.birthDate || '-'}</div>
                        </div>
                        <div className="col-span-2 p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Nationalité</div>
                          <div className="text-sm font-medium text-text-primary">{selectedApp.nationality || '-'}</div>
                        </div>
                        <div className="p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Téléphone</div>
                          <div className="text-sm font-medium text-text-primary">{selectedApp.phone}</div>
                        </div>
                        <div className="p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Email</div>
                          <div className="text-sm font-medium text-text-primary truncate" title={selectedApp.email}>{selectedApp.email}</div>
                        </div>
                        <div className="col-span-2 p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Adresse</div>
                          <div className="text-sm font-medium text-text-primary">{selectedApp.address || '-'}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-black text-text-secondary uppercase tracking-widest mb-3 flex items-center gap-2">
                        <Briefcase size={14} className="text-rdc-blue" /> Informations Professionnelles
                      </h4>
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="col-span-2 p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">N° d'inscription à l'Ordre</div>
                          <div className="text-sm font-medium text-text-primary">{selectedApp.orderNumber || '-'}</div>
                        </div>
                        <div className="col-span-2 p-3 rounded-lg border border-border-default bg-bg-primary">
                          <div className="text-[10px] font-bold text-text-secondary uppercase">Langues parlées</div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedApp.languages?.length ? selectedApp.languages.map((l, i) => (
                              <span key={i} className="px-2 py-0.5 rounded text-xs bg-bg-secondary text-text-secondary border border-border-default">{l}</span>
                            )) : <span className="text-sm font-medium text-text-primary">-</span>}
                          </div>
                        </div>
                      </div>

                      <h4 className="text-xs font-black text-text-secondary uppercase tracking-widest mb-3 flex items-center gap-2">
                        <FileText size={14} className="text-rdc-blue" /> Documents ({selectedApp.documents.length})
                      </h4>
                      <div className="space-y-2">
                        {selectedApp.documents.map((doc, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 rounded-lg border border-border-default bg-bg-primary hover:bg-bg-secondary transition-colors group cursor-pointer">
                            <div className="flex items-center gap-3">
                              <FileText size={16} className="text-text-tertiary group-hover:text-rdc-blue transition-colors" />
                              <span className="text-sm font-medium text-text-primary">{doc.name}</span>
                            </div>
                            <div>
                              {doc.status === 'VERIFIED' && <CheckCircle2 size={16} className="text-emerald-500" />}
                              {doc.status === 'PENDING' && <Clock size={16} className="text-rdc-yellow" />}
                              {doc.status === 'MISSING' && <AlertCircle size={16} className="text-rdc-red" />}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer (Actions) */}
                <div className="p-6 border-t border-border-default bg-bg-secondary/30 flex flex-wrap justify-end gap-3">
                  <Button variant="outline" onClick={() => handleUpdateStatus(selectedApp.id, 'DEACTIVATED')} className="text-zinc-500 hover:bg-zinc-500/10 border-transparent hover:border-zinc-500/30 text-xs">
                    Désactiver
                  </Button>
                  <Button variant="outline" onClick={() => handleUpdateStatus(selectedApp.id, 'SUSPENDED')} className="text-orange-500 hover:bg-orange-500/10 border-transparent hover:border-orange-500/30 text-xs">
                    Suspendre
                  </Button>
                  <Button variant="outline" onClick={() => handleUpdateStatus(selectedApp.id, 'REJECTED')} className="text-rdc-red hover:bg-rdc-red/10 border-transparent hover:border-rdc-red/30 text-xs">
                    Refuser
                  </Button>
                  <Button variant="secondary" onClick={() => handleUpdateStatus(selectedApp.id, 'MISSING_DOCS')} className="border-rdc-yellow text-rdc-yellow hover:bg-rdc-yellow/10 text-xs">
                    Compléments
                  </Button>
                  <Button variant="primary" onClick={() => handleUpdateStatus(selectedApp.id, 'APPROVED')} className="bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30 text-xs">
                    Approuver
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Modal Add Candidate ── */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[800px] max-h-[95vh] overflow-hidden rounded-[32px] shadow-2xl flex flex-col"
            >
              <div className="w-full flex-1 overflow-y-auto custom-scrollbar relative">
                <OnboardingPage 
                  isAdminMode={true} 
                  onAdminSubmit={handleAddCandidate}
                  onAdminCancel={() => setShowAddModal(false)}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
