import { DirectorModel } from '../../models/Director';
import { MovieModel } from '../../models/Movie';

export const directorResolvers = {
  Query: {
    director: async (_: unknown, { id, name }: { id?: string; name?: string }) => {
      if (id) return DirectorModel.findById(id);
      if (name) return DirectorModel.findOne({ name: new RegExp(name, 'i') });
      return null;
    },

    directors: async (
      _: unknown,
      { pagination }: { pagination?: { first?: number; after?: string } }
    ) => {
      const limit = pagination?.first || 20;
      const directors = await DirectorModel.find().limit(limit + 1);
      const hasNextPage = directors.length > limit;

      return {
        edges: directors.slice(0, limit).map((director) => ({
          node: director,
          cursor: Buffer.from(director._id.toString()).toString('base64'),
        })),
        pageInfo: {
          hasNextPage,
          hasPreviousPage: false,
          endCursor:
            directors.length > 0
              ? Buffer.from(directors[directors.length - 1]._id.toString()).toString('base64')
              : null,
        },
        totalCount: await DirectorModel.countDocuments(),
      };
    },

    awards: async (
      _: unknown,
      { year, category, ceremony }: { year?: number; category?: string; ceremony?: string }
    ) => {
      const query: Record<string, unknown> = {};
      if (year) query.year = year;
      if (category) query.category = category;
      if (ceremony) query.ceremony = ceremony;
      return []; // Award model query placeholder
    },
  },

  Director: {
    movies: async (director: { name: string }) => {
      return MovieModel.find({ director: director.name });
    },
  },
};
