import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../../lib/utils';
import { GlassCard } from '../../../components/ui/Layout';
import { Search, Filter, Bell, Info, AlertTriangle, CheckCircle, Mail, Clock, X, Circle } from 'lucide-react';

type NotificationType = 'INFO' | 'ALERT' | 'SUCCESS' | 'MESSAGE';

interface NotificationData {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  date: string;
  isRead: boolean;
}

const MOCK_NOTIFICATIONS: NotificationData[] = [
  { id: '1', type: 'ALERT', title: 'Nouvelle candidature urgente', message: 'Le Dr. Kazadi a soumis une candidature pour le poste de cardiologue.', date: 'Il y a 5 min', isRead: false },
  { id: '2', type: 'INFO', title: 'Mise à jour système', message: 'Le système sera en maintenance cette nuit de 02:00 à 04:00.', date: 'Il y a 2h', isRead: false },
  { id: '3', type: 'SUCCESS', title: 'Paiement validé', message: 'La facture #F-2026-001 a été réglée avec succès.', date: 'Hier à 14:30', isRead: true },
  { id: '4', type: 'MESSAGE', title: 'Nouveau message de la direction', message: 'Veuillez réviser les nouveaux protocoles d\'hygiène.', date: 'Hier à 10:15', isRead: true },
  { id: '5', type: 'ALERT', title: 'Stock critique', message: 'Le stock de masques FFP2 est inférieur à 10%.', date: 'Il y a 2 jours', isRead: true },
  { id: '6', type: 'INFO', title: 'Rapport mensuel disponible', message: 'Le rapport d\'activité du mois de Septembre est prêt.', date: 'Il y a 3 jours', isRead: true },
];

const TypeIcon = ({ type }: { type: NotificationType }) => {
  switch (type) {
    case 'ALERT': return <div className="p-2 rounded-full bg-rdc-red/10 text-rdc-red"><AlertTriangle size={16} /></div>;
    case 'SUCCESS': return <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-500"><CheckCircle size={16} /></div>;
    case 'MESSAGE': return <div className="p-2 rounded-full bg-rdc-yellow/10 text-rdc-yellow"><Mail size={16} /></div>;
    case 'INFO': default: return <div className="p-2 rounded-full bg-rdc-blue/10 text-rdc-blue"><Info size={16} /></div>;
  }
};

export default function NotificationsTab() {
  const [notifications, setNotifications] = useState<NotificationData[]>(MOCK_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [filterType, setFilterType] = useState<NotificationType | 'ALL'>('ALL');
  const [filterRead, setFilterRead] = useState<'ALL' | 'UNREAD' | 'READ'>('ALL');

  const filteredNotifications = notifications.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'ALL' || n.type === filterType;
    const matchesRead = filterRead === 'ALL' || (filterRead === 'UNREAD' && !n.isRead) || (filterRead === 'READ' && n.isRead);
    return matchesSearch && matchesType && matchesRead;
  });

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden">
      {/* ── KPI Stats / Header ── */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 flex-shrink-0">
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-text-primary/10 flex items-center justify-center flex-shrink-0">
            <Bell size={15} className="text-text-primary" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{unreadCount}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Non lus</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0 mb-2">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="bg-transparent border-none text-text-secondary text-[10px] font-black uppercase focus:outline-none px-2 cursor-pointer outline-none"
              >
                <option value="ALL">Tous</option>
                <option value="INFO">Info</option>
                <option value="ALERT">Alerte</option>
                <option value="SUCCESS">Succès</option>
                <option value="MESSAGE">Message</option>
              </select>

              <div className="w-px h-3.5 bg-border-default mx-1" />

              <select
                value={filterRead}
                onChange={(e) => setFilterRead(e.target.value as any)}
                className="bg-transparent border-none text-text-secondary text-[10px] font-black uppercase focus:outline-none px-2 cursor-pointer outline-none"
              >
                <option value="ALL">Statut</option>
                <option value="UNREAD">Non lus</option>
                <option value="READ">Lus</option>
              </select>

              <div className="w-px h-3.5 bg-border-default mx-1" />

              <button 
                onClick={() => setShowSearch(!showSearch)} 
                title="Rechercher" 
                aria-label="Rechercher" 
                className={cn('p-1 rounded-md transition-all', showSearch || searchQuery ? 'bg-bg-primary text-rdc-blue shadow-sm' : 'text-text-secondary hover:text-text-primary')}
              >
                <Search size={13} />
              </button>
            </div>

            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead}
                className="bg-rdc-blue text-white h-7 px-2.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-lg shadow-lg shadow-rdc-blue/20 hover:bg-rdc-blue/90 transition-colors"
              >
                <CheckCircle size={13} />
                <span className="hidden sm:inline">Tout marquer lu</span>
                <span className="sm:hidden">Lu</span>
              </button>
            )}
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
                  placeholder="Rechercher une notification..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-bg-secondary/50 border border-border-default rounded-xl pl-9 pr-4 py-1.5 text-xs text-text-primary focus:outline-none focus:border-rdc-blue transition-colors placeholder:text-text-tertiary shadow-inner"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <GlassCard className="!p-0 flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3 custom-scrollbar">
          <AnimatePresence>
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={cn(
                    "p-4 rounded-xl border flex items-start gap-4 group transition-all",
                    notif.isRead 
                      ? "bg-bg-primary border-border-default opacity-70 hover:opacity-100" 
                      : "bg-rdc-blue/5 border-rdc-blue/20 shadow-sm"
                  )}
                >
                  <TypeIcon type={notif.type} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h4 className={cn("text-sm font-bold truncate", notif.isRead ? "text-text-secondary" : "text-text-primary")}>
                        {notif.title}
                      </h4>
                      <span className="text-[10px] text-text-tertiary whitespace-nowrap flex items-center gap-1">
                        <Clock size={10} /> {notif.date}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notif.isRead && (
                      <button 
                        onClick={() => markAsRead(notif.id)}
                        title="Marquer comme lu"
                        className="p-1.5 text-rdc-blue hover:bg-rdc-blue/10 rounded-lg transition-colors"
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}
                    <button 
                      onClick={() => deleteNotification(notif.id)}
                      title="Supprimer"
                      className="p-1.5 text-text-tertiary hover:text-rdc-red hover:bg-rdc-red/10 rounded-lg transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  
                  {!notif.isRead && (
                    <div className="absolute top-4 right-4 md:hidden">
                      <Circle size={8} className="fill-rdc-blue text-rdc-blue" />
                    </div>
                  )}
                </motion.div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-text-tertiary py-12">
                <Bell size={48} className="mb-4 opacity-20" />
                <p className="text-sm font-medium">Aucune notification trouvée</p>
                <p className="text-xs opacity-70 mt-1">Modifiez vos filtres ou effectuez une autre recherche.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </GlassCard>
    </div>
  );
}
