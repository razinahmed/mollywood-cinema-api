export const actorTypeDefs = `#graphql
  type Actor {
    _id: ID!
    name: String!
    nameMalayalam: String!
    fullName: String!
    birthYear: Int!
    birthPlace: String!
    debutFilm: String!
    awards: [String!]!
    notableFilms: [String!]!
    filmography: [FilmographyEntry!]
    rating: Float!
    bio: String!
    stats: ActorStats
  }

  type FilmographyEntry {
    movie: Movie!
    role: String!
    year: Int!
  }

  type ActorStats {
    totalMovies: Int!
    averageRating: Float!
    highestRated: Movie
    mostRecentFilm: Movie
    genreDistribution: [GenreCount!]!
  }

  type GenreCount {
    genre: String!
    count: Int!
  }

  type ActorConnection {
    edges: [ActorEdge!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  type ActorEdge {
    node: Actor!
    cursor: String!
  }

  input ActorFilter {
    birthPlace: String
    minRating: Float
    hasAward: Boolean
  }

  extend type Query {
    actor(id: ID, name: String): Actor
    actors(filter: ActorFilter, pagination: PaginationInput): ActorConnection!
  }
`;
