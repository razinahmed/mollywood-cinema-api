import mongoose, { Document, Schema } from 'mongoose';

export interface IDirector extends Document {
  name: string;
  nameMalayalam: string;
  birthYear: number;
  birthPlace: string;
  debutFilm: string;
  signatureStyle: string;
  awards: string[];
  filmography: string[];
}

const directorSchema = new Schema<IDirector>(
  {
    name: { type: String, required: true, unique: true, index: true },
    nameMalayalam: { type: String, required: true },
    birthYear: { type: Number, required: true },
    birthPlace: { type: String, required: true },
    debutFilm: { type: String, required: true },
    signatureStyle: { type: String, required: true },
    awards: [{ type: String }],
    filmography: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

directorSchema.index({ name: 'text', nameMalayalam: 'text' });

export const DirectorModel = mongoose.model<IDirector>('Director', directorSchema);
