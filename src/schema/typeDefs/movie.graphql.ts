export const movieTypeDefs = `#graphql
  type Movie {
    _id: ID!
    title: String!
    titleMalayalam: String!
    year: Int!
    genre: [String!]!
    director: Director!
    cast: [CastMember!]!
    budget: Float
    boxOffice: BoxOffice
    rating: Float!
    language: String!
    synopsis: String!
    awards: [Award!]
    createdAt: String!
    updatedAt: String!
  }

  type CastMember {
    actor: Actor!
    role: String!
  }

  type BoxOffice {
    budget: Float
    domestic: Float
    worldwide: Float
  }

  type MovieConnection {
    edges: [MovieEdge!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  type MovieEdge {
    node: Movie!
    cursor: String!
  }

  input MovieFilter {
    genre: String
    yearRange: YearRange
    minRating: Float
    director: String
    actor: String
    language: String
  }

  input YearRange {
    from: Int
    to: Int
  }

  input MovieSort {
    field: MovieSortField!
    order: SortOrder!
  }

  enum MovieSortField {
    TITLE
    YEAR
    RATING
    BOX_OFFICE
  }

  input PaginationInput {
    first: Int
    after: String
    last: Int
    before: String
  }

  extend type Query {
    movie(id: ID, title: String): Movie
    movies(filter: MovieFilter, sort: MovieSort, pagination: PaginationInput): MovieConnection!
    topRated(limit: Int, genre: String): [Movie!]!
    boxOfficeHits(limit: Int, year: Int): [Movie!]!
    search(query: String!, type: SearchType): [SearchResult!]!
  }

  enum SearchType {
    MOVIE
    ACTOR
    DIRECTOR
    ALL
  }

  union SearchResult = Movie | Actor | Director

  extend type Mutation {
    addMovie(input: AddMovieInput!): Movie!
    updateMovie(id: ID!, input: UpdateMovieInput!): Movie!
    addRating(movieId: ID!, rating: Float!): Movie!
    addToWatchlist(movieId: ID!): WatchlistResponse!
    removeFromWatchlist(movieId: ID!): WatchlistResponse!
  }

  input AddMovieInput {
    title: String!
    titleMalayalam: String!
    year: Int!
    genre: [String!]!
    directorId: ID!
    synopsis: String!
  }

  input UpdateMovieInput {
    title: String
    titleMalayalam: String
    year: Int
    genre: [String!]
    synopsis: String
    rating: Float
  }

  type WatchlistResponse {
    success: Boolean!
    message: String!
  }
`;
