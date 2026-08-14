import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../../lib/utils';
import { Button } from '../../../components/ui/Layout';
import {
  Activity, Clock, CheckCircle2, ShieldAlert, MapPin, Search, Filter, Stethoscope, AlertTriangle, ArrowRight, Download, Zap, FileText, FileSpreadsheet, Plus, X
} from 'lucide-react';

// --- MOCK DATA ---

type MissionStatus = 'UPCOMING' | 'ONGOING' | 'COMPLETED';
type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

interface Mission {
  id: string;
  patientName: string;
  type: string;
  address: string;
  status: MissionStatus;
  urgency: UrgencyLevel;
  time: string;
}

const INITIAL_MOCK_MISSIONS: Mission[] = [
  { id: '1', patientName: 'Sophie T.', type: 'Consultation Générale', address: 'Clinique Gombé', status: 'UPCOMING', urgency: 'LOW', time: '14:00' },
  { id: '2', patientName: 'Marc D.', type: 'Suivi Post-op', address: 'Polyclinique Limete', status: 'UPCOMING', urgency: 'HIGH', time: '09:30' },
  { id: '3', patientName: 'Lucas V.', type: 'Urgence Traumatique', address: 'Urgences Centrales', status: 'ONGOING', urgency: 'CRITICAL', time: 'En cours' },
  { id: '4', patientName: 'Jeanne B.', type: 'Consultation Cardio', address: 'Centre Médical Kintambo', status: 'COMPLETED', urgency: 'LOW', time: 'Hier, 11:00' },
  { id: '5', patientName: 'Paul L.', type: 'Télémédecine', address: 'En ligne', status: 'UPCOMING', urgency: 'MEDIUM', time: 'Demain, 09:00' },
];

const URGENCY_CONFIG = {
  LOW: { color: 'text-emerald-500', bg: 'bg-emerald-500/10', label: 'Normale' },
  MEDIUM: { color: 'text-rdc-yellow', bg: 'bg-rdc-yellow/10', label: 'Modérée' },
  HIGH: { color: 'text-orange-500', bg: 'bg-orange-500/10', label: 'Haute' },
  CRITICAL: { color: 'text-rdc-red', bg: 'bg-rdc-red/10', label: 'Critique' },
};

// --- COMPONENT ---

