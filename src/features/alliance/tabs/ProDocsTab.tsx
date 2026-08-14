import React, { useState } from 'react';
import { cn } from '../../../lib/utils';
import { GlassCard } from '../../../components/ui/Layout';
import {
  FileText, CheckCircle2, ShieldAlert, AlertTriangle, Search, Download, Upload, Clock, Info, Eye
} from 'lucide-react';

// --- MOCK DATA ---

type DocStatus = 'VALID' | 'EXPIRING' | 'EXPIRED' | 'MISSING';

interface Document {
  id: string;
  name: string;
  type: string;
  status: DocStatus;
  expiryDate?: string;
  uploadDate?: string;
  description: string;
}

const MY_DOCUMENTS: Document[] = [
  { id: '1', name: 'Carte d\'Identité Nationale', type: 'Identité', status: 'VALID', expiryDate: '2028-05-12', uploadDate: '2023-01-15', description: 'Copie recto-verso de la pièce d\'identité' },
  { id: '2', name: 'Diplôme de Docteur en Médecine', type: 'Qualification', status: 'VALID', uploadDate: '2023-01-15', description: 'Diplôme délivré par l\'Université de Kinshasa' },
  { id: '3', name: 'Attestation Ordre National', type: 'Légal', status: 'EXPIRING', expiryDate: '2024-03-31', uploadDate: '2023-02-10', description: 'Inscription au tableau de l\'Ordre des Médecins' },
  { id: '4', name: 'Assurance RC Pro', type: 'Assurance', status: 'EXPIRED', expiryDate: '2023-12-31', uploadDate: '2023-01-20', description: 'Attestation d\'assurance responsabilité civile professionnelle' },
  { id: '5', name: 'Extrait de Casier Judiciaire', type: 'Légal', status: 'MISSING', description: 'Document datant de moins de 3 mois' },
];

