import mongoose, { Schema, type Document } from "mongoose";

export interface IRuleSection {
  title: string;
  content: string[];
}

export interface IRulebookEntry extends Document {
  sport: string;
  icon: string;
  rules: IRuleSection[];
  pdfUrl: string;
}

const RuleSectionSchema = new Schema<IRuleSection>({ title: String, content: [String] });
const RulebookEntrySchema = new Schema<IRulebookEntry>(
  { sport: String, icon: String, rules: [RuleSectionSchema], pdfUrl: String },
  { timestamps: true },
);

export const RulebookEntry = mongoose.model<IRulebookEntry>("RulebookEntry", RulebookEntrySchema);
