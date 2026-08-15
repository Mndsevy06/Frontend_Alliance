import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, Briefcase, Award, 
  FileText, Shield, ArrowRight, ArrowLeft, CheckCircle2,
  UploadCloud, Calendar, Activity, Moon, Sun, Globe, X, UserCheck
} from 'lucide-react';

const STEPS = [
  { id: 1, title: 'Identité', icon: User },
  { id: 2, title: 'Profil', icon: Briefcase },
  { id: 3, title: 'Documents', icon: FileText },
  { id: 4, title: 'Validation', icon: CheckCircle2 }
];

const InputField = ({ icon: Icon, label, type = "text", field, formData, updateForm, placeholder, options = null, isMulti = false }: any) => (
  <div className="space-y-1.5 relative z-10">
    <label className="text-xs font-semibold text-text-primary ml-1">{label}</label>
    <div className="relative group">
      {isMulti ? (
        <div className="flex flex-wrap gap-2 pt-1 pl-1">
          {options?.map((opt: string) => {
            const current = formData[field] ? formData[field].split(', ').filter(Boolean) : [];
            const isSelected = current.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  let next;
                  if (isSelected) {
                    next = current.filter((c: string) => c !== opt);
                  } else {
                    next = [...current, opt];
                  }
                  updateForm(field, next.join(', '));
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border flex items-center gap-1.5 ${
                  isSelected 
                    ? 'bg-brand-500/10 border-brand-500/50 text-brand-600 dark:text-brand-400 shadow-[0_2px_10px_rgba(59,130,246,0.15)]' 
                    : 'bg-white/30 dark:bg-black/20 border-white/50 dark:border-white/10 text-text-secondary hover:bg-white/50 dark:hover:bg-black/40'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <>
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-secondary group-focus-within:text-brand-600 transition-colors z-10">
            <Icon className="h-4 w-4" />
          </div>
          {options ? (
            <select
              value={(formData as any)[field]}
              onChange={(e) => updateForm(field, e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 rounded-xl border border-white/50 dark:border-white/10 bg-white/50 dark:bg-white/5 text-text-primary text-[14px] transition-all focus:bg-white/80 dark:focus:bg-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-4 focus:ring-brand-500/10 backdrop-blur-sm appearance-none"
              required
            >
              <option value="" disabled className="text-text-secondary/70">Sélectionner...</option>
              {options.map((opt: string) => (
                <option key={opt} value={opt} className="text-text-primary">{opt}</option>
              ))}
            </select>
          ) : (
            <input
              type={type}
              value={(formData as any)[field]}
              onChange={(e) => updateForm(field, e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 rounded-xl border border-white/50 dark:border-white/10 bg-white/50 dark:bg-white/5 text-text-primary text-[14px] transition-all focus:bg-white/80 dark:focus:bg-white/10 focus:border-brand-500/50 focus:outline-none focus:ring-4 focus:ring-brand-500/10 placeholder:text-text-secondary/70 backdrop-blur-sm"
              placeholder={placeholder}
              required
            />
          )}
        </>
      )}
    </div>
  </div>
);

const FileUpload = ({ label, description, field, formData, updateForm }: any) => {
  const fileUploaded = formData && formData[field];
  return (
    <label className="border border-dashed border-white/50 dark:border-white/20 rounded-xl p-4 flex flex-col items-center justify-center bg-white/30 dark:bg-black/20 hover:bg-white/50 dark:hover:bg-black/40 transition-colors cursor-pointer group backdrop-blur-sm relative z-10 block">
      <input 
        type="file" 
        className="hidden" 
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            updateForm(field, e.target.files[0].name);
          }
        }} 
      />
      <div className={`p-2.5 rounded-xl mb-2 group-hover:scale-110 transition-transform ${fileUploaded ? 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-brand-500/10 dark:bg-brand-500/20 text-brand-600 dark:text-brand-400'}`}>
        {fileUploaded ? <CheckCircle2 className="w-5 h-5" /> : <UploadCloud className="w-5 h-5" />}
      </div>
      <p className="text-[13px] font-semibold text-text-primary mb-0.5 text-center px-2 truncate w-full">{fileUploaded ? fileUploaded : label}</p>
      <p className="text-[11px] text-text-secondary text-center">{fileUploaded ? 'Fichier sélectionné' : description}</p>
    </label>
  );
};

export default function OnboardingPage({ theme, onToggleTheme, isAdminMode = false, onAdminSubmit, onAdminCancel }: any) {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nom: '', prenom: '', sexe: '', dateNaissance: '', nationalite: '',
    telephone: '', email: '', adresse: '',
    profession: '', specialite: '', numOrdre: '', experience: '', langues: '',
    photo: '', statut: 'PENDING',
    doc_identite: '', doc_diplomes: '', doc_attestation: '', doc_assurance: '',
    doc_casier: '', doc_cv: '', doc_certificats: '', doc_licence: ''
  });

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) setCurrentStep(prev => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      handleNext();
    } else if (currentStep === 3) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        if (isAdminMode && onAdminSubmit) {
          onAdminSubmit(formData);
        } else {
          handleNext(); 
        }
      }, 1500);
    } else {
      if (!isAdminMode) navigate('/login');
    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bg-secondary py-12 px-4 sm:px-6">
      {/* Decorative background gradients to make glassmorphism pop */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-brand-500/20 blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-500/20 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-cyan-400/20 blur-[100px]" />
      </div>

      {onToggleTheme && !isAdminMode && (
        <button
          onClick={onToggleTheme}
          className="absolute top-6 right-6 z-20 p-3 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/20 hover:bg-white/30 transition-colors shadow-lg"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-text-primary" />}
        </button>
      )}

      {isAdminMode && onAdminCancel && (
        <button
          onClick={onAdminCancel}
          className="absolute top-6 right-6 z-20 p-3 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/20 hover:bg-white/30 transition-colors shadow-lg"
        >
          <X className="w-5 h-5 text-text-primary dark:text-white" />
        </button>
      )}

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="w-full max-w-[600px] z-10 flex flex-col relative"
      >
        {/* Pure Glassmorphism background layer */}
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-2xl rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50" />
        
        {/* Header / Stepper */}
        <div className="px-6 py-5 sm:px-8 sm:py-6 relative z-10 rounded-t-[32px] overflow-hidden">
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, #007FFF, #005BBB)` }}></div>
          <div className="absolute inset-0 opacity-[0.18]" style={{
            backgroundImage: `linear-gradient(120deg, transparent 30%, #fff 31%, transparent 32%), linear-gradient(40deg, transparent 40%, #fff 41%, transparent 42%)`,
            backgroundSize: '48px 48px'
          }} />
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl border border-white/30 shadow-inner">
                {isAdminMode ? <UserCheck className="w-6 h-6 text-white" /> : <Activity className="w-6 h-6 text-white" />}
              </div>
              <div>
                <h1 className="text-lg font-bold text-white tracking-tight">
                  {isAdminMode ? 'Nouvelle Candidature' : (
                   currentStep === 1 ? 'Informations Personnelles' : 
                   currentStep === 2 ? 'Profil Professionnel' : 
                   currentStep === 3 ? 'Documents Requis' : 
                   'Inscription')}
                </h1>
                <p className="text-xs text-white/90 font-medium mt-0.5">
                  {isAdminMode ? 'Création de fiche' : 'Inscription - Polyclinique Alliance'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              {STEPS.map((step, idx) => (
                <React.Fragment key={step.id}>
                  <div className="flex flex-col items-center relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      currentStep === step.id 
                        ? 'bg-white border-white text-rdc-blue shadow-[0_0_15px_rgba(255,255,255,0.4)] scale-110'
                        : currentStep > step.id
                          ? 'bg-white/20 border-white/50 text-white backdrop-blur-sm'
                          : 'bg-black/20 border-white/20 text-white/40 backdrop-blur-sm'
                    }`}>
                      {currentStep > step.id ? <CheckCircle2 className="w-4 h-4" /> : <step.icon className="w-4 h-4" />}
                    </div>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div className={`w-6 sm:w-10 h-[2px] rounded-full ${
                      currentStep > step.id ? 'bg-white/50' : 'bg-white/10'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* Form Area */}
        <div className="p-6 sm:p-8 relative min-h-[360px] z-10 flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="h-full flex flex-col justify-between flex-1">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >


                  <div className="flex justify-center mb-6">
                    <label className="relative group cursor-pointer block">
                      <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            updateForm('photo', URL.createObjectURL(e.target.files[0]));
                          }
                        }} 
                      />
                      <div className="w-24 h-24 rounded-full border-2 border-dashed border-brand-500/50 bg-white/30 dark:bg-white/5 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-brand-500 group-hover:bg-brand-500/10 backdrop-blur-sm shadow-sm relative">
                        {(formData as any).photo ? (
                          <img src={(formData as any).photo} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <>
                            <User className="w-8 h-8 text-brand-600/50 dark:text-brand-400/50 mb-1 group-hover:scale-110 transition-transform" />
                            <span className="text-[10px] font-semibold text-brand-600/70 dark:text-brand-400/70">Photo</span>
                          </>
                        )}
                      </div>
                      <div className="absolute bottom-0 right-0 p-1.5 bg-brand-500 rounded-full text-white shadow-lg shadow-brand-500/30 group-hover:scale-110 transition-transform">
                        <UploadCloud className="w-3.5 h-3.5" />
                      </div>
                    </label>
                  </div>
                  
                  {isAdminMode && (
                    <div className="space-y-1.5 relative z-10">
                      <label className="text-xs font-semibold text-text-primary ml-1">Statut Initial</label>
                      <select 
                        value={formData.statut} 
                        onChange={(e) => updateForm('statut', e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/20 border border-border-default focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-sm text-text-primary outline-none transition-all shadow-sm backdrop-blur-sm"
                      >
                        <option value="PENDING">En attente</option>
                        <option value="APPROVED">Approuvée</option>
                        <option value="MISSING_DOCS">Incomplet</option>
                        <option value="REJECTED">Rejetée</option>
                        <option value="SUSPENDED">Suspendue</option>
                        <option value="DEACTIVATED">Désactivée</option>
                      </select>
                    </div>
                  )}

                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField formData={formData} updateForm={updateForm} icon={User} label="Nom" field="nom" placeholder="Votre nom" />
                    <InputField formData={formData} updateForm={updateForm} icon={User} label="Prénom" field="prenom" placeholder="Votre prénom" />
                    <InputField formData={formData} updateForm={updateForm} icon={User} label="Sexe" field="sexe" options={['Homme', 'Femme', 'Autre']} />
                    <InputField formData={formData} updateForm={updateForm} icon={Calendar} label="Date de naissance" field="dateNaissance" type="date" />
                    <InputField formData={formData} updateForm={updateForm} icon={Globe} label="Nationalité" field="nationalite" placeholder="Ex: Congolaise" />
                    <InputField formData={formData} updateForm={updateForm} icon={Phone} label="Téléphone" field="telephone" type="tel" placeholder="+243 XXX XXX XXX" />
                    <div className="sm:col-span-2">
                      <InputField formData={formData} updateForm={updateForm} icon={MapPin} label="Adresse" field="adresse" placeholder="Votre adresse complète" />
                    </div>
                    <div className="sm:col-span-2">
                      <InputField formData={formData} updateForm={updateForm} icon={Mail} label="Email" field="email" type="email" placeholder="dr.exemple@email.com" />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >

                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField formData={formData} updateForm={updateForm} icon={Briefcase} label="Profession" field="profession" options={['Médecin Généraliste', 'Médecin Spécialiste', 'Infirmier', 'Sage-femme', 'Kinésithérapeute', 'Psychologue', 'Nutritionniste', 'Technicien de laboratoire', 'Manipulateur en imagerie médicale', 'Ambulancier', 'Autre']} />
                    <InputField formData={formData} updateForm={updateForm} icon={Award} label="Spécialité" field="specialite" placeholder="Ex: Cardiologie" />
                    <InputField formData={formData} updateForm={updateForm} icon={Shield} label="N° Ordre" field="numOrdre" placeholder="Numéro d'inscription" />
                    <InputField formData={formData} updateForm={updateForm} icon={Calendar} label="Expérience (ans)" field="experience" type="number" placeholder="Ex: 1" />
                    <div className="sm:col-span-2">
                      <InputField formData={formData} updateForm={updateForm} icon={Globe} label="Langues parlées" field="langues" isMulti={true} options={['Français', 'Anglais', 'Lingala', 'Swahili', 'Tshiluba', 'Kikongo', 'Autre']} />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >

                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_identite" label="Identité" description="CNI ou Passeport" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_cv" label="Curriculum vitae" description="Votre CV à jour" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_diplomes" label="Diplômes" description="Copie du diplôme médical" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_licence" label="Licence" description="Autorisation d'exercice" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_attestation" label="Attestation" description="Preuve d'inscription à l'Ordre" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_assurance" label="Assurance" description="Responsabilité civile pro" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_certificats" label="Certificats" description="Formations complémentaires" />
                    <FileUpload formData={formData} updateForm={updateForm} field="doc_casier" label="Casier Judiciaire" description="Extrait (si exigé)" />
                  </div>
                  <p className="text-xs text-brand-700 dark:text-brand-300 bg-brand-500/10 p-3 rounded-xl border border-brand-500/20 mt-2 flex items-center gap-2">
                    <Shield className="w-4 h-4 shrink-0" />
                    Vos documents sont chiffrés et stockés de manière sécurisée.
                  </p>
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 text-center space-y-4"
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </motion.div>
                  </div>
                  <h2 className="text-2xl font-bold text-text-primary">Candidature Envoyée !</h2>
                  <p className="text-text-secondary max-w-sm text-sm">
                    Merci {formData.prenom || 'Docteur'}. Votre dossier est <span className="text-brand-600 dark:text-brand-400 font-semibold">en attente de validation</span>. Vous recevrez un email d'activation très bientôt.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Form Footer / Navigation */}
            <div className="mt-8 pt-5 border-t border-white/30 dark:border-white/10 flex justify-between items-center relative z-10">
              {currentStep < 4 ? (
                <>
                  <button
                    type="button"
                    onClick={currentStep === 1 ? () => navigate('/login') : handlePrev}
                    className="px-5 py-2.5 rounded-xl font-semibold text-text-primary text-[13px] bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30 border border-white/30 dark:border-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    {currentStep === 1 ? 'Annuler' : 'Retour'}
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 rounded-xl font-semibold text-[13px] text-white bg-brand-600 hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-lg shadow-brand-600/20 disabled:opacity-70 disabled:cursor-wait active:scale-[0.98]"
                  >
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        {currentStep === 3 ? 'Soumettre' : 'Suivant'}
                        {currentStep !== 3 && <ArrowRight className="w-4 h-4" />}
                      </>
                    )}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('/login')}
                  className="mx-auto px-6 py-2.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-colors flex items-center gap-2 shadow-lg shadow-brand-600/20"
                >
                  Retour à la connexion
                </button>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
