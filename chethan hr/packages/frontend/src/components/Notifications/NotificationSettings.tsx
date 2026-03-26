import { useState, useEffect } from 'react';
import client from '../../api/client';

export default function NotificationSettings() {
  const [enabled, setEnabled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    client
      .get<{ notificationsEnabled: boolean }>('/api/notifications/preferences')
      .then(({ data }: { data: { notificationsEnabled: boolean } }) => setEnabled(data.notificationsEnabled))
      .catch(() => setError('Failed to load notification preferences.'))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleChange(checked: boolean) {
    setEnabled(checked);
    try {
      await client.put('/api/notifications/preferences', { notificationsEnabled: checked });
    } catch {
      setError('Failed to save notification preference.');
      setEnabled(!checked);
    }
  }

  if (isLoading) {
    return <p>Loading notification settings…</p>;
  }

  return (
    <div>
      <h2>Notifications</h2>
      {error && <p role="alert">{error}</p>}
      <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={enabled}
          onChange={(e: { target: { checked: boolean } }) => handleChange(e.target.checked)}
          aria-label="Enable notifications"
        />
        Enable reminders for predicted period and fertile window
      </label>
    </div>
  );
}
