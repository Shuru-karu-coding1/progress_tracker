import { useState, useEffect, useRef } from 'react';
import { TimeBlock } from '../types';
import { formatTimeDisplay, formatDurationText } from '../utils/sampleSchedule';
import { getSMSConfig, sendSMSAlert } from '../utils/smsService';

export function useTaskNotifications(
  blocks: TimeBlock[],
  onTriggerToast: (msg: string) => void
) {
  const [permission, setPermission] = useState<NotificationPermission>(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  const swRegistrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const firedMapRef = useRef<Set<string>>(new Set());

  // Register Service Worker on mount
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          swRegistrationRef.current = reg;
        })
        .catch((err) => {
          console.warn('Service Worker registration failed:', err);
        });
    }
  }, []);

  // Request Notification permission
  const requestPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop/mobile notifications.');
      return;
    }
    try {
      const res = await Notification.requestPermission();
      setPermission(res);
      if (res === 'granted') {
        onTriggerToast('🔔 Mobile & Web notifications enabled!');
        showNotification('Notifications Activated', 'You will receive alerts when task intervals start!');
      } else if (res === 'denied') {
        alert('Notification permission was blocked. Please enable notifications in your browser/device settings.');
      }
    } catch (e) {
      console.error('Error requesting notification permission:', e);
    }
  };

  // Web Audio Chime Generator
  const playChimeSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      // First note (C5)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, ctx.currentTime);
      gain1.gain.setValueAtTime(0.3, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(ctx.currentTime);
      osc1.stop(ctx.currentTime + 0.5);

      // Second note (G5 chime after 150ms)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(783.99, ctx.currentTime + 0.15);
      gain2.gain.setValueAtTime(0.4, ctx.currentTime + 0.15);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(ctx.currentTime + 0.15);
      osc2.stop(ctx.currentTime + 0.8);
    } catch (e) {
      console.warn('Audio chime playback omitted:', e);
    }
  };

  // Helper to show notification
  const showNotification = (title: string, body: string) => {
    // 1. Desktop / Native Web Notification
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(title, {
          body,
          icon: '/favicon.ico',
          vibrate: [200, 100, 200]
        });
      } catch (e) {
        console.warn('Direct notification failed, trying SW', e);
      }
    }

    // 2. Mobile Service Worker Lockscreen Notification
    if (swRegistrationRef.current && swRegistrationRef.current.active) {
      swRegistrationRef.current.active.postMessage({
        type: 'SHOW_NOTIFICATION',
        title,
        body
      });
    }
  };

  // Task Scheduler Loop - checks every 10 seconds
  useEffect(() => {
    const checkSchedule = () => {
      const now = new Date();
      const hoursStr = now.getHours().toString().padStart(2, '0');
      const minsStr = now.getMinutes().toString().padStart(2, '0');
      const currentHHMM = `${hoursStr}:${minsStr}`;
      const todayDateStr = now.toISOString().split('T')[0];

      const smsConfig = getSMSConfig();

      blocks.forEach((block) => {
        const fireKey = `${todayDateStr}_${block.id}_${block.startTime}`;

        // Match current time with task startTime
        if (block.startTime === currentHHMM && !firedMapRef.current.has(fireKey)) {
          firedMapRef.current.add(fireKey);

          const timeFormatted = formatTimeDisplay(block.startTime);
          const durationFormatted = formatDurationText(block.durationMinutes);
          const title = `⏰ Task Starting: ${block.title}`;
          const body = `Scheduled for ${timeFormatted} (${durationFormatted}). Time to begin!`;

          // Play Sound Chime
          playChimeSound();

          // Show System & Service Worker Lockscreen Notification
          showNotification(title, body);

          // Show In-App Toast Notification
          onTriggerToast(`⏰ TIME TO START: "${block.title}" (${timeFormatted})`);

          // Send SMS Text Message Notification to Mobile Phone Number if enabled
          if (smsConfig.enabled && smsConfig.phoneNumber) {
            const smsMessage = `📱 ProgressPulse Alert: Your task "${block.title}" starts now at ${timeFormatted} (${durationFormatted}).`;
            sendSMSAlert(smsConfig.phoneNumber, smsMessage, smsConfig).then((res) => {
              if (res.success) {
                console.log(`SMS text message sent to ${smsConfig.phoneNumber}`);
              }
            });
          }
        }
      });
    };

    checkSchedule();
    const intervalId = setInterval(checkSchedule, 10000); // Check every 10 seconds

    return () => clearInterval(intervalId);
  }, [blocks]);

  return {
    permission,
    requestPermission,
    sendTestNotification: () => {
      playChimeSound();
      showNotification('🔔 Test Task Notification', 'Your task interval alerts are working!');
      onTriggerToast('Test notification triggered!');
    }
  };
}
