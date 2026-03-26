import { Types } from 'mongoose';
import { Cycle } from '../models/Cycle.js';
import { SymptomLog } from '../models/SymptomLog.js';

export async function exportCsv(userId: string): Promise<string> {
  const userObjectId = new Types.ObjectId(userId);

  const cycles = await Cycle.find({ userId: userObjectId }).sort({ startDate: 1 });
  const symptomLogs = await SymptomLog.find({ userId: userObjectId }).sort({ date: 1 });

  // Create a map of date strings to symptom logs for quick lookup
  const symptomMap = new Map<string, typeof symptomLogs[0]>();
  for (const log of symptomLogs) {
    const dateKey = log.date.toISOString().split('T')[0];
    symptomMap.set(dateKey, log);
  }

  const headers = 'userId,cycleStartDate,cycleLength,date,painLevel,mood,energyLevel,flowIntensity';
  const rows: string[] = [headers];

  for (const cycle of cycles) {
    const cycleStart = new Date(cycle.startDate);
    const cycleEnd = new Date(cycleStart);
    cycleEnd.setDate(cycleEnd.getDate() + cycle.cycleLength);

    // Iterate through each day in the cycle
    for (let d = new Date(cycleStart); d < cycleEnd; d.setDate(d.getDate() + 1)) {
      const dateKey = d.toISOString().split('T')[0];
      const symptom = symptomMap.get(dateKey);

      const row = [
        userId,
        cycle.startDate.toISOString().split('T')[0],
        cycle.cycleLength.toString(),
        dateKey,
        symptom ? symptom.painLevel.toString() : '',
        symptom ? symptom.mood : '',
        symptom ? symptom.energyLevel.toString() : '',
        symptom ? symptom.flowIntensity : '',
      ].join(',');

      rows.push(row);
    }
  }

  return rows.join('\n');
}
