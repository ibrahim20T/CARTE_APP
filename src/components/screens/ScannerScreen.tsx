import React, { useState, useRef } from 'react';
import { ScreenType } from '../../types';
import { QrCode, Camera, Sparkles, ArrowRight, Eye, Check, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ScannerScreenProps {
  onNavigate: (screen: ScreenType) => void;
  onSelectProfile: (profileKey: 'alex' | 'john') => void;
}

export const ScannerScreen: React.FC<ScannerScreenProps> = ({
  onNavigate,
  onSelectProfile,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const startCamera = async () => {
    try {
      setIsScanning(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.warn('Camera access not granted or unavailable, using simulation:', err);
      // fallback to simulation mode
    }
  };

  const handleSimulateScan = (profileKey: 'alex' | 'john') => {
    onSelectProfile(profileKey);
    confetti({ particleCount: 50, spread: 60 });
    setScanResult(profileKey === 'alex' ? 'Alex Rivers - Tech Solutions' : 'John Doe - Design & Strategy');
    setTimeout(() => {
      onNavigate('public_profile');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 py-8 px-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-[#111111] rounded-[2.5rem] p-6 sm:p-8 shadow-2xl border border-slate-800 text-center space-y-6">
        <div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <QrCode className="w-6 h-6" />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-semibold text-indigo-400 mb-2">
            <Sparkles className="w-3 h-3" /> Scanner Optique Haute Vitesse
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Scanner une Carte QR</h2>
          <p className="text-xs text-slate-400 mt-1">
            Pointez votre appareil vers la carte de visite physique ou testez un scan immédiat.
          </p>
        </div>

        {/* Viewfinder simulation box */}
        <div className="relative w-64 h-64 mx-auto rounded-3xl bg-[#09090b] overflow-hidden flex items-center justify-center border-2 border-indigo-500 shadow-2xl shadow-indigo-600/20">
          {isScanning ? (
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-4 space-y-2">
              <QrCode className="w-16 h-16 text-indigo-400 mx-auto animate-pulse" />
              <p className="text-slate-300 text-[11px] font-medium">Viseur Optique Prêt</p>
            </div>
          )}

          {/* Animated Laser Scanning Line */}
          <div className="absolute inset-x-0 h-0.5 bg-indigo-400 shadow-[0_0_12px_#818cf8] animate-bounce top-1/2" />

          {/* 4 Corner brackets */}
          <div className="absolute top-2.5 left-2.5 w-5 h-5 border-t-2 border-l-2 border-indigo-400" />
          <div className="absolute top-2.5 right-2.5 w-5 h-5 border-t-2 border-r-2 border-indigo-400" />
          <div className="absolute bottom-2.5 left-2.5 w-5 h-5 border-b-2 border-l-2 border-indigo-400" />
          <div className="absolute bottom-2.5 right-2.5 w-5 h-5 border-b-2 border-r-2 border-indigo-400" />
        </div>

        {scanResult && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-xl text-xs font-semibold flex items-center justify-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Scan réussi : {scanResult} ! Redirection...</span>
          </div>
        )}

        {/* Fast scan test triggers */}
        <div className="space-y-2 pt-2">
          <p className="text-xs font-semibold text-slate-300">Simuler le scan d'une carte :</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleSimulateScan('alex')}
              className="p-2.5 bg-[#18181b] hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-xs rounded-xl border border-slate-800 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-1"
            >
              <span>Alex Rivers</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
            </button>
            <button
              onClick={() => handleSimulateScan('john')}
              className="p-2.5 bg-[#18181b] hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-xs rounded-xl border border-slate-800 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-1"
            >
              <span>John Doe</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
            </button>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-xs text-slate-400 hover:text-white font-medium"
          >
            ← Retour Dashboard
          </button>
          <button
            onClick={startCamera}
            className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold flex items-center gap-1.5"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>Activer Caméra</span>
          </button>
        </div>
      </div>
    </div>
  );
};
