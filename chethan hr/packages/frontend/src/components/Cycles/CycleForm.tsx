import { useState, FormEvent } from 'react';
import useCycles from '../../hooks/useCycles';

interface ExistingCycle {
  _id: string;
  startDate: string;
  cycleLength: number;
}

interface CycleFormProps {
  onSuccess?: () => void;
  existingCycle?: ExistingCycle;
}

interface FormErrors {
  startDate?: string;
  cycleLength?: string;
  form?: string;
}

export default function CycleForm({ onSuccess, existingCycle }: CycleFormProps) {
  const { createCycleFn, updateCycleFn } = useCycles();

  const [startDate, setStartDate] = useState(existingCycle?.startDate ?? '');
  const [cycleLength, setCycleLength] = useState(
    existingCycle?.cycleLength != null ? String(existingCycle.cycleLength) : ''
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = existingCycle != null;

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!startDate) {
      errs.startDate = 'Start date is required.';
    }
    const length = Number(cycleLength);
    if (!cycleLength || isNaN(length) || length < 21 || length > 45) {
      errs.cycleLength = 'Cycle length must be between 21 and 45 days.';
    }
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      if (isEditMode) {
        await updateCycleFn(existingCycle._id, startDate, Number(cycleLength));
      } else {
        await createCycleFn(startDate, Number(cycleLength));
      }
      onSuccess?.();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to save cycle. Please try again.';
      setErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="cycle-start-date">Start Date</label>
        <input
          id="cycle-start-date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        {errors.startDate && <span role="alert">{errors.startDate}</span>}
      </div>

      <div>
        <label htmlFor="cycle-length">Cycle Length (days)</label>
        <input
          id="cycle-length"
          type="number"
          min={21}
          max={45}
          value={cycleLength}
          onChange={(e) => setCycleLength(e.target.value)}
        />
        {errors.cycleLength && <span role="alert">{errors.cycleLength}</span>}
      </div>

      {errors.form && <p role="alert">{errors.form}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : isEditMode ? 'Update Cycle' : 'Save Cycle'}
      </button>
    </form>
  );
}
