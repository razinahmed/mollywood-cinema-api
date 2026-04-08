import { movieTypeDefs } from './movie.graphql';
import { actorTypeDefs } from './actor.graphql';
import { directorTypeDefs } from './director.graphql';
import { awardTypeDefs } from './award.graphql';

const baseTypeDefs = `#graphql
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }

  type PageInfo {
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
    startCursor: String
    endCursor: String
  }

  enum SortOrder {
    ASC
    DESC
  }
`;

export const typeDefs = [baseTypeDefs, movieTypeDefs, actorTypeDefs, directorTypeDefs, awardTypeDefs];
