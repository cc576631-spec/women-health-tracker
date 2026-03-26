import { Schema, model, Document, Types } from 'mongoose';

export type Mood = 'happy' | 'neutral' | 'sad' | 'anxious' | 'irritable';
export type FlowIntensity = 'none' | 'light' | 'medium' | 'heavy';

export interface ISymptomLog extends Document {
  userId: Types.ObjectId;
  date: Date;
  painLevel: number;
  mood: Mood;
  energyLevel: number;
  flowIntensity: FlowIntensity;
  createdAt: Date;
  updatedAt: Date;
}

const symptomLogSchema = new Schema<ISymptomLog>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    date: { type: Date, required: true },
    painLevel: { type: Number, required: true, min: 1, max: 10 },
    mood: {
      type: String,
      enum: ['happy', 'neutral', 'sad', 'anxious', 'irritable'],
      required: true,
    },
    energyLevel: { type: Number, required: true, min: 1, max: 10 },
    flowIntensity: {
      type: String,
      enum: ['none', 'light', 'medium', 'heavy'],
      required: true,
    },
  },
  { timestamps: true }
);

// Compound unique index: one log per user per day
symptomLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export const SymptomLog = model<ISymptomLog>('SymptomLog', symptomLogSchema);
