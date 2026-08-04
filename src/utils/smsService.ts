export interface SMSConfig {
  phoneNumber: string;
  enabled: boolean;
  accountSid?: string;
  authToken?: string;
  fromNumber?: string;
}

const SMS_CONFIG_KEY = 'pt_sms_config_v1';

export const DEFAULT_SMS_CONFIG: SMSConfig = {
  phoneNumber: '',
  enabled: false,
  accountSid: '',
  authToken: '',
  fromNumber: ''
};

export function getSMSConfig(): SMSConfig {
  if (typeof window === 'undefined') return DEFAULT_SMS_CONFIG;
  const saved = localStorage.getItem(SMS_CONFIG_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse SMS config', e);
    }
  }
  return DEFAULT_SMS_CONFIG;
}

export function saveSMSConfig(config: SMSConfig) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SMS_CONFIG_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Failed to save SMS config', e);
  }
}

export async function sendSMSAlert(
  to: string,
  message: string,
  config?: SMSConfig
): Promise<{ success: boolean; simulated?: boolean; message?: string; error?: string }> {
  try {
    const payload = {
      to,
      message,
      accountSid: config?.accountSid,
      authToken: config?.authToken,
      fromNumber: config?.fromNumber
    };

    const response = await fetch('/api/send-sms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    return result;
  } catch (err: any) {
    console.error('Failed to trigger SMS alert:', err);
    return { success: false, error: err.message || 'Network error sending SMS.' };
  }
}
