import { ActorModel } from '../../models/Actor';
import { MovieModel } from '../../models/Movie';

export const actorResolvers = {
  Query: {
    actor: async (_: unknown, { id, name }: { id?: string; name?: string }) => {
      if (id) return ActorModel.findById(id);
      if (name) return ActorModel.findOne({ name: new RegExp(name, 'i') });
      return null;
    },

    actors: async (
      _: unknown,
      { filter, pagination }: { filter?: Record<string, unknown>; pagination?: { first?: number; after?: string } }
    ) => {
      const query: Record<string, unknown> = {};

      if (filter?.birthPlace) {
        query.birthPlace = new RegExp(filter.birthPlace as string, 'i');
      }
      if (filter?.minRating) {
        query.rating = { $gte: filter.minRating };
      }

      const limit = pagination?.first || 20;
      const actors = await ActorModel.find(query).limit(limit + 1);
      const hasNextPage = actors.length > limit;

      return {
        edges: actors.slice(0, limit).map((actor) => ({
          node: actor,
          cursor: Buffer.from(actor._id.toString()).toString('base64'),
        })),
        pageInfo: {
          hasNextPage,
          hasPreviousPage: false,
          endCursor: actors.length > 0 ? Buffer.from(actors[actors.length - 1]._id.toString()).toString('base64') : null,
        },
        totalCount: await ActorModel.countDocuments(query),
      };
    },
  },

  Actor: {
    filmography: async (actor: { name: string }) => {
      const movies = await MovieModel.find({ 'cast.actor': actor.name });
      return movies.map((movie) => {
        const castEntry = movie.cast.find((c: { actor: string; role: string }) => c.actor === actor.name);
        return {
          movie,
          role: castEntry?.role || 'Unknown',
          year: movie.year,
        };
      });
    },

    stats: async (actor: { name: string }) => {
      const movies = await MovieModel.find({ 'cast.actor': actor.name });
      const ratings = movies.map((m) => m.rating).filter(Boolean);
      const avgRating = ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : 0;

      const genreMap = new Map<string, number>();
      movies.forEach((m) => {
        m.genre.forEach((g: string) => genreMap.set(g, (genreMap.get(g) || 0) + 1));
      });

      return {
        totalMovies: movies.length,
        averageRating: Math.round(avgRating * 10) / 10,
        highestRated: movies.sort((a, b) => b.rating - a.rating)[0] || null,
        mostRecentFilm: movies.sort((a, b) => b.year - a.year)[0] || null,
        genreDistribution: Array.from(genreMap.entries()).map(([genre, count]) => ({ genre, count })),
      };
    },
  },
};
