import { useState, FormEvent } from 'react';
import useSymptoms from '../../hooks/useSymptoms';
import type { Mood, FlowIntensity } from '../../api/symptoms';

interface Props {
  date: string;
  onSuccess?: () => void;
  existingLog?: {
    painLevel: number;
    mood: string;
    energyLevel: number;
    flowIntensity: string;
  };
}

interface FormErrors {
  painLevel?: string;
  mood?: string;
  energyLevel?: string;
  flowIntensity?: string;
  form?: string;
}

const MOOD_OPTIONS: Mood[] = ['happy', 'neutral', 'sad', 'anxious', 'irritable'];
const FLOW_OPTIONS: FlowIntensity[] = ['none', 'light', 'medium', 'heavy'];

export default function SymptomLogForm({ date, onSuccess, existingLog }: Props) {
  const { upsertFn } = useSymptoms();

  const [painLevel, setPainLevel] = useState(existingLog?.painLevel?.toString() ?? '');
  const [mood, setMood] = useState<string>(existingLog?.mood ?? '');
  const [energyLevel, setEnergyLevel] = useState(existingLog?.energyLevel?.toString() ?? '');
  const [flowIntensity, setFlowIntensity] = useState<string>(existingLog?.flowIntensity ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    const pain = Number(painLevel);
    const energy = Number(energyLevel);

    if (!painLevel) {
      errs.painLevel = 'Pain level is required.';
    } else if (!Number.isInteger(pain) || pain < 1 || pain > 10) {
      errs.painLevel = 'Pain level must be an integer between 1 and 10.';
    }

    if (!mood || !MOOD_OPTIONS.includes(mood as Mood)) {
      errs.mood = 'Mood is required.';
    }

    if (!energyLevel) {
      errs.energyLevel = 'Energy level is required.';
    } else if (!Number.isInteger(energy) || energy < 1 || energy > 10) {
      errs.energyLevel = 'Energy level must be an integer between 1 and 10.';
    }

    if (!flowIntensity || !FLOW_OPTIONS.includes(flowIntensity as FlowIntensity)) {
      errs.flowIntensity = 'Flow intensity is required.';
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
      await upsertFn(date, {
        painLevel: Number(painLevel),
        mood: mood as Mood,
        energyLevel: Number(energyLevel),
        flowIntensity: flowIntensity as FlowIntensity,
      });
      onSuccess?.();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to save symptom log.';
      setErrors({ form: message });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label={`Symptom log for ${date}`}>
      <div>
        <label htmlFor="symptom-pain-level">Pain Level (1–10)</label>
        <input
          id="symptom-pain-level"
          type="number"
          min={1}
          max={10}
          value={painLevel}
          onChange={(e) => setPainLevel(e.target.value)}
        />
        {errors.painLevel && <span role="alert">{errors.painLevel}</span>}
      </div>

      <div>
        <label htmlFor="symptom-mood">Mood</label>
        <select
          id="symptom-mood"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        >
          <option value="">Select mood</option>
          {MOOD_OPTIONS.map((m) => (
            <option key={m} value={m}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </option>
          ))}
        </select>
        {errors.mood && <span role="alert">{errors.mood}</span>}
      </div>

      <div>
        <label htmlFor="symptom-energy-level">Energy Level (1–10)</label>
        <input
          id="symptom-energy-level"
          type="number"
          min={1}
          max={10}
          value={energyLevel}
          onChange={(e) => setEnergyLevel(e.target.value)}
        />
        {errors.energyLevel && <span role="alert">{errors.energyLevel}</span>}
      </div>

      <div>
        <label htmlFor="symptom-flow-intensity">Flow Intensity</label>
        <select
          id="symptom-flow-intensity"
          value={flowIntensity}
          onChange={(e) => setFlowIntensity(e.target.value)}
        >
          <option value="">Select flow intensity</option>
          {FLOW_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </option>
          ))}
        </select>
        {errors.flowIntensity && <span role="alert">{errors.flowIntensity}</span>}
      </div>

      {errors.form && <p role="alert">{errors.form}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save Symptoms'}
      </button>
    </form>
  );
}
