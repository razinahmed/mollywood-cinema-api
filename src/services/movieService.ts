import { MovieModel, IMovie } from '../models/Movie';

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
}

export class MovieService {
  async getMovies(filter?: MovieFilter, sort?: MovieSort, pagination?: PaginationInput) {
    const query: Record<string, unknown> = {};

    if (filter?.genre) query.genre = filter.genre;
    if (filter?.minRating) query.rating = { $gte: filter.minRating };
    if (filter?.director) query.director = new RegExp(filter.director, 'i');
    if (filter?.actor) query['cast.actor'] = new RegExp(filter.actor, 'i');

    if (filter?.yearRange) {
      query.year = {};
      if (filter.yearRange.from) (query.year as Record<string, number>).$gte = filter.yearRange.from;
      if (filter.yearRange.to) (query.year as Record<string, number>).$lte = filter.yearRange.to;
    }

    const sortField = this.getSortField(sort?.field);
    const sortOrder = sort?.order === 'ASC' ? 1 : -1;
    const limit = pagination?.first || 20;

    const movies = await MovieModel.find(query)
      .sort({ [sortField]: sortOrder })
      .limit(limit + 1);

    const hasNextPage = movies.length > limit;
    const edges = movies.slice(0, limit).map((movie) => ({
      node: movie,
      cursor: Buffer.from(movie._id.toString()).toString('base64'),
    }));

    return {
      edges,
      pageInfo: {
        hasNextPage,
        hasPreviousPage: false,
        startCursor: edges[0]?.cursor || null,
        endCursor: edges[edges.length - 1]?.cursor || null,
      },
      totalCount: await MovieModel.countDocuments(query),
    };
  }

  async getMoviesByDirector(directorName: string): Promise<IMovie[]> {
    return MovieModel.find({ director: new RegExp(directorName, 'i') }).sort({ year: -1 });
  }

  async getMoviesByActor(actorName: string): Promise<IMovie[]> {
    return MovieModel.find({ 'cast.actor': new RegExp(actorName, 'i') }).sort({ year: -1 });
  }

  private getSortField(field?: string): string {
    switch (field) {
      case 'TITLE': return 'title';
      case 'YEAR': return 'year';
      case 'RATING': return 'rating';
      case 'BOX_OFFICE': return 'boxOffice.worldwide';
      default: return 'year';
    }
  }
}
