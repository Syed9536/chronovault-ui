'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Clock, Lock, AlertTriangle, Skull, CheckCircle } from 'lucide-react';

// --- 3D BUTTON COMPONENT ---
const NeoButton = ({ children, onClick, color = "cyan", disabled, icon: Icon }) => (
  <motion.button
    whileHover={{ y: disabled ? 0 : -4 }}
    whileTap={{ y: disabled ? 0 : 0 }}
    onClick={onClick}
    disabled={disabled}
    className={`relative group w-full ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
  >
    <div className={`absolute inset-0 top-2 bg-${color}-900/80 rounded-xl transition-all shadow-[0_10px_20px_rgba(0,0,0,0.5)]`}></div>
    <div className={`relative bg-gradient-to-br from-${color}-500 to-${color}-700 text-white font-black text-lg py-4 px-6 rounded-xl border-t border-white/20 shadow-inner flex items-center justify-center gap-3 uppercase tracking-widest`}>
      {Icon && <Icon size={20} />} {children}
    </div>
  </motion.button>
);

export default function ChronoVault() {
  const [view, setView] = useState('create'); // create, dashboard, beneficiary
  const [vaultData, setVaultData] = useState(null);
  const [daysLeft, setDaysLeft] = useState(30);
  const [isClaiming, setIsClaiming] = useState(false);
  const [decryptedSecret, setDecryptedSecret] = useState('');

  // Mock Vault Creation
  const handleCreate = () => {
    // Yahan real Zama 'createVault' call aayega
    setVaultData({
      active: true,
      lastPing: new Date(),
      interval: 30, // days
      status: 'SECURE' 
    });
    setView('dashboard');
  };

  const handlePing = () => {
    // Real 'ping' contract call
    setDaysLeft(30);
    setIsClaiming(false);
    setVaultData(prev => ({ ...prev, status: 'SECURE' }));
    alert("PING SUCCESSFUL! Timer Reset.");
  };

  // Mock Beneficiary Flow
  const handleInitiateClaim = () => {
    // Real 'initiateClaim' call
    setIsClaiming(true);
    setVaultData(prev => ({ ...prev, status: 'WARNING' }));
    alert("Claim Initiated! Grace Period Started (48H).");
  };

  const handleFinalize = () => {
    // Real 'finalizeClaim' call + TFHE.reencrypt
    setDecryptedSecret("SEED PHRASE: apple mango banana...");
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-cyan-500/30">
      
      {/* Background Cyberpunk Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:40px_40px] opacity-40"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-xl">
        
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-6xl md:text-7xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 drop-shadow-[0_0_25px_rgba(6,182,212,0.4)]">
            CHRONO<span className="text-cyan-500">VAULT</span>
          </h1>
          <p className="text-cyan-500/60 mt-2 uppercase tracking-[0.5em] text-xs font-bold flex items-center justify-center gap-2">
            <Shield size={12}/> FHE Powered Dead Man's Switch
          </p>
        </div>

        {/* 3D Card Container */}
        <div className="bg-[#080808] border border-white/10 p-1 md:p-8 rounded-[2rem] shadow-2xl relative">
          
          {/* Navigation Tabs (For Demo) */}
          <div className="flex gap-2 mb-6 justify-center">
             {['create', 'dashboard', 'beneficiary'].map(tab => (
               <button key={tab} onClick={() => setView(tab)} className={`px-4 py-1 rounded-full text-xs font-bold uppercase transition-all ${view === tab ? 'bg-cyan-900 text-cyan-200 border border-cyan-500/50' : 'bg-[#111] text-gray-600'}`}>
                 {tab} Mode
               </button>
             ))}
          </div>

          <AnimatePresence mode="wait">
            {/* VIEW 1: CREATE VAULT */}
            {view === 'create' && (
              <motion.div key="create" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-20}} className="space-y-6">
                <div className="bg-black/40 p-5 rounded-2xl border border-white/5 space-y-4">
                  <div>
                    <label className="text-xs text-cyan-600 font-bold uppercase mb-2 flex items-center gap-2"><Lock size={12}/> Secret Data (Will be Encrypted)</label>
                    <input type="text" placeholder="Enter seed phrase, will, or password..." className="w-full bg-[#111] text-white p-3 rounded-lg border border-white/10 focus:border-cyan-500 outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="text-xs text-gray-500 font-bold uppercase mb-2">Inactivity Time</label>
                        <select className="w-full bg-[#111] p-3 rounded-lg border border-white/10 text-sm"><option>30 Days</option><option>90 Days</option></select>
                     </div>
                     <div>
                        <label className="text-xs text-gray-500 font-bold uppercase mb-2">Beneficiary</label>
                        <input placeholder="0x..." className="w-full bg-[#111] p-3 rounded-lg border border-white/10 text-sm"/>
                     </div>
                  </div>
                </div>
                <NeoButton onClick={handleCreate} icon={Shield}>Encrypt & Lock Vault</NeoButton>
              </motion.div>
            )}

            {/* VIEW 2: OWNER DASHBOARD */}
            {view === 'dashboard' && (
              <motion.div key="dash" initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="text-center space-y-8 py-4">
                 {vaultData?.status === 'WARNING' && (
                    <div className="bg-red-500/10 border border-red-500/50 p-3 rounded-xl flex items-center gap-3 text-red-400 text-sm font-bold animate-pulse">
                       <AlertTriangle size={18}/> UNAUTHORIZED CLAIM DETECTED!
                    </div>
                 )}
                 
                 <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                    <div className={`absolute inset-0 rounded-full border-4 ${vaultData?.status === 'WARNING' ? 'border-red-500 animate-ping opacity-20' : 'border-cyan-500 border-t-transparent animate-spin'}`}></div>
                    <div className="text-3xl font-bold">{daysLeft}D:23H</div>
                 </div>

                 <div className="space-y-1">
                    <h2 className="text-xl font-bold text-white">System Secure</h2>
                    <p className="text-gray-500 text-xs uppercase tracking-widest">Next Ping Required to prevent breach</p>
                 </div>
                 
                 <NeoButton color={vaultData?.status === 'WARNING' ? "red" : "cyan"} onClick={handlePing} icon={CheckCircle}>
                    {vaultData?.status === 'WARNING' ? "EMERGENCY OVERRIDE (PING)" : "I'M ALIVE (PING)"}
                 </NeoButton>
              </motion.div>
            )}

            {/* VIEW 3: BENEFICIARY */}
            {view === 'beneficiary' && (
               <motion.div key="ben" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} className="space-y-6">
                  <div className="bg-black/40 p-6 rounded-2xl border border-white/5 text-center">
                     <Skull className="mx-auto text-gray-600 mb-4" size={40}/>
                     <h3 className="text-xl font-bold">Dead Man's Protocol</h3>
                     <p className="text-sm text-gray-500 mt-2">
                        If owner is inactive for 30 days, you may initiate a claim.
                     </p>
                  </div>

                  {!isClaiming ? (
                     <NeoButton color="orange" onClick={handleInitiateClaim} icon={AlertTriangle}>Initiate Claim</NeoButton>
                  ) : (
                     <div className="space-y-4">
                        <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl text-yellow-200 text-sm text-center">
                           Grace Period Active (48H). Waiting for Owner veto...
                        </div>
                        {!decryptedSecret ? (
                            <NeoButton color="green" onClick={handleFinalize} icon={Lock}>Finalize & Decrypt</NeoButton>
                        ) : (
                            <div className="bg-green-500/20 border border-green-500 p-4 rounded-xl text-green-400 font-mono break-all">
                               {decryptedSecret}
                            </div>
                        )}
                     </div>
                  )}
               </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}