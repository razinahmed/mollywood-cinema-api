import mongoose, { Document, Schema } from 'mongoose';

export interface IActor extends Document {
  name: string;
  nameMalayalam: string;
  fullName: string;
  birthYear: number;
  birthPlace: string;
  debutFilm: string;
  awards: string[];
  notableFilms: string[];
  rating: number;
  bio: string;
}

const actorSchema = new Schema<IActor>(
  {
    name: { type: String, required: true, unique: true, index: true },
    nameMalayalam: { type: String, required: true },
    fullName: { type: String, required: true },
    birthYear: { type: Number, required: true },
    birthPlace: { type: String, required: true },
    debutFilm: { type: String, required: true },
    awards: [{ type: String }],
    notableFilms: [{ type: String }],
    rating: { type: Number, required: true, min: 0, max: 10 },
    bio: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

actorSchema.index({ name: 'text', nameMalayalam: 'text', bio: 'text' });

export const ActorModel = mongoose.model<IActor>('Actor', actorSchema);
