import { movieResolvers } from './movieResolver';
import { actorResolvers } from './actorResolver';
import { directorResolvers } from './directorResolver';

export const resolvers = {
  Query: {
    ...movieResolvers.Query,
    ...actorResolvers.Query,
    ...directorResolvers.Query,
  },
  Mutation: {
    ...movieResolvers.Mutation,
  },
  Movie: movieResolvers.Movie,
  Actor: actorResolvers.Actor,
  Director: directorResolvers.Director,
};
