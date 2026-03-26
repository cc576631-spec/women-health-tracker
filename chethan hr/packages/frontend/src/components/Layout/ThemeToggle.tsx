import useTheme from '../../hooks/useTheme';

const LABELS: Record<string, string> = {
  light: '☀️ Light',
  dark: '🌙 Dark',
  system: '🖥 System',
};

export default function ThemeToggle() {
  const { themePreference, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Current theme: ${themePreference}. Click to toggle theme.`}
      style={{ cursor: 'pointer', background: 'none', border: '1px solid var(--border)', borderRadius: '6px', padding: '6px 12px', color: 'var(--text)', fontSize: '0.875rem' }}
    >
      {LABELS[themePreference]}
    </button>
  );
}
