import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Bar, AreaChart, Area,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ComposedChart
} from 'recharts';
import { ChevronDown, ChevronRight, MoreHorizontal, Sparkles, AlertCircle, CheckCircle2, Activity, Heart, Zap } from 'lucide-react';

// --- MOCK DATA ---
const dashboardStats = { activeInterventions: 124, resolutionRate: 94.2, criticalAlerts: 3, satisfactionRate: 98 };
const clinicsHealth = [
  { name: 'Clinique Gombé', progress: 85, health: 90 },
  { name: 'Centre Ngaliema', progress: 65, health: 70 },
  { name: 'Maternité Bandal', progress: 40, health: 50 },
  { name: 'Polyclinique Limete', progress: 95, health: 100 },
];
const weeklyActivity = [
  { day: 'Lun', ideal: 40, completed: 35 },
  { day: 'Mar', ideal: 40, completed: 42 },
  { day: 'Mer', ideal: 40, completed: 38 },
  { day: 'Jeu', ideal: 40, completed: 45 },
  { day: 'Ven', ideal: 40, completed: 50 },
  { day: 'Sam', ideal: 20, completed: 25 },
  { day: 'Dim', ideal: 10, completed: 12 },
];
const statusCounts = [
  { name: 'Terminées', value: 450, color: '#10B981' },
  { name: 'En cours', value: 120, color: '#007FFF' },
  { name: 'En attente', value: 85, color: '#F59E0B' },
  { name: 'Annulées', value: 35, color: '#EF4444' },
];
const specialitiesData = [
  { subject: 'Généraliste', Medecins: 45, Interventions: 320 },
  { subject: 'Chirurgie', Medecins: 12, Interventions: 85 },
  { subject: 'Pédiatrie', Medecins: 20, Interventions: 150 },
  { subject: 'Gynécologie', Medecins: 15, Interventions: 110 },
  { subject: 'Cardiologie', Medecins: 8, Interventions: 45 },
];
const budgetData = [
  { name: 'Chirurgie', Consommé: 45000, total: 60000 },
  { name: 'Urgences', Consommé: 80000, total: 85000 },
  { name: 'Pédiatrie', Consommé: 30000, total: 50000 },
  { name: 'Maternité', Consommé: 55000, total: 70000 },
];
const priorities = [
  { id: 1, title: 'Intervention Chirurgicale Urgente', patient: 'Jean M.', stage: 'Bloc', urgency: 'critical' },
  { id: 2, title: 'Validation Dossier Médical', patient: 'Marie K.', stage: 'Administration', urgency: 'high' },
  { id: 3, title: 'Transfert Patient', patient: 'Paul L.', stage: 'Transport', urgency: 'medium' },
  { id: 4, title: 'Analyse Laboratoire', patient: 'Sophie T.', stage: 'Labo', urgency: 'low' },
];
const activities = [
  { id: 1, user: 'Dr. Mabiala', action: 'a terminé', target: 'Intervention Cardiologique', time: '10:32' },
  { id: 2, user: 'Inf. Kasongo', action: 'a mis à jour', target: 'Dossier Patient #4421', time: '09:45' },
  { id: 3, user: 'Admin System', action: 'a généré', target: 'Rapport Mensuel', time: '08:00' },
];

const urgencyMeta: Record<string, { label: string; color: string; soft: string }> = {
  critical: { label: 'Critique', color: '#EF4444', soft: '#FEE2E2' },
  high: { label: 'Haute', color: '#F59E0B', soft: '#FEF3C7' },
  medium: { label: 'Moyenne', color: '#007FFF', soft: '#DBEAFE' },
  low: { label: 'Basse', color: '#10B981', soft: '#D1FAE5' },
};

