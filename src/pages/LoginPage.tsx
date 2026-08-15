import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Mail, Lock, ArrowRight, Loader2, Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage({ theme, onToggleTheme }: any) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/admin');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-bg-secondary">
      {/* Decorative background gradients to make glassmorphism pop */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-brand-500/20 blur-[100px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-500/20 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] rounded-full bg-cyan-400/20 blur-[100px]" />
      </div>

      {onToggleTheme && (
        <button
          onClick={onToggleTheme}
          className="absolute top-6 right-6 z-20 p-3 rounded-full bg-white/20 dark:bg-black/20 backdrop-blur-md border border-white/20 hover:bg-white/30 transition-colors shadow-lg"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-text-primary" />}
        </button>
      )}

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-[360px] z-10 flex flex-col mx-4 relative"
      >
        {/* Pure Glassmorphism background layer */}
        <div className="absolute inset-0 bg-white/40 dark:bg-black/40 backdrop-blur-2xl rounded-[32px] border border-white/60 dark:border-white/10 shadow-2xl dark:shadow-black/50" />
        
        {/* Top Premium Banner */}
        <div className="px-6 py-6 relative z-10 rounded-t-[32px] overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, #007FFF, #005BBB)` }}></div>
          <div className="absolute inset-0 opacity-[0.18]" style={{
            backgroundImage: `linear-gradient(120deg, transparent 30%, #fff 31%, transparent 32%), linear-gradient(40deg, transparent 40%, #fff 41%, transparent 42%)`,
            backgroundSize: '48px 48px'
          }} />
          
          <motion.div 
            initial={{ scale: 0.8, y: -10 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.1, type: 'spring' }}
            className="relative z-10 w-12 h-12 rounded-[18px] bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center mb-3 shadow-inner"
          >
            <Activity size={24} />
          </motion.div>
          <h1 className="relative z-10 text-[22px] font-bold text-white tracking-tight leading-tight">
            Alliance
          </h1>
          <p className="relative z-10 text-white/90 text-[13px] font-medium mt-0.5">
            Bienvenue !
          </p>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full flex flex-col px-6 py-6 pb-8">
          <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-rdc-blue transition-colors z-10 pointer-events-none">
                <Mail size={16} />
              </div>
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Adresse e-mail"
                required
                className="w-full py-3.5 pl-11 pr-4 rounded-2xl border border-white/50 dark:border-white/10 bg-white/50 dark:bg-white/5 text-text-primary text-[14px] transition-all focus:bg-white/80 dark:focus:bg-white/10 focus:border-rdc-blue focus:outline-none focus:ring-4 focus:ring-rdc-blue/10 placeholder:text-text-secondary/70 backdrop-blur-sm"
              />
            </div>

            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-rdc-blue transition-colors z-10 pointer-events-none">
                <Lock size={16} />
              </div>
              <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de passe"
                required
                className="w-full py-3.5 pl-11 pr-4 rounded-2xl border border-white/50 dark:border-white/10 bg-white/50 dark:bg-white/5 text-text-primary text-[14px] transition-all focus:bg-white/80 dark:focus:bg-white/10 focus:border-rdc-blue focus:outline-none focus:ring-4 focus:ring-rdc-blue/10 placeholder:text-text-secondary/70 backdrop-blur-sm"
              />
            </div>

            <div className="flex justify-between items-center text-[13px] px-1 mt-1">
              <label className="flex items-center gap-2 cursor-pointer text-text-secondary font-medium">
                <input type="checkbox" className="accent-rdc-blue w-3.5 h-3.5 rounded border-border-default" /> 
                Mémoriser
              </label>
              <a href="#" className="text-rdc-blue font-semibold no-underline hover:underline">
                Oublié ?
              </a>
            </div>

            <button 
              type="submit" 
              disabled={isLoading || !email || !password}
              className="w-full py-3.5 rounded-2xl text-white font-semibold text-[14px] flex items-center justify-center gap-2 transition-all mt-4 disabled:opacity-70 disabled:cursor-not-allowed bg-rdc-blue hover:bg-rdc-blue-deep shadow-md shadow-rdc-blue/20 active:scale-[0.98]"
            >
              {isLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>Connexion <ArrowRight size={16} /></>
              )}
            </button>

            <div className="mt-5 text-center flex flex-col gap-3">
              <p className="text-text-secondary text-[13px] font-medium">
                Nouveau patient ?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="text-rdc-blue font-bold hover:text-rdc-blue-deep transition-colors bg-transparent border-none cursor-pointer"
                >
                  S'inscrire ici
                </button>
              </p>
              
              <div className="w-full h-px bg-border-default opacity-50" />
              
              <p className="text-text-secondary text-[13px] font-medium">
                Professionnel de santé ?{' '}
                <button
                  type="button"
                  onClick={() => navigate('/join')}
                  className="text-brand-500 font-bold hover:text-brand-600 transition-colors bg-transparent border-none cursor-pointer"
                >
                  Rejoignez l'Alliance
                </button>
              </p>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
