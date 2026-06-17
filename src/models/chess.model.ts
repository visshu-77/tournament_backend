import mongoose, { Schema, type Document } from "mongoose";

export interface IChessGroup extends Document {
  name: string;
  players: string[];
}

export interface IChessMatch extends Document {
  matchId: string;
  group: string;
  round: number;
  player1: string;
  player2: string;
  result: string | null;
  winner: string | null;
  timeTaken: number | null;
  status: string;
}

export interface IChessFinals extends Document {
  finalist1: string;
  finalist2: string;
  champion: string;
  finalMatch: {
    id: string;
    group: string;
    round: number;
    player1: string;
    player2: string;
    result: string | null;
    winner: string | null;
    timeTaken: number | null;
    status: string;
  };
}

const ChessGroupSchema = new Schema<IChessGroup>({ name: String, players: [String] }, { timestamps: true });
const ChessMatchSchema = new Schema<IChessMatch>(
  { matchId: String, group: String, round: Number, player1: String, player2: String, result: { type: String, default: null }, winner: { type: String, default: null }, timeTaken: { type: Number, default: null }, status: String },
  { timestamps: true },
);
const FinalMatchSchema = new Schema({ id: String, group: String, round: Number, player1: String, player2: String, result: { type: String, default: null }, winner: { type: String, default: null }, timeTaken: { type: Number, default: null }, status: String });
const ChessFinalsSchema = new Schema<IChessFinals>({ finalist1: String, finalist2: String, champion: String, finalMatch: FinalMatchSchema }, { timestamps: true });

export const ChessGroup = mongoose.model<IChessGroup>("ChessGroup", ChessGroupSchema);
export const ChessMatch = mongoose.model<IChessMatch>("ChessMatch", ChessMatchSchema);
export const ChessFinals = mongoose.model<IChessFinals>("ChessFinals", ChessFinalsSchema);