const MissionCard = ({ item, onMove, onDropCard, onDragStartCard, onDragEndCard }: { item: Mission, onMove: (id: string) => void, onDropCard: (id: string, col: string) => void, onDragStartCard: (col: string) => void, onDragEndCard: () => void }) => {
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
      <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: urgency.color.replace('text-', 'bg-').split('-')[1] === 'emerald' ? '#10b981' : urgency.color.replace('text-', 'bg-').split('-')[1] === 'rdc' && urgency.color.includes('yellow') ? '#facc15' : urgency.color.replace('text-', 'bg-').split('-')[1] === 'orange' ? '#f97316' : '#ef4444' }} />
      
      <div className="flex justify-between items-start mb-3 pl-2 pointer-events-none">
        <div className={cn("px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1", urgency.bg, urgency.color)}>
          {item.urgency === 'CRITICAL' ? <AlertTriangle size={10} /> : <Activity size={10} />}
          {urgency.label}
        </div>
        <div className="flex items-center gap-1 text-[10px] font-bold text-text-secondary bg-bg-primary px-2 py-1 rounded-lg border border-border-default">
          <Clock size={10} /> {item.time}
        </div>
      </div>

      <div className="pl-2">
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

        <div className="pt-3 border-t border-border-default/50 flex items-center justify-end">
          {item.status !== 'COMPLETED' && (
            <button 
              onClick={(e) => { e.stopPropagation(); onMove(item.id); }}
              className="w-7 h-7 rounded-lg bg-bg-primary border border-border-default hover:border-rdc-blue hover:text-rdc-blue flex items-center justify-center text-text-tertiary transition-colors relative z-10"
              title="Passer à l'étape suivante"
            >
              <ArrowRight size={14} />
            </button>
          )}
          {item.status === 'COMPLETED' && (
            <button 
              onClick={(e) => { e.stopPropagation(); alert("Ouvrir le formulaire de rapport"); }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rdc-blue/10 text-rdc-blue text-[10px] font-bold hover:bg-rdc-blue hover:text-white transition-colors relative z-10"
            >
              <FileText size={12} />
              Rapport
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default function ProMissionsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [missions, setMissions] = useState<Mission[]>(INITIAL_MOCK_MISSIONS);
  
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [draggingCol, setDraggingCol] = useState<string | null>(null);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMissionForm, setNewMissionForm] = useState({
    patientName: '',
    type: '',
    address: '',
    urgency: 'LOW' as UrgencyLevel,
    time: ''
  });

  const handleSubmitMission = (e: React.FormEvent) => {
    e.preventDefault();
    const newMission: Mission = {
      id: Date.now().toString(),
      patientName: newMissionForm.patientName || 'Nouveau Patient',
      type: newMissionForm.type || 'Nouvelle Mission',
      address: newMissionForm.address || 'À définir',
      status: 'UPCOMING',
      urgency: newMissionForm.urgency,
      time: newMissionForm.time || 'À planifier'
    };
    setMissions(prev => [newMission, ...prev]);
    setIsAddModalOpen(false);
    setNewMissionForm({ patientName: '', type: '', address: '', urgency: 'LOW', time: '' });
  };

  const onDropCard = (id: string, col: string) => {
    setDraggingCol(col);
    setTimeout(() => setDraggingCol(null), 400);

    setMissions(prev => {
      const itemIndex = prev.findIndex(i => i.id === id);
      if (itemIndex === -1) return prev;
      const item = { ...prev[itemIndex], status: col as MissionStatus };
      const newMissions = [...prev];
      newMissions.splice(itemIndex, 1);
      newMissions.unshift(item);
      return newMissions;
    });
  };

  const filtered = missions.filter(i => 
    i.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    i.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const upcoming = filtered.filter(i => i.status === 'UPCOMING');
  const ongoing = filtered.filter(i => i.status === 'ONGOING');
  const completed = filtered.filter(i => i.status === 'COMPLETED');

  const onMove = (id: string) => {
    setMissions(prev => {
      const itemIndex = prev.findIndex(i => i.id === id);
      if (itemIndex === -1) return prev;
      
      let newStatus = prev[itemIndex].status;
      if (newStatus === 'UPCOMING') newStatus = 'ONGOING';
      else if (newStatus === 'ONGOING') newStatus = 'COMPLETED';

      setDraggingCol(newStatus);
      setTimeout(() => setDraggingCol(null), 400);

      const item = { ...prev[itemIndex], status: newStatus as MissionStatus };
      const newMissions = [...prev];
      newMissions.splice(itemIndex, 1);
      newMissions.unshift(item);
      return newMissions;
    });
  };

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden p-2 sm:p-4">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <Activity size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{missions.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Missions (Total)</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Clock size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">{upcoming.length}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">À Venir</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <Zap size={15} className="text-orange-500" />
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
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">À Rapporter / Terminées</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex flex-wrap gap-2 items-center justify-between px-2">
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
          </div>

          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-rdc-blue text-white rounded-xl text-xs font-bold hover:bg-rdc-blue/90 transition-colors shadow-md hover:shadow-lg"
          >
            <Plus size={16} />
            Ajouter
          </button>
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
        <div className="flex gap-4 min-w-max px-2 min-h-[75vh] items-stretch">
          
          {/* Column: UPCOMING */}
          <div 
            data-column="UPCOMING"
            className={cn(
              "flex-1 flex flex-col w-[280px] max-w-[350px] bg-bg-secondary/30 rounded-[2rem] border-2 border-dashed border-border-default transition-colors relative",
              draggingCol === 'UPCOMING' ? 'z-50' : 'z-0'
            )}
          >
            <div className="p-4 border-b border-border-default/50 flex items-center justify-between bg-bg-secondary/50 pointer-events-none rounded-t-[2rem]">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-rdc-yellow shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                <h3 className="font-black text-xs uppercase tracking-widest text-text-primary">À Venir</h3>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-rdc-yellow/10 text-rdc-yellow text-[10px] font-bold">{upcoming.length}</span>
            </div>
            <div className="flex-1 p-3 space-y-3">
              <AnimatePresence mode="popLayout">
                {upcoming.map(item => <MissionCard key={item.id} item={item} onMove={onMove} onDropCard={onDropCard} onDragStartCard={setDraggingCol} onDragEndCard={() => setDraggingCol(null)} />)}
              </AnimatePresence>
              {upcoming.length === 0 && <div className="text-center p-4 text-[10px] text-text-tertiary font-bold uppercase">Aucune mission</div>}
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
                {ongoing.map(item => <MissionCard key={item.id} item={item} onMove={onMove} onDropCard={onDropCard} onDragStartCard={setDraggingCol} onDragEndCard={() => setDraggingCol(null)} />)}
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
                <h3 className="font-black text-xs uppercase tracking-widest text-text-primary">Rapport à Rédiger</h3>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-500 text-[10px] font-bold">{completed.length}</span>
            </div>
            <div className="flex-1 p-3 space-y-3">
              <AnimatePresence mode="popLayout">
                {completed.map(item => <MissionCard key={item.id} item={item} onMove={onMove} onDropCard={onDropCard} onDragStartCard={setDraggingCol} onDragEndCard={() => setDraggingCol(null)} />)}
              </AnimatePresence>
              {completed.length === 0 && <div className="text-center p-4 text-[10px] text-text-tertiary font-bold uppercase">Aucune mission</div>}
            </div>
          </div>

        </div>
      </div>

      {/* Add Mission Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-bg-secondary border border-border-default rounded-2xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-border-default flex items-center justify-between bg-bg-secondary/80">
                <h2 className="text-lg font-black text-text-primary">Nouvelle Mission</h2>
                <button 
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-1.5 rounded-lg text-text-tertiary hover:bg-bg-primary hover:text-text-primary transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
              
              <form onSubmit={handleSubmitMission} className="p-4 flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-text-secondary mb-1">Nom du patient</label>
                  <input
                    required
                    type="text"
                    value={newMissionForm.patientName}
                    onChange={e => setNewMissionForm(prev => ({ ...prev, patientName: e.target.value }))}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors"
                    placeholder="Ex: Sophie T."
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary mb-1">Type de soin</label>
                    <input
                      required
                      type="text"
                      value={newMissionForm.type}
                      onChange={e => setNewMissionForm(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors"
                      placeholder="Ex: Consultation"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary mb-1">Heure</label>
                    <input
                      required
                      type="text"
                      value={newMissionForm.time}
                      onChange={e => setNewMissionForm(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors"
                      placeholder="Ex: 14:00"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary mb-1">Adresse</label>
                  <input
                    required
                    type="text"
                    value={newMissionForm.address}
                    onChange={e => setNewMissionForm(prev => ({ ...prev, address: e.target.value }))}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors"
                    placeholder="Ex: Clinique Gombé"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary mb-1">Urgence</label>
                  <select
                    value={newMissionForm.urgency}
                    onChange={e => setNewMissionForm(prev => ({ ...prev, urgency: e.target.value as UrgencyLevel }))}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-rdc-blue transition-colors"
                  >
                    <option value="LOW">Normale</option>
                    <option value="MEDIUM">Modérée</option>
                    <option value="HIGH">Haute</option>
                    <option value="CRITICAL">Critique</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-sm font-bold text-text-secondary hover:bg-bg-primary transition-colors"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-sm font-bold bg-rdc-blue text-white hover:bg-rdc-blue/90 transition-colors shadow-md"
                  >
                    Créer la mission
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
