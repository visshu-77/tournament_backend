import mongoose, { Schema, type Document } from "mongoose";

export interface IChampion {
  sport: string;
  name: string;
}

export interface IDashboardStats extends Document {
  totalTeams: number;
  totalPlayers: number;
  liveMatches: number;
  upcomingMatches: number;
  completedMatches: number;
  currentChampions: IChampion[];
}

const ChampionSchema = new Schema<IChampion>({
  sport: { type: String, required: true },
  name: { type: String, required: true },
});

const DashboardStatsSchema = new Schema<IDashboardStats>(
  {
    totalTeams: { type: Number, required: true },
    totalPlayers: { type: Number, required: true },
    liveMatches: { type: Number, required: true },
    upcomingMatches: { type: Number, required: true },
    completedMatches: { type: Number, required: true },
    currentChampions: [ChampionSchema],
  },
  { timestamps: true },
);

export const DashboardStats = mongoose.model<IDashboardStats>("DashboardStats", DashboardStatsSchema);
