import mongoose, { Document, Schema } from 'mongoose';

export interface IAward extends Document {
  name: string;
  category: string;
  year: number;
  winner: string;
  film: string;
  ceremony: string;
}

const awardSchema = new Schema<IAward>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    year: { type: Number, required: true, index: true },
    winner: { type: String, required: true },
    film: { type: String },
    ceremony: {
      type: String,
      required: true,
      enum: ['NATIONAL_FILM_AWARD', 'KERALA_STATE_FILM_AWARD', 'FILMFARE_SOUTH', 'IFFK', 'INTERNATIONAL'],
    },
  },
  {
    timestamps: true,
  }
);

awardSchema.index({ year: 1, ceremony: 1 });

export const AwardModel = mongoose.model<IAward>('Award', awardSchema);
