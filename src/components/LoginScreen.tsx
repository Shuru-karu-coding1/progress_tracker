import React, { useState, useRef, useEffect } from 'react';
import { Smartphone, User, ArrowRight, Sparkles, Shield, Bell, ChevronRight } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (name: string, phoneNumber: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'phone' | 'name'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  const phoneInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === 'phone') phoneInputRef.current?.focus();
    else nameInputRef.current?.focus();
  }, [step]);

  const validatePhone = (value: string) => {
    const cleaned = value.replace(/[\s\-()]/g, '');
    // Must start with + and have at least 10 digits
    if (!cleaned.startsWith('+')) return 'Please include country code (e.g. +91 for India)';
    if (cleaned.replace('+', '').length < 10) return 'Phone number must be at least 10 digits';
    if (cleaned.replace('+', '').length > 15) return 'Phone number is too long';
    return '';
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const error = validatePhone(phoneNumber);
    if (error) {
      setPhoneError(error);
      return;
    }
    setPhoneError('');
    setIsAnimating(true);
    setTimeout(() => {
      setStep('name');
      setIsAnimating(false);
    }, 300);
  };

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setNameError('Name must be at least 2 characters');
      return;
    }
    setNameError('');
    setIsAnimating(true);
    setTimeout(() => {
      onLogin(name.trim(), phoneNumber.trim());
    }, 400);
  };

  const features = [
    { icon: Shield, text: 'Data stays on your device', color: 'text-emerald-400' },
    { icon: Bell, text: 'SMS task start alerts to your phone', color: 'text-indigo-400' },
    { icon: Sparkles, text: 'Beautiful progress tracking', color: 'text-amber-400' }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] flex flex-col items-center justify-center px-4 relative overflow-hidden">
      
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-30%] left-[-20%] w-[80vw] h-[80vw] rounded-full bg-indigo-600/8 blur-3xl animate-pulse" />
        <div className="absolute bottom-[-30%] right-[-20%] w-[70vw] h-[70vw] rounded-full bg-purple-600/8 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-[40%] left-[60%] w-[40vw] h-[40vw] rounded-full bg-emerald-600/5 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-sm space-y-8">
        
        {/* Logo & Brand */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/30 ring-1 ring-white/10">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">
              ProgressPulse
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Track goals · Schedule tasks · Stay on pulse
            </p>
          </div>
        </div>

        {/* Login Card */}
        <div className={`bg-[#1c1c1e] rounded-3xl p-6 border border-[#2c2c2e] shadow-2xl shadow-black/40 transition-all duration-300 ${isAnimating ? 'opacity-80 scale-[0.98]' : 'opacity-100 scale-100'}`}>
          
          {/* Step Indicator */}
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className={`w-8 h-1 rounded-full transition-colors duration-300 ${step === 'phone' ? 'bg-indigo-500' : 'bg-indigo-500'}`} />
            <div className={`w-8 h-1 rounded-full transition-colors duration-300 ${step === 'name' ? 'bg-indigo-500' : 'bg-[#3a3a3c]'}`} />
          </div>

          {step === 'phone' ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-5">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center mx-auto mb-3">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-white">
                  Enter your mobile number
                </h2>
                <p className="text-xs text-slate-400">
                  We'll send task alerts via SMS to this number
                </p>
              </div>

              <div>
                <div className="relative">
                  <Smartphone className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" />
                  <input
                    ref={phoneInputRef}
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      if (phoneError) setPhoneError('');
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#2c2c2e] border border-[#3a3a3c] text-white text-sm font-semibold placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    autoComplete="tel"
                  />
                </div>

                {phoneError && (
                  <p className="text-[11px] text-rose-400 mt-1.5 font-medium">{phoneError}</p>
                )}

                <p className="text-[10px] text-slate-500 mt-1.5">
                  Include country code: +91 (India), +1 (US/Canada), +44 (UK)
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 shadow-lg shadow-indigo-600/25 transition-all duration-200 flex items-center justify-center space-x-2 group"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </form>
          ) : (
            <form onSubmit={handleNameSubmit} className="space-y-5">
              <div className="text-center space-y-1.5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center mx-auto mb-3">
                  <User className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-white">
                  What's your name?
                </h2>
                <p className="text-xs text-slate-400">
                  Personalize your tracking experience
                </p>
              </div>

              <div>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-4 top-3.5 text-slate-500" />
                  <input
                    ref={nameInputRef}
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    placeholder="Your name"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#2c2c2e] border border-[#3a3a3c] text-white text-sm font-semibold placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    autoComplete="name"
                    maxLength={50}
                  />
                </div>

                {nameError && (
                  <p className="text-[11px] text-rose-400 mt-1.5 font-medium">{nameError}</p>
                )}
              </div>

              <div className="flex items-center space-x-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsAnimating(true);
                    setTimeout(() => {
                      setStep('phone');
                      setIsAnimating(false);
                    }, 300);
                  }}
                  className="py-3 px-5 rounded-xl text-sm font-bold text-slate-300 bg-[#2c2c2e] hover:bg-[#3a3a3c] transition-colors"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 shadow-lg shadow-emerald-600/25 transition-all duration-200 flex items-center justify-center space-x-2 group"
                >
                  <span>Start Tracking</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Features List */}
        <div className="space-y-3">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-3 px-4 py-2.5 rounded-2xl bg-[#1c1c1e]/60 border border-[#2c2c2e]/60"
            >
              <feature.icon className={`w-4 h-4 ${feature.color} flex-shrink-0`} />
              <span className="text-xs font-medium text-slate-300">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-[10px] text-slate-600">
          Your data is stored locally on this device. No cloud accounts needed.
        </p>

      </div>
    </div>
  );
};
