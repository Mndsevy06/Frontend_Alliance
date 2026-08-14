import React, { useState } from 'react';
import { cn } from '../../../lib/utils';
import { GlassCard } from '../../../components/ui/Layout';
import {
  FileText, CheckCircle2, ShieldAlert, AlertTriangle, Search, Filter, Download, Upload, Clock, Eye, Info
} from 'lucide-react';

// --- MOCK DATA ---

type DocStatus = 'VALID' | 'EXPIRING' | 'EXPIRED' | 'MISSING';

interface Document {
  id: string;
  name: string; // e.g., 'ID', 'Diplôme', 'Ordre', 'Assurance'
  status: DocStatus;
  expiryDate?: string;
}

interface PractitionerCompliance {
  id: string;
  practitioner: string;
  speciality: string;
  documents: Document[];
}

const MOCK_COMPLIANCE: PractitionerCompliance[] = [
  {
    id: '1', practitioner: 'Dr. Jean Dupont', speciality: 'Chirurgie',
    documents: [
      { id: '1a', name: 'Pièce Identité', status: 'VALID', expiryDate: '2028-05-12' },
      { id: '1b', name: 'Diplôme', status: 'VALID' },
      { id: '1c', name: 'Ordre National', status: 'VALID', expiryDate: '2024-12-31' },
      { id: '1d', name: 'Assurance RC', status: 'EXPIRING', expiryDate: '2023-07-15' },
    ]
  },
  {
    id: '2', practitioner: 'Dr. Sophie Tshitenge', speciality: 'Gynécologie',
    documents: [
      { id: '2a', name: 'Pièce Identité', status: 'VALID', expiryDate: '2025-10-10' },
      { id: '2b', name: 'Diplôme', status: 'VALID' },
      { id: '2c', name: 'Ordre National', status: 'EXPIRED', expiryDate: '2022-12-31' },
      { id: '2d', name: 'Assurance RC', status: 'VALID', expiryDate: '2024-05-20' },
    ]
  },
  {
    id: '3', practitioner: 'Dr. Albert Kazadi', speciality: 'Généraliste',
    documents: [
      { id: '3a', name: 'Pièce Identité', status: 'VALID', expiryDate: '2029-01-01' },
      { id: '3b', name: 'Diplôme', status: 'MISSING' },
      { id: '3c', name: 'Ordre National', status: 'MISSING' },
      { id: '3d', name: 'Assurance RC', status: 'MISSING' },
    ]
  },
  {
    id: '4', practitioner: 'Dr. Marie Claire', speciality: 'Pédiatrie',
    documents: [
      { id: '4a', name: 'Pièce Identité', status: 'VALID', expiryDate: '2027-08-22' },
      { id: '4b', name: 'Diplôme', status: 'VALID' },
      { id: '4c', name: 'Ordre National', status: 'VALID', expiryDate: '2024-12-31' },
      { id: '4d', name: 'Assurance RC', status: 'VALID', expiryDate: '2025-01-10' },
    ]
  },
  {
    id: '5', practitioner: 'Dr. Paul Mutombo', speciality: 'Cardiologie',
    documents: [
      { id: '5a', name: 'Pièce Identité', status: 'EXPIRED', expiryDate: '2023-01-15' },
      { id: '5b', name: 'Diplôme', status: 'VALID' },
      { id: '5c', name: 'Ordre National', status: 'EXPIRING', expiryDate: '2023-08-01' },
      { id: '5d', name: 'Assurance RC', status: 'VALID', expiryDate: '2024-11-30' },
    ]
  },
];

const DOC_TYPES = ['Pièce Identité', 'Diplôme', 'Ordre National', 'Assurance RC'];

// --- COMPONENT ---

