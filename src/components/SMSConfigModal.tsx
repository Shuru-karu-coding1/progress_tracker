import React, { useState } from 'react';
import { SMSConfig, saveSMSConfig, sendSMSAlert } from '../utils/smsService';
import { X, Smartphone, MessageSquare, Key, CheckCircle2, AlertCircle, Send } from 'lucide-react';

interface SMSConfigModalProps {
  currentConfig: SMSConfig;
  onClose: () => void;
  onSave: (config: SMSConfig) => void;
  onTriggerToast: (msg: string) => void;
}

export const SMSConfigModal: React.FC<SMSConfigModalProps> = ({
  currentConfig,
  onClose,
  onSave,
  onTriggerToast
}) => {
  const [phoneNumber, setPhoneNumber] = useState(currentConfig.phoneNumber || '');
  const [enabled, setEnabled] = useState(currentConfig.enabled || false);
  const [accountSid, setAccountSid] = useState(currentConfig.accountSid || '');
  const [authToken, setAuthToken] = useState(currentConfig.authToken || '');
  const [fromNumber, setFromNumber] = useState(currentConfig.fromNumber || '');

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSendingTest, setIsSendingTest] = useState(false);

  const handleTestSMS = async () => {
    if (!phoneNumber.trim()) {
      setStatusMsg({ type: 'error', text: 'Please enter a valid mobile phone number first.' });
      return;
    }

    setIsSendingTest(true);
    setStatusMsg(null);

    const config: SMSConfig = {
      phoneNumber: phoneNumber.trim(),
      enabled,
      accountSid: accountSid.trim(),
      authToken: authToken.trim(),
      fromNumber: fromNumber.trim()
    };

    const res = await sendSMSAlert(
      phoneNumber.trim(),
      '📱 ProgressPulse Alert: Test message sent! You will receive text notifications when task intervals start.',
      config
    );

    setIsSendingTest(false);

    if (res.success) {
      if (res.simulated) {
        setStatusMsg({
          type: 'success',
          text: `Test SMS dispatched! (${res.message})`
        });
      } else {
        setStatusMsg({
          type: 'success',
          text: `🎉 Real SMS text message sent to ${phoneNumber.trim()} via Twilio!`
        });
      }
      onTriggerToast(`Test SMS sent to ${phoneNumber.trim()}`);
    } else {
      setStatusMsg({
        type: 'error',
        text: res.error || 'Failed to send test SMS text message.'
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim() && enabled) {
      setStatusMsg({ type: 'error', text: 'Please enter your mobile phone number.' });
      return;
    }

    const updatedConfig: SMSConfig = {
      phoneNumber: phoneNumber.trim(),
      enabled,
      accountSid: accountSid.trim(),
      authToken: authToken.trim(),
      fromNumber: fromNumber.trim()
    };

    saveSMSConfig(updatedConfig);
    onSave(updatedConfig);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Mobile SMS Alerts
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Receive SMS text messages when tasks start
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Message */}
        {statusMsg && (
          <div
            className={`p-3 rounded-2xl border text-xs font-semibold flex items-center space-x-2 ${
              statusMsg.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'
            }`}
          >
            {statusMsg.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-500" />
            ) : (
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-500" />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Toggle Enable Mobile SMS */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center space-x-2.5">
              <MessageSquare className="w-4 h-4 text-indigo-500" />
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Enable SMS Text Alerts
              </span>
            </div>

            <button
              type="button"
              onClick={() => setEnabled(!enabled)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                enabled ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform absolute top-0.5 left-0.5 ${
                  enabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Mobile Phone Number Input */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Your Mobile Phone Number (with Country Code)
            </label>
            <div className="relative">
              <Smartphone className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="tel"
                required={enabled}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="+91 98765 43210 or +1 234 567 8900"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              Include country code (e.g. +91 for India, +1 for US/Canada).
            </p>
          </div>

          {/* Advanced Twilio Provider Config Toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1"
            >
              <Key className="w-3.5 h-3.5" />
              <span>{showAdvanced ? 'Hide Twilio API Credentials' : 'Configure Custom Twilio Account (Optional)'}</span>
            </button>

            {showAdvanced && (
              <div className="mt-2.5 p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    Twilio Account SID
                  </label>
                  <input
                    type="text"
                    value={accountSid}
                    onChange={(e) => setAccountSid(e.target.value)}
                    placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxx"
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    Twilio Auth Token
                  </label>
                  <input
                    type="password"
                    value={authToken}
                    onChange={(e) => setAuthToken(e.target.value)}
                    placeholder="Auth Token"
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    Twilio From Phone Number
                  </label>
                  <input
                    type="text"
                    value={fromNumber}
                    onChange={(e) => setFromNumber(e.target.value)}
                    placeholder="+1234567890"
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Test SMS Action */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleTestSMS}
              disabled={isSendingTest || !phoneNumber.trim()}
              className="w-full py-2.5 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-all flex items-center justify-center space-x-1.5 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSendingTest ? 'Sending Test SMS...' : 'Send Test SMS Text Message'}</span>
            </button>
          </div>

          {/* Form Actions */}
          <div className="pt-2 flex items-center space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 shadow-md shadow-indigo-600/20 transition-all"
            >
              Save Mobile Settings
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
