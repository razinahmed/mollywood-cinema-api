import { ActorService } from '../src/services/actorService';

describe('ActorService', () => {
  const actorService = new ActorService();

  describe('getActorWithStats', () => {
    it('should return actor with filmography stats', async () => {
      const actor = await actorService.getActorWithStats('Mohanlal');
      if (actor) {
        expect(actor.name).toBe('Mohanlal');
        expect(actor.stats).toHaveProperty('totalMovies');
        expect(actor.stats).toHaveProperty('averageRating');
        expect(actor.stats.totalMovies).toBeGreaterThan(0);
      }
    });

    it('should return null for unknown actor', async () => {
      const actor = await actorService.getActorWithStats('Unknown Actor XYZ');
      expect(actor).toBeNull();
    });
  });

  describe('searchActors', () => {
    it('should search actors by name', async () => {
      const results = await actorService.searchActors('Fahadh');
      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toContain('Fahadh');
    });

    it('should search actors by birthplace', async () => {
      const results = await actorService.getActorsByBirthPlace('Kerala');
      results.forEach((actor) => {
        expect(actor.birthPlace.toLowerCase()).toContain('kerala');
      });
    });
  });
});
