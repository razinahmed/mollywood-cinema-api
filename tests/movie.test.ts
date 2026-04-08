import { MovieService } from '../src/services/movieService';

describe('MovieService', () => {
  const movieService = new MovieService();

  describe('getMovies', () => {
    it('should return paginated movie results', async () => {
      const result = await movieService.getMovies(undefined, undefined, { first: 10 });
      expect(result).toHaveProperty('edges');
      expect(result).toHaveProperty('pageInfo');
      expect(result).toHaveProperty('totalCount');
    });

    it('should filter movies by genre', async () => {
      const result = await movieService.getMovies({ genre: 'Thriller' });
      result.edges.forEach((edge) => {
        expect(edge.node.genre).toContain('Thriller');
      });
    });

    it('should filter movies by year range', async () => {
      const result = await movieService.getMovies({
        yearRange: { from: 2020, to: 2024 },
      });
      result.edges.forEach((edge) => {
        expect(edge.node.year).toBeGreaterThanOrEqual(2020);
        expect(edge.node.year).toBeLessThanOrEqual(2024);
      });
    });

    it('should filter movies by minimum rating', async () => {
      const result = await movieService.getMovies({ minRating: 8.0 });
      result.edges.forEach((edge) => {
        expect(edge.node.rating).toBeGreaterThanOrEqual(8.0);
      });
    });

    it('should sort movies by rating descending', async () => {
      const result = await movieService.getMovies(
        undefined,
        { field: 'RATING', order: 'DESC' }
      );
      const ratings = result.edges.map((e) => e.node.rating);
      for (let i = 1; i < ratings.length; i++) {
        expect(ratings[i]).toBeLessThanOrEqual(ratings[i - 1]);
      }
    });
  });

  describe('getMoviesByDirector', () => {
    it('should return movies by a specific director', async () => {
      const movies = await movieService.getMoviesByDirector('Dileesh Pothan');
      movies.forEach((movie) => {
        expect(movie.director.toLowerCase()).toContain('dileesh pothan');
      });
    });
  });

  describe('getMoviesByActor', () => {
    it('should return movies featuring a specific actor', async () => {
      const movies = await movieService.getMoviesByActor('Fahadh Faasil');
      movies.forEach((movie) => {
        const actorNames = movie.cast.map((c) => c.actor.toLowerCase());
        expect(actorNames).toContain('fahadh faasil');
      });
    });
  });
});