export default function ProDocsTab() {
  const [searchQuery, setSearchQuery] = useState('');

  // KPIs
  let totalDocs = MY_DOCUMENTS.length;
  let validDocs = 0;
  let actionRequired = 0;

  MY_DOCUMENTS.forEach(d => {
    if (d.status === 'VALID') validDocs++;
    else actionRequired++;
  });

  const filteredDocs = MY_DOCUMENTS.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDocStatusUi = (status: DocStatus) => {
    switch (status) {
      case 'VALID': return { icon: <CheckCircle2 size={14} />, label: 'Valide', color: 'text-emerald-500', bg: 'bg-emerald-500/10' };
      case 'EXPIRING': return { icon: <Clock size={14} />, label: 'Expire Bientôt', color: 'text-rdc-yellow', bg: 'bg-rdc-yellow/10' };
      case 'EXPIRED': return { icon: <AlertTriangle size={14} />, label: 'Expiré', color: 'text-rdc-red', bg: 'bg-rdc-red/10' };
      case 'MISSING': return { icon: <ShieldAlert size={14} />, label: 'Manquant', color: 'text-text-tertiary', bg: 'bg-bg-primary' };
    }
  };

  return (
    <div className="h-full flex flex-col gap-2 sm:gap-4 overflow-hidden p-2 sm:p-4">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <FileText size={18} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-text-primary leading-none">{totalDocs}</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Documents Requis</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={18} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-emerald-500 leading-none">{validDocs}</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Documents Valides</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-bg-secondary/60 rounded-xl p-3 sm:p-4 border-2 border-dashed border-border-default/80">
          <div className="w-10 h-10 rounded-lg bg-rdc-red/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={18} className="text-rdc-red" />
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-black text-rdc-red leading-none">{actionRequired}</div>
            <div className="text-[9px] font-bold text-text-secondary uppercase tracking-widest mt-1">Action Requise</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col sm:flex-row gap-2 justify-between items-center flex-shrink-0">
        <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
            <input 
              type="text" 
              placeholder="Rechercher un document..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 pl-8 pr-3 py-1.5 text-[11px] font-bold text-text-primary placeholder:text-text-tertiary"
            />
          </div>
        </div>
        
        <button className="flex w-full sm:w-auto items-center justify-center gap-2 px-4 py-2 bg-rdc-blue text-white rounded-lg text-[11px] font-bold shadow-lg shadow-rdc-blue/20 hover:shadow-rdc-blue/40 transition-all">
          <Upload size={14} />
          Téléverser un document
        </button>
      </div>

      {/* ── Documents List ── */}
      <GlassCard className="flex-1 min-h-0 flex flex-col !p-0 overflow-hidden">
        <div className="p-4 border-b border-border-default/50 flex justify-between items-center bg-bg-secondary/30 flex-shrink-0">
          <h3 className="text-xs font-black uppercase tracking-widest text-text-primary">Mon Dossier Administratif</h3>
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-bg-secondary/50 border-b border-border-default/50 sticky top-0 z-10">
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50">Document</th>
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50 w-32">Catégorie</th>
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50 w-40">Statut</th>
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50 w-32">Date d'Expiration</th>
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50 w-32">Date d'Upload</th>
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary text-right w-32">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default/50">
              {filteredDocs.map((doc) => {
                const statusUi = getDocStatusUi(doc.status);
                
                return (
                  <tr key={doc.id} className="hover:bg-bg-secondary/30 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-3">
                        <div className={cn("mt-0.5 p-1.5 rounded-lg border", doc.status === 'MISSING' ? 'bg-bg-secondary border-dashed border-border-default text-text-tertiary' : 'bg-bg-primary border-border-default text-rdc-blue')}>
                          <FileText size={16} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-text-primary">{doc.name}</div>
                          <div className="text-[10px] font-medium text-text-secondary mt-0.5">{doc.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-l border-border-default/50">
                      <span className="inline-flex px-2 py-1 rounded-md bg-bg-secondary text-[10px] font-bold text-text-secondary border border-border-default">
                        {doc.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 border-l border-border-default/50">
                      <div className={cn("inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider border", statusUi.bg, statusUi.color, "border-current/20")}>
                        {statusUi.icon}
                        {statusUi.label}
                      </div>
                    </td>
                    <td className="px-4 py-3 border-l border-border-default/50">
                      {doc.expiryDate ? (
                        <div className={cn("text-[11px] font-bold", doc.status === 'EXPIRED' ? 'text-rdc-red' : doc.status === 'EXPIRING' ? 'text-rdc-yellow' : 'text-text-primary')}>
                          {doc.expiryDate}
                        </div>
                      ) : (
                        <div className="text-[10px] font-medium text-text-tertiary italic">Non applicable</div>
                      )}
                    </td>
                    <td className="px-4 py-3 border-l border-border-default/50">
                      {doc.uploadDate ? (
                        <div className="text-[11px] font-bold text-text-secondary">{doc.uploadDate}</div>
                      ) : (
                        <div className="text-[10px] font-medium text-text-tertiary italic">-</div>
                      )}
                    </td>
                    <td className="px-4 py-3 border-l border-border-default/50 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {doc.status !== 'MISSING' && (
                          <>
                            <button className="p-1.5 rounded-md text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue transition-colors" title="Voir le document">
                              <Eye size={14} />
                            </button>
                            <button className="p-1.5 rounded-md text-text-secondary hover:bg-rdc-blue/10 hover:text-rdc-blue transition-colors" title="Télécharger">
                              <Download size={14} />
                            </button>
                          </>
                        )}
                        <button className={cn("p-1.5 rounded-md transition-colors flex items-center gap-1 px-2 text-[10px] font-bold", doc.status === 'MISSING' || doc.status === 'EXPIRED' || doc.status === 'EXPIRING' ? 'bg-rdc-blue/10 text-rdc-blue hover:bg-rdc-blue hover:text-white' : 'text-text-secondary hover:bg-bg-secondary border border-transparent hover:border-border-default')} title="Mettre à jour">
                          <Upload size={13} />
                          {doc.status === 'MISSING' ? 'Ajouter' : 'Mettre à jour'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

    </div>
  );
}
