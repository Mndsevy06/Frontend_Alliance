import React, { useState, useRef, DragEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import { GlassCard, Button } from '../../../components/ui/Layout';
import {
  Activity, Clock, CheckCircle2, ShieldAlert, MapPin, Search, Filter, Plus, User, Stethoscope, AlertTriangle, ArrowRight, Download, X, FileText, FileSpreadsheet
} from 'lucide-react';

// --- MOCK DATA ---

type InterventionStatus = 'PENDING' | 'ONGOING' | 'COMPLETED';
type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

interface Intervention {
  id: string;
  patientName: string;
  type: string;
  address: string;
  status: InterventionStatus;
  urgency: UrgencyLevel;
  time: string;
  assignedTo?: string;
}

const INITIAL_MOCK_INTERVENTIONS: Intervention[] = [
  { id: '1', patientName: 'Jean Mukendi', type: 'Consultation Générale', address: 'Gombe, Kinshasa', status: 'PENDING', urgency: 'LOW', time: '14:30' },
  { id: '2', patientName: 'Marie Louise', type: 'Soins Infirmiers', address: 'Limete, Kinshasa', status: 'ONGOING', urgency: 'MEDIUM', time: '13:15', assignedTo: 'Dr. Sophie Tshitenge' },
  { id: '3', patientName: 'Albert Ngoyi', type: 'Urgence Cardiaque', address: 'Ngaliema, Kinshasa', status: 'ONGOING', urgency: 'CRITICAL', time: '14:00', assignedTo: 'Dr. Paul Mutombo' },
  { id: '4', patientName: 'Chantal K.', type: 'Pédiatrie', address: 'Bandal, Kinshasa', status: 'COMPLETED', urgency: 'MEDIUM', time: '10:00', assignedTo: 'Dr. Marie Claire' },
  { id: '5', patientName: 'Lucie M.', type: 'Pansement', address: 'Kintambo, Kinshasa', status: 'PENDING', urgency: 'LOW', time: '15:45' },
  { id: '6', patientName: 'Pierre C.', type: 'Accident Domestique', address: 'Lemba, Kinshasa', status: 'PENDING', urgency: 'HIGH', time: '14:50' },
  { id: '7', patientName: 'David L.', type: 'Consultation', address: 'Gombe, Kinshasa', status: 'COMPLETED', urgency: 'LOW', time: '09:30', assignedTo: 'Dr. Jean Dupont' },
];

const URGENCY_CONFIG = {
  LOW: { color: 'text-emerald-500', bg: 'bg-emerald-500/10', label: 'Basse' },
  MEDIUM: { color: 'text-rdc-yellow', bg: 'bg-rdc-yellow/10', label: 'Moyenne' },
  HIGH: { color: 'text-orange-500', bg: 'bg-orange-500/10', label: 'Haute' },
  CRITICAL: { color: 'text-rdc-red', bg: 'bg-rdc-red/10', label: 'Critique' },
};

// --- COMPONENT ---

const InterventionCard = ({ item, onMove, onDropCard, onDragStartCard, onDragEndCard }: { item: Intervention, onMove: (id: string) => void, onDropCard: (id: string, col: string) => void, onDragStartCard: (col: string) => void, onDragEndCard: () => void }) => {
  const urgency = URGENCY_CONFIG[item.urgency];
  
  return (
    <motion.div 
      layout
      layoutId={item.id}
      initial={{ opacity: 0, y: 10, zIndex: 50 }}
      animate={{ opacity: 1, y: 0, zIndex: 1, transition: { zIndex: { delay: 0.3 } } }}
      drag
      dragSnapToOrigin={true}
      whileDrag={{ scale: 1.05, zIndex: 9999, rotate: 3, cursor: 'grabbing', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
      onDragStart={() => onDragStartCard(item.status)}
      onDragEnd={(e: any, info: any) => {
        onDragEndCard();
        let clientX = info.point.x;
        let clientY = info.point.y;
        if ('clientX' in e) { clientX = e.clientX; clientY = e.clientY; }
        else if (e.changedTouches && e.changedTouches.length > 0) { clientX = e.changedTouches[0].clientX; clientY = e.changedTouches[0].clientY; }
        else { clientX -= window.scrollX; clientY -= window.scrollY; }
        
        const elements = document.elementsFromPoint(clientX, clientY);
        const columnEl = elements.find(el => el.hasAttribute('data-column'));
        if (columnEl) {
          const targetCol = columnEl.getAttribute('data-column');
          if (targetCol && targetCol !== item.status) {
            onDropCard(item.id, targetCol);
          }
        }
      }}
      className="relative bg-bg-secondary/60 backdrop-blur-sm border border-border-default hover:border-rdc-blue/50 rounded-2xl p-4 shadow-lg transition-colors group cursor-grab touch-none"
    >
      <div className="flex justify-between items-start mb-3 pointer-events-none">
        <div className={cn("px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1", urgency.bg, urgency.color)}>
          {item.urgency === 'CRITICAL' ? <AlertTriangle size={10} /> : <Activity size={10} />}
          {urgency.label}
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-text-secondary bg-bg-primary px-2 py-1 rounded-lg border border-border-default">
          <Clock size={10} /> {item.time}
        </div>
      </div>

      <h4 className="font-bold text-text-primary text-sm mb-1 group-hover:text-rdc-blue transition-colors pointer-events-none">{item.patientName}</h4>
      <div className="flex items-center gap-1.5 text-[10px] text-text-secondary mb-3 pointer-events-none">
        <Stethoscope size={12} className="text-text-tertiary" /> {item.type}
      </div>

      <div className="space-y-2 mb-4 pointer-events-none">
        <div className="flex items-start gap-2 text-[10px] text-text-secondary bg-bg-primary/50 p-2 rounded-xl">
          <MapPin size={12} className="text-text-tertiary mt-0.5 flex-shrink-0" />
          <span className="leading-tight">{item.address}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-border-default/50 flex items-center justify-between">
        {item.assignedTo ? (
          <div className="flex items-center gap-2 pointer-events-none">
            <div className="w-6 h-6 rounded-md bg-rdc-blue/20 text-rdc-blue flex items-center justify-center font-bold text-[9px]">
              {item.assignedTo.charAt(4)}
            </div>
            <span className="text-[10px] font-bold text-text-primary truncate max-w-[100px]">{item.assignedTo}</span>
          </div>
        ) : (
          <div className="text-[10px] font-bold text-text-tertiary flex items-center gap-1 pointer-events-none">
            <User size={12} /> Non assigné
          </div>
        )}
        
        {item.status !== 'COMPLETED' && (
          <button 
            onClick={(e) => { e.stopPropagation(); onMove(item.id); }}
            className="w-7 h-7 rounded-lg bg-bg-primary border border-border-default hover:border-rdc-blue hover:text-rdc-blue flex items-center justify-center text-text-tertiary transition-colors relative z-10"
          >
            <ArrowRight size={14} />
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default function InterventionsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [interventions, setInterventions] = useState<Intervention[]>(INITIAL_MOCK_INTERVENTIONS);
  
  // Modals & Dropdowns
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [newMission, setNewMission] = useState<Partial<Intervention>>({
    patientName: '', type: '', address: '', urgency: 'LOW', assignedTo: '', time: ''
  });

  const [draggingCol, setDraggingCol] = useState<string | null>(null);

  const onDropCard = (id: string, col: string) => {
    // Garde la colonne de destination au premier plan pendant l'animation de vol
    setDraggingCol(col);
    setTimeout(() => setDraggingCol(null), 400);

    setInterventions(prev => {
      const itemIndex = prev.findIndex(i => i.id === id);
      if (itemIndex === -1) return prev;
      const item = { ...prev[itemIndex], status: col as InterventionStatus };
      const newInterventions = [...prev];
      newInterventions.splice(itemIndex, 1);
      newInterventions.unshift(item);
      return newInterventions;
    });
  };

  const filtered = interventions.filter(i => 
    i.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    i.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pending = filtered.filter(i => i.status === 'PENDING');
  const ongoing = filtered.filter(i => i.status === 'ONGOING');
  const completed = filtered.filter(i => i.status === 'COMPLETED');

  const onMove = (id: string) => {
    setInterventions(prev => {
      const itemIndex = prev.findIndex(i => i.id === id);
      if (itemIndex === -1) return prev;
      
      let newStatus = prev[itemIndex].status;
      if (newStatus === 'PENDING') newStatus = 'ONGOING';
      else if (newStatus === 'ONGOING') newStatus = 'COMPLETED';

      // Garde la colonne de destination au premier plan pendant l'animation
      setDraggingCol(newStatus);
      setTimeout(() => setDraggingCol(null), 400);

      const item = { ...prev[itemIndex], status: newStatus as InterventionStatus };
      const newInterventions = [...prev];
      newInterventions.splice(itemIndex, 1);
      newInterventions.unshift(item);
      return newInterventions;
    });
  };

  const handleCreateMission = (e: React.FormEvent) => {
    e.preventDefault();
    const mission: Intervention = {
      id: Math.random().toString(36).substr(2, 9),
      patientName: newMission.patientName || 'Inconnu',
      type: newMission.type || 'Général',
      address: newMission.address || 'À préciser',
      urgency: newMission.urgency as UrgencyLevel || 'LOW',
      time: newMission.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'PENDING',
      assignedTo: newMission.assignedTo || undefined,
    };
    setInterventions(prev => [...prev, mission]);
    setIsModalOpen(false);
    setNewMission({ patientName: '', type: '', address: '', urgency: 'LOW', assignedTo: '', time: '' });
  };

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <Activity size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{interventions.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Missions (Aujourd'hui)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Clock size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">{pending.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">En Attente</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <ShieldAlert size={15} className="text-orange-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-orange-500 leading-none">{ongoing.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">En Cours</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">{completed.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Terminées</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <div className="flex items-center gap-2">
            
            {/* Carte de contrôles unifiée (Recherche, Filtre, Export) */}
            <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
              <button 
                title="Rechercher" 
                onClick={() => setShowSearch(!showSearch)}
                className={cn('p-1.5 rounded-md transition-colors', showSearch ? 'bg-bg-primary text-rdc-blue shadow-sm' : 'text-text-secondary hover:bg-bg-primary hover:text-rdc-blue')}
              >
                <Search size={14} />
              </button>
              
              <div className="w-px h-3.5 bg-border-default mx-1" />
              
              <button title="Filtrer" className="p-1.5 rounded-md text-text-secondary hover:bg-bg-primary hover:text-rdc-blue transition-colors">
                <Filter size={14} />
              </button>

              <div className="w-px h-3.5 bg-border-default mx-1" />

              <div className="relative">
                <button 
                  title="Exporter"
                  onClick={() => setIsExportOpen(!isExportOpen)}
                  className="p-1.5 rounded-md text-text-secondary hover:bg-bg-primary hover:text-rdc-blue flex items-center justify-center transition-colors"
                >
                  <Download size={14} />
                </button>
                
                <AnimatePresence>
                  {isExportOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-36 bg-bg-secondary/90 backdrop-blur-md border border-border-default rounded-xl shadow-xl overflow-hidden z-20"
                    >
                      <button onClick={() => setIsExportOpen(false)} className="w-full text-left px-4 py-2 text-[10px] font-bold text-text-primary hover:bg-rdc-red hover:text-white flex items-center gap-2 transition-colors">
                        <FileText size={12} /> Export PDF
                      </button>
                      <button onClick={() => setIsExportOpen(false)} className="w-full text-left px-4 py-2 text-[10px] font-bold text-text-primary hover:bg-emerald-500 hover:text-white flex items-center gap-2 transition-colors">
                        <FileSpreadsheet size={12} /> Export CSV
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bouton Nouvelle Mission (Texte complet) */}
            <Button variant="primary" onClick={() => setIsModalOpen(true)} className="bg-rdc-blue text-white h-9 px-3 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-lg shadow-lg shadow-rdc-blue/20">
              <Plus size={13} />
              <span className="hidden sm:inline">Nouvelle Mission</span>
              <span className="sm:hidden">Mission</span>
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
                  placeholder="Rechercher par patient ou type..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-bg-secondary/50 border border-border-default rounded-xl pl-9 pr-4 py-1.5 text-xs text-text-primary focus:outline-none focus:border-rdc-blue transition-colors placeholder:text-text-tertiary shadow-inner"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Kanban Board ── */}
      <div className="flex-1 overflow-auto custom-scrollbar pb-4">
        {/* items-stretch force toutes les colonnes à avoir la même hauteur (taille statique unifiée) */}
        <div className="flex gap-4 min-w-max px-2 min-h-[75vh] items-stretch">
          
          {/* Column: PENDING */}
          <div 
            data-column="PENDING"
            className={cn(
              "flex-1 flex flex-col w-[280px] max-w-[350px] bg-bg-secondary/30 rounded-[2rem] border-2 border-dashed border-border-default transition-colors relative",
              draggingCol === 'PENDING' ? 'z-50' : 'z-0'
            )}
          >
            <div className="p-4 border-b border-border-default/50 flex items-center justify-between bg-bg-secondary/50 pointer-events-none rounded-t-[2rem]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rdc-yellow shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                <h3 className="font-black text-xs uppercase tracking-widest text-text-primary">En Attente</h3>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-rdc-yellow/10 text-rdc-yellow text-[10px] font-bold">{pending.length}</span>
            </div>
            <div className="flex-1 p-3 space-y-3">
              <AnimatePresence mode="popLayout">
                {pending.map(item => <InterventionCard key={item.id} item={item} onMove={onMove} onDropCard={onDropCard} onDragStartCard={setDraggingCol} onDragEndCard={() => setDraggingCol(null)} />)}
              </AnimatePresence>
              {pending.length === 0 && <div className="text-center p-4 text-[10px] text-text-tertiary font-bold uppercase">Aucune mission</div>}
            </div>
          </div>

          {/* Column: ONGOING */}
          <div 
            data-column="ONGOING"
            className={cn(
              "flex-1 flex flex-col w-[280px] max-w-[350px] bg-bg-secondary/30 rounded-[2rem] border-2 border-dashed border-border-default transition-colors relative",
              draggingCol === 'ONGOING' ? 'z-50' : 'z-0'
            )}
          >
            <div className="p-4 border-b border-border-default/50 flex items-center justify-between bg-bg-secondary/50 pointer-events-none rounded-t-[2rem]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)] animate-pulse" />
                <h3 className="font-black text-xs uppercase tracking-widest text-text-primary">En Cours</h3>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-orange-500/10 text-orange-500 text-[10px] font-bold">{ongoing.length}</span>
            </div>
            <div className="flex-1 p-3 space-y-3">
              <AnimatePresence mode="popLayout">
                {ongoing.map(item => <InterventionCard key={item.id} item={item} onMove={onMove} onDropCard={onDropCard} onDragStartCard={setDraggingCol} onDragEndCard={() => setDraggingCol(null)} />)}
              </AnimatePresence>
              {ongoing.length === 0 && <div className="text-center p-4 text-[10px] text-text-tertiary font-bold uppercase">Aucune mission</div>}
            </div>
          </div>

          {/* Column: COMPLETED */}
          <div 
            data-column="COMPLETED"
            className={cn(
              "flex-1 flex flex-col w-[280px] max-w-[350px] bg-bg-secondary/30 rounded-[2rem] border-2 border-dashed border-border-default transition-colors relative",
              draggingCol === 'COMPLETED' ? 'z-50' : 'z-0'
            )}
          >
            <div className="p-4 border-b border-border-default/50 flex items-center justify-between bg-bg-secondary/50 pointer-events-none rounded-t-[2rem]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <h3 className="font-black text-xs uppercase tracking-widest text-text-primary">Terminée</h3>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">{completed.length}</span>
            </div>
            <div className="flex-1 p-3 space-y-3">
              <AnimatePresence mode="popLayout">
                {completed.map(item => <InterventionCard key={item.id} item={item} onMove={onMove} onDropCard={onDropCard} onDragStartCard={setDraggingCol} onDragEndCard={() => setDraggingCol(null)} />)}
              </AnimatePresence>
              {completed.length === 0 && <div className="text-center p-4 text-[10px] text-text-tertiary font-bold uppercase">Aucune mission</div>}
            </div>
          </div>

        </div>
      </div>

      {/* ── Modal Nouvelle Mission ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-bg-secondary border border-border-default rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-4 sm:p-6 border-b border-border-default flex justify-between items-center bg-bg-primary/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-rdc-blue/10 flex items-center justify-center text-rdc-blue">
                    <Activity size={16} />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-text-primary leading-tight">Nouvelle Mission</h2>
                    <p className="text-[10px] text-text-secondary uppercase tracking-widest font-bold">Création et Assignation</p>
                  </div>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-bg-secondary hover:bg-bg-primary hover:text-rdc-red transition-colors text-text-tertiary">
                  <X size={16} />
                </button>
              </div>

              <form onSubmit={handleCreateMission} className="p-4 sm:p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Nom du Patient</label>
                  <input required type="text" value={newMission.patientName} onChange={e => setNewMission({...newMission, patientName: e.target.value})} className="w-full bg-bg-primary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors" placeholder="Ex: Jean Dupont" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Type de Soin</label>
                    <input required type="text" list="soins-list" value={newMission.type} onChange={e => setNewMission({...newMission, type: e.target.value})} className="w-full bg-bg-primary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors" placeholder="Choisir ou écrire..." />
                    <datalist id="soins-list">
                      <option value="Consultation Générale" />
                      <option value="Pédiatrie" />
                      <option value="Gynécologie" />
                      <option value="Soins Infirmiers" />
                      <option value="Urgence Cardiaque" />
                      <option value="Pansement" />
                      <option value="Accident Domestique" />
                      <option value="Kinésithérapie" />
                      <option value="Cardiologie" />
                      <option value="Dermatologie" />
                      <option value="Ophtalmologie" />
                      <option value="ORL" />
                      <option value="Suivi Post-opératoire" />
                      <option value="Santé Mentale" />
                      <option value="Neurologie" />
                    </datalist>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Heure</label>
                    <input required type="time" value={newMission.time} onChange={e => setNewMission({...newMission, time: e.target.value})} className="w-full bg-bg-primary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Adresse Complète</label>
                  <input required type="text" value={newMission.address} onChange={e => setNewMission({...newMission, address: e.target.value})} className="w-full bg-bg-primary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors" placeholder="Ex: Gombe, Kinshasa" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Urgence</label>
                    <select value={newMission.urgency} onChange={e => setNewMission({...newMission, urgency: e.target.value as UrgencyLevel})} className="w-full bg-bg-primary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors">
                      <option value="LOW">Basse</option>
                      <option value="MEDIUM">Moyenne</option>
                      <option value="HIGH">Haute</option>
                      <option value="CRITICAL">Critique</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-text-secondary ml-1">Praticien Assigné</label>
                    <select required value={newMission.assignedTo} onChange={e => setNewMission({...newMission, assignedTo: e.target.value})} className="w-full bg-bg-primary/50 border border-border-default rounded-xl px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors">
                      <option value="" disabled>Sélectionner un praticien...</option>
                      <option value="Dr. Jean Dupont">Dr. Jean Dupont</option>
                      <option value="Dr. Sophie Tshitenge">Dr. Sophie Tshitenge</option>
                      <option value="Dr. Albert Kazadi">Dr. Albert Kazadi</option>
                      <option value="Dr. Marie Claire">Dr. Marie Claire</option>
                      <option value="Dr. Paul Mutombo">Dr. Paul Mutombo</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 mt-2 border-t border-border-default/50 flex gap-3">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl border border-border-default text-text-secondary text-xs font-black uppercase tracking-widest hover:bg-bg-primary transition-colors">Annuler</button>
                  <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-rdc-blue text-white text-xs font-black uppercase tracking-widest hover:bg-rdc-blue/90 shadow-lg shadow-rdc-blue/20 transition-all flex justify-center items-center gap-2">Créer <ArrowRight size={14} /></button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
