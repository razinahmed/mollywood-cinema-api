export const awardTypeDefs = `#graphql
  type Award {
    _id: ID!
    name: String!
    category: String!
    year: Int!
    winner: String!
    film: String
    ceremony: AwardCeremony!
  }

  enum AwardCeremony {
    NATIONAL_FILM_AWARD
    KERALA_STATE_FILM_AWARD
    FILMFARE_SOUTH
    IFFK
    INTERNATIONAL
  }

  extend type Query {
    awards(year: Int, category: String, ceremony: AwardCeremony): [Award!]!
  }
`;
