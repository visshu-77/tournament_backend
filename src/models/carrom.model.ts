import mongoose, { Schema, type Document } from "mongoose";

export interface ICarromGroup extends Document {
  name: string;
  teams: string[];
}

export interface ICarromMatch extends Document {
  matchId: string;
  group: string;
  round: string;
  team1: string;
  team2: string;
  winner: string | null;
  timeTaken: number | null;
  status: string;
}

export interface ICarromBracketMatch {
  id: string;
  stage: string;
  team1: string;
  team2: string;
  winner: string | null;
  timeTaken: number | null;
  status: string;
}

export interface ICarromBracket extends Document {
  semifinals: ICarromBracketMatch[];
  final: ICarromBracketMatch;
  champion: string | null;
}

const CarromGroupSchema = new Schema<ICarromGroup>({ name: String, teams: [String] }, { timestamps: true });
const CarromMatchSchema = new Schema<ICarromMatch>(
  { matchId: String, group: String, round: String, team1: String, team2: String, winner: { type: String, default: null }, timeTaken: { type: Number, default: null }, status: String },
  { timestamps: true },
);
const BracketMatchSchema = new Schema({ id: String, stage: String, team1: String, team2: String, winner: { type: String, default: null }, timeTaken: { type: Number, default: null }, status: String });
const CarromBracketSchema = new Schema<ICarromBracket>({ semifinals: [BracketMatchSchema], final: BracketMatchSchema, champion: { type: String, default: null } }, { timestamps: true });

export const CarromGroup = mongoose.model<ICarromGroup>("CarromGroup", CarromGroupSchema);
export const CarromMatch = mongoose.model<ICarromMatch>("CarromMatch", CarromMatchSchema);
export const CarromBracket = mongoose.model<ICarromBracket>("CarromBracket", CarromBracketSchema);
