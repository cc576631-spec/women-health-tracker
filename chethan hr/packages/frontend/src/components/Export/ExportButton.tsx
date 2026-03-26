import { useState } from 'react';
import { downloadCsv } from '../../api/export';

export default function ExportButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleExport() {
    setIsLoading(true);
    setError(null);
    try {
      await downloadCsv();
    } catch {
      setError('Export failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <button type="button" onClick={handleExport} disabled={isLoading}>
        {isLoading ? 'Exporting…' : 'Export Health Data (CSV)'}
      </button>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
