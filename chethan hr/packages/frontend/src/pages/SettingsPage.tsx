import NotificationSettings from '../components/Notifications/NotificationSettings';
import ExportButton from '../components/Export/ExportButton';
import ThemeToggle from '../components/Layout/ThemeToggle';

export default function SettingsPage() {
  return (
    <main style={{ padding: 16 }}>
      <h1>Settings</h1>

      <section aria-label="Notification settings" style={{ marginBottom: 24 }}>
        <NotificationSettings />
      </section>

      <section aria-label="Theme settings" style={{ marginBottom: 24 }}>
        <h2>Appearance</h2>
        <ThemeToggle />
      </section>

      <section aria-label="Data export">
        <h2>Export Data</h2>
        <ExportButton />
      </section>
    </main>
  );
}