export default function ComplianceTab() {
  const [searchQuery, setSearchQuery] = useState('');

  // KPIs
  let totalDocs = 0;
  let validDocs = 0;
  let expiringDocs = 0;
  let missingOrExpired = 0;

  MOCK_COMPLIANCE.forEach(p => {
    p.documents.forEach(d => {
      totalDocs++;
      if (d.status === 'VALID') validDocs++;
      else if (d.status === 'EXPIRING') expiringDocs++;
      else missingOrExpired++;
    });
  });

  const filtered = MOCK_COMPLIANCE.filter(p => 
    p.practitioner.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.speciality.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getDocStatusUi = (status: DocStatus) => {
    switch (status) {
      case 'VALID': return { icon: <CheckCircle2 size={12} />, color: 'text-emerald-500', bg: 'bg-emerald-500/10' };
      case 'EXPIRING': return { icon: <Clock size={12} />, color: 'text-rdc-yellow', bg: 'bg-rdc-yellow/10' };
      case 'EXPIRED': return { icon: <AlertTriangle size={12} />, color: 'text-rdc-red', bg: 'bg-rdc-red/10' };
      case 'MISSING': return { icon: <ShieldAlert size={12} />, color: 'text-text-tertiary', bg: 'bg-bg-primary' };
    }
  };

  return (
    <div className="h-full flex flex-col gap-2 overflow-hidden">
      
      {/* ── KPI Stats ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-blue/10 flex items-center justify-center flex-shrink-0">
            <FileText size={15} className="text-rdc-blue" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-text-primary leading-none">{totalDocs}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Total Documents</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 size={15} className="text-emerald-500" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-emerald-500 leading-none">{validDocs}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Totalement Valides</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-yellow/10 flex items-center justify-center flex-shrink-0">
            <Clock size={15} className="text-rdc-yellow" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-yellow leading-none">{expiringDocs}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Bientôt Expirés</div>
          </div>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 bg-bg-secondary/60 rounded-xl p-2.5 sm:p-3 border-2 border-dashed border-border-default/80">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-rdc-red/10 flex items-center justify-center flex-shrink-0">
            <ShieldAlert size={15} className="text-rdc-red" />
          </div>
          <div className="min-w-0">
            <div className="text-lg sm:text-xl font-black text-rdc-red leading-none">{missingOrExpired}</div>
            <div className="text-[7px] sm:text-[8px] font-bold text-text-secondary uppercase tracking-widest mt-0.5">Expirés / Manquants</div>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <div className="flex flex-wrap gap-2 items-center justify-center">
          <div className="flex items-center gap-2">
            <div className="flex bg-bg-secondary p-1 rounded-lg border border-border-default items-center shadow-md">
              <div className="relative w-48 sm:w-64">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-tertiary" />
                <input 
                  type="text" 
                  placeholder="Rechercher par praticien..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none focus:ring-0 pl-8 pr-3 py-1.5 text-[11px] font-bold text-text-primary placeholder:text-text-tertiary"
                />
              </div>
              <div className="w-px h-3.5 bg-border-default mx-1" />
              <button className="p-1.5 rounded-md text-text-secondary hover:bg-bg-primary hover:text-rdc-blue transition-colors">
                <Filter size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Compliance Matrix Table ── */}
      <GlassCard className="flex-1 min-h-0 flex flex-col !p-0 overflow-hidden">
        <div className="p-4 border-b border-border-default/50 flex justify-between items-center bg-bg-secondary/30">
          <h3 className="text-xs font-black uppercase tracking-widest text-text-primary">Matrice de Conformité Documentaire</h3>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-[9px] font-bold text-text-secondary"><CheckCircle2 size={10} className="text-emerald-500" /> Valide</span>
            <span className="flex items-center gap-1 text-[9px] font-bold text-text-secondary"><Clock size={10} className="text-rdc-yellow" /> Exp. {"< 30j"}</span>
            <span className="flex items-center gap-1 text-[9px] font-bold text-text-secondary"><AlertTriangle size={10} className="text-rdc-red" /> Expiré</span>
            <span className="flex items-center gap-1 text-[9px] font-bold text-text-secondary"><ShieldAlert size={10} className="text-text-tertiary" /> Manquant</span>
          </div>
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-bg-secondary/50 border-b border-border-default/50 sticky top-0 z-10">
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50 w-48">Praticien</th>
                {DOC_TYPES.map(doc => (
                  <th key={doc} className="px-3 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary border-r border-border-default/50 text-center">{doc}</th>
                ))}
                <th className="px-4 py-3 text-[10px] font-black uppercase tracking-widest text-text-tertiary text-right">Actions globales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-default/50">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-bg-secondary/40 transition-colors group">
                  <td className="px-4 py-2 border-r border-border-default/50">
                    <div className="font-bold text-[11px] text-text-primary truncate">{p.practitioner}</div>
                    <div className="text-[9px] text-text-secondary truncate">{p.speciality}</div>
                  </td>
                  
                  {DOC_TYPES.map(docType => {
                    const doc = p.documents.find(d => d.name === docType);
                    if (!doc) return <td key={docType} className="border-r border-border-default/50" />;
                    
                    const ui = getDocStatusUi(doc.status);
                    
                    return (
                      <td key={docType} className="px-2 py-2 border-r border-border-default/50 text-center">
                        <div className={cn("inline-flex flex-col items-center justify-center p-1.5 rounded-lg w-full max-w-[120px] mx-auto border transition-colors", ui.bg, ui.color, `border-${ui.color.replace('text-', '')}/20`)}>
                          <div className="flex items-center gap-1 font-black text-[9px] uppercase tracking-wider">
                            {ui.icon} {doc.status === 'MISSING' ? 'MANQUANT' : (doc.status === 'VALID' ? 'VALIDE' : (doc.status === 'EXPIRING' ? 'À RENOUV.' : 'EXPIRÉ'))}
                          </div>
                          {doc.expiryDate && (
                            <div className="text-[8px] font-medium opacity-80 mt-0.5">Exp: {doc.expiryDate}</div>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  
                  <td className="px-4 py-2 text-right">
                    <button className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-default hover:border-rdc-blue hover:text-rdc-blue transition-colors text-text-tertiary text-[9px] font-black uppercase">
                      Notifier
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-text-tertiary text-[11px]">Aucun praticien trouvé.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

    </div>
  );
}
