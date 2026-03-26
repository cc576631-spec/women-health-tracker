import React from 'react';

interface DayCellProps {
  date: Date;
  isPeriodDay: boolean;
  isOvulationDay: boolean;
  isFertileWindow: boolean;
  hasSymptomLog: boolean;
  onClick: () => void;
}

export default function DayCell({
  date,
  isPeriodDay,
  isOvulationDay,
  isFertileWindow,
  hasSymptomLog,
  onClick,
}: DayCellProps) {
  let backgroundColor = 'transparent';
  if (isPeriodDay) {
    backgroundColor = 'var(--period-color)';
  } else if (isOvulationDay) {
    backgroundColor = 'var(--ovulation-color)';
  } else if (isFertileWindow) {
    backgroundColor = 'var(--fertile-color)';
  }

  const isHighlighted = isPeriodDay || isOvulationDay || isFertileWindow;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${date.toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}${hasSymptomLog ? ', has symptom log' : ''}`}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 44,
        minHeight: 44,
        borderRadius: 6,
        border: 'none',
        cursor: 'pointer',
        backgroundColor,
        color: isHighlighted ? '#fff' : 'var(--text)',
        fontWeight: isHighlighted ? 600 : 400,
        fontSize: '0.875rem',
        padding: 0,
      }}
    >
      <span>{date.getDate()}</span>
      {hasSymptomLog && (
        <span
          aria-hidden="true"
          style={{
            width: 5,
            height: 5,
            borderRadius: '50%',
            backgroundColor: isHighlighted ? '#fff' : 'var(--primary)',
            marginTop: 2,
          }}
        />
      )}
    </button>
  );
}
