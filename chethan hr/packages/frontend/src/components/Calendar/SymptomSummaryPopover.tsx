import React from 'react';

interface SymptomLogData {
  date: string;
  painLevel: number;
  mood: string;
  energyLevel: number;
  flowIntensity: string;
}

interface SymptomSummaryPopoverProps {
  symptomLog: SymptomLogData | null;
  onClose: () => void;
}

export default function SymptomSummaryPopover({
  symptomLog,
  onClose,
}: SymptomSummaryPopoverProps) {
  if (!symptomLog) return null;

  const formattedDate = new Date(symptomLog.date).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.4)',
          zIndex: 100,
        }}
      />

      {/* Popover */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Symptom log for ${formattedDate}`}
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 101,
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: 24,
          minWidth: 280,
          maxWidth: '90vw',
          boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <h2 style={{ margin: 0, fontSize: '1rem', color: 'var(--text)' }}>
            {formattedDate}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.25rem',
              color: 'var(--text-muted)',
              lineHeight: 1,
              padding: 4,
            }}
          >
            ×
          </button>
        </div>

        <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px' }}>
          <dt style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Pain level</dt>
          <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text)' }}>
            {symptomLog.painLevel} / 10
          </dd>

          <dt style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Mood</dt>
          <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text)', textTransform: 'capitalize' }}>
            {symptomLog.mood}
          </dd>

          <dt style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Energy level</dt>
          <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text)' }}>
            {symptomLog.energyLevel} / 10
          </dd>

          <dt style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Flow intensity</dt>
          <dd style={{ margin: 0, fontWeight: 600, color: 'var(--text)', textTransform: 'capitalize' }}>
            {symptomLog.flowIntensity}
          </dd>
        </dl>
      </div>
    </>
  );
}
