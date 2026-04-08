import { ActorModel, IActor } from '../models/Actor';
import { MovieModel } from '../models/Movie';

export class ActorService {
  async getActorWithStats(name: string) {
    const actor = await ActorModel.findOne({ name: new RegExp(name, 'i') });
    if (!actor) return null;

    const movies = await MovieModel.find({ 'cast.actor': actor.name });
    const ratings = movies.map((m) => m.rating);
    const avgRating = ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;

    return {
      ...actor.toObject(),
      stats: {
        totalMovies: movies.length,
        averageRating: Math.round(avgRating * 10) / 10,
        highestRated: movies.sort((a, b) => b.rating - a.rating)[0] || null,
        mostRecentFilm: movies.sort((a, b) => b.year - a.year)[0] || null,
      },
    };
  }

  async searchActors(query: string): Promise<IActor[]> {
    return ActorModel.find({
      $or: [
        { name: new RegExp(query, 'i') },
        { nameMalayalam: new RegExp(query, 'i') },
        { birthPlace: new RegExp(query, 'i') },
      ],
    });
  }

  async getActorsByBirthPlace(place: string): Promise<IActor[]> {
    return ActorModel.find({ birthPlace: new RegExp(place, 'i') });
  }
}
