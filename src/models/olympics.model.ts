import mongoose, { Schema, type Document } from "mongoose";

export interface IOlympicsGameResult {
  team: string;
  position: number;
  points: number;
}

export interface IOlympicsGame extends Document {
  name: string;
  description: string;
  results: IOlympicsGameResult[];
}

const OlympicsGameResultSchema = new Schema<IOlympicsGameResult>({ team: String, position: Number, points: Number });
const OlympicsGameSchema = new Schema<IOlympicsGame>(
  { name: String, description: String, results: [OlympicsGameResultSchema] },
  { timestamps: true },
);

export const OlympicsGame = mongoose.model<IOlympicsGame>("OlympicsGame", OlympicsGameSchema);
