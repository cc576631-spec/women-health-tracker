import { Types } from 'mongoose';
import { SymptomLog, ISymptomLog, Mood, FlowIntensity } from '../models/SymptomLog.js';

export interface SymptomData {
  painLevel: number;
  mood: Mood;
  energyLevel: number;
  flowIntensity: FlowIntensity;
}

export async function getSymptomLogs(userId: string): Promise<ISymptomLog[]> {
  return SymptomLog.find({ userId: new Types.ObjectId(userId) }).sort({ date: 1 });
}

export async function upsertSymptomLog(
  userId: string,
  date: Date,
  data: SymptomData
): Promise<ISymptomLog> {
  const result = await SymptomLog.findOneAndUpdate(
    { userId: new Types.ObjectId(userId), date },
    {
      $set: {
        painLevel: data.painLevel,
        mood: data.mood,
        energyLevel: data.energyLevel,
        flowIntensity: data.flowIntensity,
      },
    },
    { upsert: true, new: true }
  );
  return result!;
}
