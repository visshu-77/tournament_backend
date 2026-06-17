import mongoose, { Schema, type Document } from "mongoose";

export interface IJengaGroup extends Document {
  name: string;
  teams: string[];
}

export interface IJengaMatch extends Document {
  matchId: string;
  type: string;
  team1: string;
  team2: string;
  winner: string | null;
  rounds: number | null;
  status: string;
}

export interface IJengaStandings extends Document {
  groupCWinners: string[];
  champion: string;
}

const JengaGroupSchema = new Schema<IJengaGroup>({ name: String, teams: [String] }, { timestamps: true });
const JengaMatchSchema = new Schema<IJengaMatch>(
  { matchId: String, type: String, team1: String, team2: String, winner: { type: String, default: null }, rounds: { type: Number, default: null }, status: String },
  { timestamps: true },
);
const JengaStandingsSchema = new Schema<IJengaStandings>({ groupCWinners: [String], champion: String }, { timestamps: true });

export const JengaGroup = mongoose.model<IJengaGroup>("JengaGroup", JengaGroupSchema);
export const JengaMatch = mongoose.model<IJengaMatch>("JengaMatch", JengaMatchSchema);
export const JengaStandings = mongoose.model<IJengaStandings>("JengaStandings", JengaStandingsSchema);
