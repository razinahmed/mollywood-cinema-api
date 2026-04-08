import { MovieModel } from '../models/Movie';
import { ActorModel } from '../models/Actor';
import { DirectorModel } from '../models/Director';

type SearchResultType = 'MOVIE' | 'ACTOR' | 'DIRECTOR' | 'ALL';

export class SearchService {
  async search(query: string, type?: string) {
    const searchType = (type as SearchResultType) || 'ALL';
    const results: unknown[] = [];

    if (searchType === 'ALL' || searchType === 'MOVIE') {
      const movies = await MovieModel.find({
        $text: { $search: query },
      }).limit(10);
      results.push(...movies);
    }

    if (searchType === 'ALL' || searchType === 'ACTOR') {
      const actors = await ActorModel.find({
        $text: { $search: query },
      }).limit(10);
      results.push(...actors);
    }

    if (searchType === 'ALL' || searchType === 'DIRECTOR') {
      const directors = await DirectorModel.find({
        $text: { $search: query },
      }).limit(10);
      results.push(...directors);
    }

    return results;
  }

  async autocomplete(prefix: string): Promise<string[]> {
    const regex = new RegExp(`^${prefix}`, 'i');

    const [movies, actors, directors] = await Promise.all([
      MovieModel.find({ title: regex }).select('title').limit(5),
      ActorModel.find({ name: regex }).select('name').limit(5),
      DirectorModel.find({ name: regex }).select('name').limit(5),
    ]);

    return [
      ...movies.map((m) => m.title),
      ...actors.map((a) => a.name),
      ...directors.map((d) => d.name),
    ];
  }
}