// --- COMPONENTS ---
function KpiCard({ icon: Icon, label, value, detail, color }: any) {
  return (
    <motion.div whileHover={{ y: -3 }} className="relative bg-bg-secondary border border-dashed border-border-default/80 rounded-2xl p-4 shadow-sm overflow-hidden group cursor-pointer">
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

function UrgencyBadge({ urgency }: { urgency: string }) {
  const m = urgencyMeta[urgency];
  return (
    <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold" style={{ backgroundColor: m.soft, color: m.color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.color }} />
      {m.label}
    </span>
  );
}

// --- DASHBOARD TAB ---
export default function DashboardTab() {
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
        <KpiCard icon={Activity} label="Interventions Actives" value={dashboardStats.activeInterventions} detail="+12 depuis la semaine dernière" color="#007FFF" />
        <KpiCard icon={CheckCircle2} label="Taux de Résolution" value={`${dashboardStats.resolutionRate}%`} detail="+2.4% sur les 30 derniers jours" color="#10B981" />
        <KpiCard icon={AlertCircle} label="Urgences Médicales" value={dashboardStats.criticalAlerts} detail="Nécessite une action immédiate" color="#EF4444" />
        <KpiCard icon={Heart} label="Satisfaction Patient" value={`${dashboardStats.satisfactionRate}%`} detail="Au-dessus de l'objectif de 95%" color="#F59E0B" />
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm">
          <SectionHeading eyebrow="Réseau" title="Santé des Cliniques" action={<button className="text-text-tertiary hover:text-text-primary"><MoreHorizontal size={18} /></button>} />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={clinicsHealth} barGap={8} margin={{ left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="barProgress" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#007FFF" stopOpacity={0.9} /><stop offset="100%" stopColor="#007FFF" stopOpacity={0.3} /></linearGradient>
                  <linearGradient id="barHealth" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10B981" stopOpacity={0.9} /><stop offset="100%" stopColor="#10B981" stopOpacity={0.3} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <Tooltip cursor={{ fill: 'rgba(150,150,150,0.05)' }} contentStyle={{ borderRadius: 12, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
                <Bar dataKey="progress" name="Capacité" fill="url(#barProgress)" radius={[4, 4, 0, 0]} barSize={12} />
                <Bar dataKey="health" name="Santé" fill="url(#barHealth)" radius={[4, 4, 0, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4 text-[10px] font-bold text-text-secondary uppercase">
            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-rdc-blue" /> Capacité</span>
            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Santé</span>
          </div>
        </div>

        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm">
          <SectionHeading eyebrow="Vélocité" title="Activité Hebdomadaire" action={<button className="flex items-center gap-1 text-[10px] font-bold text-text-secondary bg-bg-tertiary px-2.5 py-1.5 rounded-lg border border-border-default">7 jours <ChevronDown size={14} /></button>} />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={weeklyActivity} margin={{ left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="velCompleted" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#007FFF" stopOpacity={0.4} /><stop offset="100%" stopColor="#007FFF" stopOpacity={0.02} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
                <Area type="monotone" dataKey="ideal" name="Idéal" stroke="var(--text-tertiary)" strokeDasharray="5 5" fill="none" strokeWidth={2} />
                <Area type="monotone" dataKey="completed" name="Réalisées" stroke="#007FFF" fill="url(#velCompleted)" strokeWidth={3} dot={{ r: 4, fill: '#007FFF', strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4 text-[10px] font-bold text-text-secondary uppercase">
            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-rdc-blue" /> Réalisées</span>
            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-text-tertiary" /> Idéal</span>
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Statut (Pie) */}
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm flex flex-col">
          <SectionHeading eyebrow="Répartition" title="Statut Interventions" />
          <div className="flex-1 relative min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart>
                <Pie data={statusCounts} cx="50%" cy="50%" innerRadius="65%" outerRadius="90%" paddingAngle={4} dataKey="value" stroke="none">
                  {statusCounts.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-black text-text-primary">690</span>
              <span className="text-[10px] text-text-secondary font-bold uppercase">Total</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4">
            {statusCounts.map(s => (
              <span key={s.name} className="flex items-center gap-1.5 text-[10px] font-bold text-text-secondary">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                {s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>

        {/* Spécialités (Radar) */}
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm flex flex-col">
          <SectionHeading eyebrow="Évaluation" title="Radar Spécialités" />
          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <RadarChart cx="50%" cy="50%" outerRadius="65%" data={specialitiesData}>
                <defs>
                  <radialGradient id="radarGrad"><stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.8} /><stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.1} /></radialGradient>
                </defs>
                <PolarGrid stroke="rgba(150,150,150,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fontWeight: 'bold', fill: 'var(--text-secondary)' }} />
                <Radar name="Médecins" dataKey="Medecins" stroke="#8B5CF6" strokeWidth={2} fill="url(#radarGrad)" fillOpacity={1} dot={{ r: 3, fill: '#8B5CF6' }} />
                <Tooltip contentStyle={{ borderRadius: 8, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget (Composed) */}
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm flex flex-col md:col-span-2 lg:col-span-1">
          <SectionHeading eyebrow="Finances" title="Suivi Budgétaire" />
          <div className="flex-1 min-h-[200px] mt-2">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <ComposedChart data={budgetData} margin={{ left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="budgetGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F59E0B" stopOpacity={0.8} /><stop offset="100%" stopColor="#F59E0B" stopOpacity={0.2} /></linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(150,150,150,0.1)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} tickFormatter={v => `${v/1000}k`} />
                <Tooltip cursor={{ fill: 'rgba(150,150,150,0.05)' }} contentStyle={{ borderRadius: 8, backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border-default)', fontSize: 11 }} />
                <Area type="monotone" dataKey="total" name="Budget" fill="var(--bg-tertiary)" stroke="var(--border-default)" strokeWidth={2} />
                <Bar dataKey="Consommé" name="Consommé" fill="url(#budgetGrad)" radius={[4, 4, 0, 0]} barSize={20} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4 text-[10px] font-bold text-text-secondary uppercase">
            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Consommé</span>
            <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-border-default" /> Budget Alloué</span>
          </div>
        </div>
      </div>

      {/* Row 3 - Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm">
          <SectionHeading eyebrow="Priorités du jour" title="Nécessite votre attention" action={<button className="text-[10px] font-bold text-rdc-blue flex items-center gap-1 hover:underline">Tout afficher <ChevronRight size={14} /></button>} />
          <div className="flex flex-col gap-2">
            {priorities.map((item) => (
              <motion.div whileHover={{ x: 4 }} key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-bg-primary border border-border-default cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: urgencyMeta[item.urgency].color }}>
                    <Zap size={14} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-text-primary group-hover:text-rdc-blue transition-colors">{item.title}</div>
                    <div className="text-[10px] text-text-secondary mt-0.5">Patient: {item.patient} • Phase: {item.stage}</div>
                  </div>
                </div>
                <UrgencyBadge urgency={item.urgency} />
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-bg-secondary border border-border-default rounded-2xl p-5 shadow-sm">
          <SectionHeading eyebrow="En direct" title="Activité Récente" action={<button className="text-[10px] font-bold text-rdc-blue flex items-center gap-1 hover:underline">Journal complet <ChevronRight size={14} /></button>} />
          <div className="flex flex-col gap-3 mt-4">
            {activities.map(a => (
              <div key={a.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-rdc-blue/10 text-rdc-blue flex items-center justify-center flex-shrink-0 text-[10px] font-black uppercase">
                  {a.user.substring(0, 2)}
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <div className="text-xs text-text-primary leading-tight">
                    <span className="font-bold">{a.user}</span> <span className="text-text-secondary">{a.action}</span> <span className="font-semibold">{a.target}</span>
                  </div>
                  <div className="text-[10px] text-text-tertiary mt-1">{a.time}</div>
                </div>
                <div className="w-6 h-6 rounded-md bg-bg-tertiary flex items-center justify-center text-text-tertiary flex-shrink-0">
                  <Activity size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
