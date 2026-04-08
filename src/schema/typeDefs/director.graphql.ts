export const directorTypeDefs = `#graphql
  type Director {
    _id: ID!
    name: String!
    nameMalayalam: String!
    birthYear: Int!
    birthPlace: String!
    debutFilm: String!
    signatureStyle: String!
    awards: [String!]!
    filmography: [String!]!
    movies: [Movie!]
  }

  type DirectorConnection {
    edges: [DirectorEdge!]!
    pageInfo: PageInfo!
    totalCount: Int!
  }

  type DirectorEdge {
    node: Director!
    cursor: String!
  }

  extend type Query {
    director(id: ID, name: String): Director
    directors(pagination: PaginationInput): DirectorConnection!
  }
`;
