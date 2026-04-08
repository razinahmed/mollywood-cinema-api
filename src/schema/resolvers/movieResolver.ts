import { MovieModel } from '../../models/Movie';
import { DirectorModel } from '../../models/Director';
import { ActorModel } from '../../models/Actor';
import { MovieService } from '../../services/movieService';
import { SearchService } from '../../services/searchService';

const movieService = new MovieService();
const searchService = new SearchService();

interface MovieFilter {
  genre?: string;
  yearRange?: { from?: number; to?: number };
  minRating?: number;
  director?: string;
  actor?: string;
}

interface MovieSort {
  field: string;
  order: 'ASC' | 'DESC';
}

interface PaginationInput {
  first?: number;
  after?: string;
  last?: number;
  before?: string;
}

export const movieResolvers = {
  Query: {
    movie: async (_: unknown, { id, title }: { id?: string; title?: string }) => {
      if (id) return MovieModel.findById(id);
      if (title) return MovieModel.findOne({ title: new RegExp(title, 'i') });
      return null;
    },

    movies: async (
      _: unknown,
      { filter, sort, pagination }: { filter?: MovieFilter; sort?: MovieSort; pagination?: PaginationInput }
    ) => {
      return movieService.getMovies(filter, sort, pagination);
    },

    topRated: async (_: unknown, { limit = 10, genre }: { limit?: number; genre?: string }) => {
      const query = genre ? { genre } : {};
      return MovieModel.find(query).sort({ rating: -1 }).limit(limit);
    },

    boxOfficeHits: async (_: unknown, { limit = 10, year }: { limit?: number; year?: number }) => {
      const query = year ? { year } : {};
      return MovieModel.find(query).sort({ 'boxOffice.worldwide': -1 }).limit(limit);
    },

    search: async (_: unknown, { query, type }: { query: string; type?: string }) => {
      return searchService.search(query, type);
    },
  },

  Mutation: {
    addMovie: async (_: unknown, { input }: { input: Record<string, unknown> }) => {
      const movie = new MovieModel(input);
      return movie.save();
    },

    updateMovie: async (_: unknown, { id, input }: { id: string; input: Record<string, unknown> }) => {
      return MovieModel.findByIdAndUpdate(id, input, { new: true });
    },

    addRating: async (_: unknown, { movieId, rating }: { movieId: string; rating: number }) => {
      return MovieModel.findByIdAndUpdate(movieId, { rating }, { new: true });
    },

    addToWatchlist: async (_: unknown, { movieId }: { movieId: string }) => {
      const movie = await MovieModel.findById(movieId);
      return {
        success: !!movie,
        message: movie ? `Added "${movie.title}" to watchlist` : 'Movie not found',
      };
    },

    removeFromWatchlist: async (_: unknown, { movieId }: { movieId: string }) => {
      return { success: true, message: `Removed movie ${movieId} from watchlist` };
    },
  },

  Movie: {
    director: async (movie: { director: string }) => {
      return DirectorModel.findOne({ name: movie.director });
    },
    cast: async (movie: { cast: Array<{ actor: string; role: string }> }) => {
      return Promise.all(
        movie.cast.map(async (member) => ({
          actor: await ActorModel.findOne({ name: member.actor }),
          role: member.role,
        }))
      );
    },
  },
};
