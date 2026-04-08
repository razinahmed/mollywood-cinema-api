import mongoose, { Document, Schema } from 'mongoose';

export interface IMovie extends Document {
  title: string;
  titleMalayalam: string;
  year: number;
  genre: string[];
  director: string;
  cast: Array<{ actor: string; role: string }>;
  budget: number;
  boxOffice: { domestic: number; worldwide: number };
  rating: number;
  language: string;
  synopsis: string;
}

const movieSchema = new Schema<IMovie>(
  {
    title: { type: String, required: true, index: true },
    titleMalayalam: { type: String, required: true },
    year: { type: Number, required: true, index: true },
    genre: [{ type: String, required: true }],
    director: { type: String, required: true, index: true },
    cast: [
      {
        actor: { type: String, required: true },
        role: { type: String, required: true },
      },
    ],
    budget: { type: Number },
    boxOffice: {
      domestic: { type: Number },
      worldwide: { type: Number },
    },
    rating: { type: Number, required: true, min: 0, max: 10 },
    language: { type: String, required: true, default: 'Malayalam' },
    synopsis: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

movieSchema.index({ title: 'text', synopsis: 'text', titleMalayalam: 'text' });
movieSchema.index({ rating: -1 });
movieSchema.index({ 'boxOffice.worldwide': -1 });

export const MovieModel = mongoose.model<IMovie>('Movie', movieSchema);
