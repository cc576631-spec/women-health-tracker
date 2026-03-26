import { Schema, model, Document, Types } from 'mongoose';

export interface ICycle extends Document {
  userId: Types.ObjectId;
  startDate: Date;
  cycleLength: number;
  createdAt: Date;
  updatedAt: Date;
}

const cycleSchema = new Schema<ICycle>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    startDate: { type: Date, required: true, index: true },
    cycleLength: { type: Number, required: true, min: 21, max: 45 },
  },
  { timestamps: true }
);

export const Cycle = model<ICycle>('Cycle', cycleSchema);
