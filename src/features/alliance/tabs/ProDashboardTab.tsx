import React from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { Activity, Clock, Star, Target, ChevronRight, CheckCircle2, ChevronDown, Play, Zap, FileText } from 'lucide-react';

// --- MOCK DATA ---
const proStats = { missionsMonth: 42, hoursMonth: 168, rating: 4.8, nextMissions: 2 };

const weeklyActivity = [
  { name: 'Semaine 1', realisé: 38, objectif: 35 },
  { name: 'Semaine 2', realisé: 45, objectif: 35 },
  { name: 'Semaine 3', realisé: 40, objectif: 35 },
  { name: 'Semaine 4', realisé: 45, objectif: 35 },
];

const careTypes = [
  { name: 'Consultations', value: 120, color: '#007FFF' },
  { name: 'Chirurgies', value: 45, color: '#10B981' },
  { name: 'Urgences', value: 30, color: '#EF4444' },
  { name: 'Télémédecine', value: 15, color: '#8B5CF6' },
];

const upcomingMissions = [
  { id: 1, type: 'Intervention Chirurgicale', patient: 'Jean M.', time: 'Aujourd\'hui, 14:00', location: 'Clinique Gombé', status: 'imminent' },
  { id: 2, type: 'Consultation Suivi', patient: 'Marie K.', time: 'Aujourd\'hui, 16:30', location: 'Polyclinique Limete', status: 'upcoming' },
  { id: 3, type: 'Télémédecine', patient: 'Paul L.', time: 'Demain, 09:00', location: 'En ligne', status: 'upcoming' },
];

const notifications = [
  { id: 1, title: 'Rapport en attente', desc: 'Vous avez 2 rapports de mission non remplis.', type: 'warning' },
  { id: 2, title: 'Nouveau badge !', desc: 'Félicitations pour vos 50 consultations réussies.', type: 'success' },
];

// --- COMPONENTS ---
function KpiCard({ icon: Icon, label, value, detail, color }: any) {
  return (
    <motion.div whileHover={{ y: -3 }} className="relative bg-bg-secondary border-2 border-dashed border-border-default/80 rounded-2xl p-4 shadow-sm overflow-hidden group cursor-pointer">
      <div className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: color }} />
      <div className="flex justify-between items-center mb-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}1A`, color }}>
          <Icon size={18} />
        </div>
      </div>
      <div className="text-xs text-text-secondary font-medium mb-1">{label}</div>
      <div className="text-3xl font-black text-text-primary tracking-tight font-display">{value}</div>
      <div className="text-[10px] text-text-tertiary mt-2">{detail}</div>
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, action }: any) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        {eyebrow && <div className="text-[10px] font-bold uppercase tracking-[0.1em] text-text-tertiary mb-1">{eyebrow}</div>}
        <h2 className="text-lg font-black uppercase tracking-tight text-text-primary">{title}</h2>
      </div>
      {action}
    </div>
  );
}

// --- PRO DASHBOARD TAB ---
export default function ProDashboardTab() {
  return (
    <div className="flex flex-col gap-6 pb-12 overflow-x-hidden overflow-y-auto h-full hide-scrollbar">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      


      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard icon={Target} label="Missions Complétées" value={proStats.missionsMonth} detail="Ce mois-ci" color="#007FFF" />
        <KpiCard icon={Clock} label="Heures Travaillées" value={proStats.hoursMonth} detail="Soit +12h / mois précédent" color="#10B981" />
        <KpiCard icon={Star} label="Évaluation Moyenne" value={`${proStats.rating}/5`} detail="Basé sur 124 avis" color="#F59E0B" />
        <KpiCard icon={Activity} label="Missions à Venir" value={proStats.nextMissions} detail="Aujourd'hui" color="#8B5CF6" />
      </div>

      {/* Row 1: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm lg:col-span-2">
          <SectionHeading eyebrow="Activité" title="Heures Travaillées" action={<button className="flex items-center gap-1 text-[10px] font-bold text-text-secondary bg-bg-tertiary px-2.5 py-1.5 rounded-lg border border-border-default">Ce mois <ChevronDown size={14} /></button>} />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={weeklyActivity} margin={{ left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007FFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#007FFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
                <Area type="monotone" dataKey="objectif" name="Objectif" stroke="var(--text-tertiary)" strokeDasharray="5 5" fill="none" strokeWidth={2} />
                <Area type="monotone" dataKey="realisé" name="Réalisé" stroke="#007FFF" fill="url(#colorHours)" strokeWidth={3} dot={{ r: 4, fill: '#007FFF', strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm flex flex-col">
          <SectionHeading eyebrow="Répartition" title="Type de Soins" />
          <div className="flex-1 relative min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie data={careTypes} cx="50%" cy="50%" innerRadius="60%" outerRadius="85%" paddingAngle={4} dataKey="value" stroke="none">
                  {careTypes.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-text-primary">210</span>
              <span className="text-[10px] text-text-secondary font-bold uppercase">Total</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            {careTypes.map(s => (
              <span key={s.name} className="flex items-center gap-1.5 text-[9px] font-bold text-text-secondary">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        
        {/* Missions à venir */}
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm">
          <SectionHeading eyebrow="Planning" title="Prochaines Missions" action={<button className="text-[10px] font-bold text-rdc-blue flex items-center gap-1 hover:underline">Voir le calendrier <ChevronRight size={14} /></button>} />
          <div className="flex flex-col gap-3">
            {upcomingMissions.map((mission) => (
              <motion.div whileHover={{ x: 4 }} key={mission.id} className="flex items-center justify-between p-4 rounded-xl bg-bg-primary border border-border-default cursor-pointer group hover:border-rdc-blue/30 transition-all shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-rdc-blue/10 flex items-center justify-center text-rdc-blue">
                    {mission.status === 'imminent' ? <Zap size={18} className="text-rdc-yellow fill-rdc-yellow animate-pulse" /> : <Clock size={18} />}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-text-primary">{mission.type}</div>
                    <div className="text-[11px] text-text-secondary mt-1">
                      <span className="font-semibold text-text-primary">{mission.time}</span> • {mission.patient} • {mission.location}
                    </div>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-bg-tertiary flex items-center justify-center text-text-tertiary group-hover:bg-rdc-blue group-hover:text-white transition-colors">
                  <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Alertes & Notifications */}
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm">
          <SectionHeading eyebrow="Alertes" title="À Faire & Notifications" />
          <div className="flex flex-col gap-3">
            {notifications.map((notif) => (
              <div key={notif.id} className="flex items-start gap-3 p-4 rounded-xl border border-border-default bg-bg-primary">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${notif.type === 'warning' ? 'bg-rdc-yellow/20 text-rdc-yellow' : 'bg-emerald-500/20 text-emerald-500'}`}>
                  {notif.type === 'warning' ? <FileText size={14} /> : <Star size={14} />}
                </div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-text-primary">{notif.title}</div>
                  <div className="text-[11px] text-text-secondary mt-1">{notif.desc}</div>
                </div>
                {notif.type === 'warning' && (
                  <button className="text-[10px] font-bold text-rdc-blue hover:underline whitespace-nowrap">Traiter</button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
