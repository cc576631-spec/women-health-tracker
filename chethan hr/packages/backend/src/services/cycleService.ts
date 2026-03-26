import { Types } from 'mongoose';
import { Cycle, ICycle } from '../models/Cycle.js';

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'NotFoundError';
  }
}

export async function getCycles(userId: string): Promise<ICycle[]> {
  return Cycle.find({ userId: new Types.ObjectId(userId) }).sort({ startDate: 1 });
}

export async function createCycle(
  userId: string,
  startDate: Date,
  cycleLength: number
): Promise<ICycle> {
  if (cycleLength < 21 || cycleLength > 45) {
    throw new Error('Cycle length must be between 21 and 45 days');
  }

  const newEnd = new Date(startDate);
  newEnd.setDate(newEnd.getDate() + cycleLength);

  const existingCycles = await Cycle.find({ userId: new Types.ObjectId(userId) });

  for (const cycle of existingCycles) {
    const existingEnd = new Date(cycle.startDate);
    existingEnd.setDate(existingEnd.getDate() + cycle.cycleLength);

    // Check if new startDate falls within an existing cycle's interval [startDate, startDate+cycleLength)
    if (startDate >= cycle.startDate && startDate < existingEnd) {
      throw new Error('Cycle dates overlap with an existing cycle');
    }

    // Check if existing cycle's startDate falls within the new cycle's interval [startDate, startDate+cycleLength)
    if (cycle.startDate >= startDate && cycle.startDate < newEnd) {
      throw new Error('Cycle dates overlap with an existing cycle');
    }
  }

  return Cycle.create({ userId: new Types.ObjectId(userId), startDate, cycleLength });
}

export async function updateCycle(
  cycleId: string,
  userId: string,
  startDate: Date,
  cycleLength: number
): Promise<ICycle> {
  const cycle = await Cycle.findOne({
    _id: new Types.ObjectId(cycleId),
    userId: new Types.ObjectId(userId),
  });

  if (!cycle) {
    throw new NotFoundError('Cycle not found');
  }

  if (cycleLength < 21 || cycleLength > 45) {
    throw new Error('Cycle length must be between 21 and 45 days');
  }

  const newEnd = new Date(startDate);
  newEnd.setDate(newEnd.getDate() + cycleLength);

  const existingCycles = await Cycle.find({
    userId: new Types.ObjectId(userId),
    _id: { $ne: new Types.ObjectId(cycleId) },
  });

  for (const existing of existingCycles) {
    const existingEnd = new Date(existing.startDate);
    existingEnd.setDate(existingEnd.getDate() + existing.cycleLength);

    if (startDate >= existing.startDate && startDate < existingEnd) {
      throw new Error('Cycle dates overlap with an existing cycle');
    }

    if (existing.startDate >= startDate && existing.startDate < newEnd) {
      throw new Error('Cycle dates overlap with an existing cycle');
    }
  }

  cycle.startDate = startDate;
  cycle.cycleLength = cycleLength;
  return cycle.save();
}

export async function deleteCycle(cycleId: string, userId: string): Promise<void> {
  const result = await Cycle.findOneAndDelete({
    _id: new Types.ObjectId(cycleId),
    userId: new Types.ObjectId(userId),
  });

  if (!result) {
    throw new NotFoundError('Cycle not found');
  }
}
