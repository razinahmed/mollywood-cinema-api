# 🎬 Mollywood Cinema API

<div align="center">

![Mollywood Cinema API](https://placehold.co/800x450/1a1a2e/ff6b35?text=Mollywood+Cinema+API)

**A comprehensive GraphQL API for Malayalam Cinema (Mollywood)**

Explore movies, actors, directors, awards, and box office data from the golden age to the new wave of Malayalam cinema.

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)](https://graphql.org/)
[![Apollo](https://img.shields.io/badge/Apollo_Server-311C87?style=for-the-badge&logo=apollographql&logoColor=white)](https://www.apollographql.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)
[![MIT License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)](LICENSE)

[GraphQL Playground](#-graphql-playground) • [API Docs](#-api-documentation) • [Report Bug](#) • [Request Feature](#)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🎭 **GraphQL Playground** | Interactive query explorer with auto-complete and documentation |
| 🔍 **Full-text Search** | Search movies, actors, and directors with fuzzy matching |
| 📊 **Box Office Analytics** | Revenue data, budget tracking, and financial performance metrics |
| 🏆 **Award Tracking** | Kerala State Awards, National Awards, Filmfare South, IFFK selections |
| 👤 **Actor Filmography** | Complete filmography with roles, co-stars, and career statistics |
| 🎬 **Director Profiles** | Directorial works, signature styles, and collaboration networks |
| ⭐ **User Ratings** | Community ratings with review aggregation from multiple sources |
| 📋 **Watchlist** | Personal watchlists with recommendation engine |
| 📄 **Pagination & Filtering** | Cursor-based pagination with genre, year, and language filters |
| 🔄 **Real-time Updates** | GraphQL subscriptions for live rating updates |

---

## 🛠️ Tech Stack

### Backend
- ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white) **Node.js** - Runtime Environment
- ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) **TypeScript** - Type Safety
- ![Apollo](https://img.shields.io/badge/Apollo-311C87?style=flat-square&logo=apollographql&logoColor=white) **Apollo Server 4** - GraphQL Server
- ![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=flat-square&logo=graphql&logoColor=white) **GraphQL** - Query Language

### Database & Cache
- ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) **MongoDB** - Document Database
- ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white) **Mongoose** - ODM
- ![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white) **Redis** - Caching Layer

### DevOps
- ![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white) **Docker** - Containerization
- ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white) **GitHub Actions** - CI/CD

---

## 📐 Database Schema

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│     Movie       │     │      Actor       │     │    Director     │
├─────────────────┤     ├──────────────────┤     ├─────────────────┤
│ _id             │     │ _id              │     │ _id             │
│ title           │◄───►│ name             │     │ name            │
│ titleMalayalam  │     │ nameMalayalam    │     │ nameMalayalam   │
│ year            │     │ birthYear        │     │ birthYear       │
│ genre[]         │     │ birthPlace       │     │ debutFilm       │
│ director        │────►│ debutFilm        │     │ awards[]        │
│ cast[]          │     │ awards[]         │     │ filmography[]   │
│ budget          │     │ filmography[]    │     │ signatureStyle  │
│ boxOffice       │     │ rating           │     └─────────────────┘
│ rating          │     └──────────────────┘
│ awards[]        │     ┌──────────────────┐
│ language        │     │      Award       │
│ synopsis        │     ├──────────────────┤
└─────────────────┘     │ _id              │
                        │ name             │
                        │ category         │
                        │ year             │
                        │ winner           │
                        │ film             │
                        └──────────────────┘
```

---

## 🎯 GraphQL Playground

### Query: Get a Movie with Cast

```graphql
query {
  movie(title: "Drishyam") {
    title
    titleMalayalam
    year
    director {
      name
    }
    cast {
      actor {
        name
      }
      role
    }
    rating
    boxOffice {
      budget
      worldwide
    }
    awards {
      name
      category
      year
    }
  }
}
```

### Query: Search Actor Filmography

```graphql
query {
  actor(name: "Fahadh Faasil") {
    name
    nameMalayalam
    birthPlace
    filmography(limit: 10, sortBy: YEAR_DESC) {
      movie {
        title
        year
        rating
      }
      role
    }
    awards {
      name
      category
    }
    stats {
      totalMovies
      averageRating
      highestRated
    }
  }
}
```

### Query: Top Rated Movies by Genre

```graphql
query {
  movies(
    filter: { genre: THRILLER, yearRange: { from: 2015, to: 2024 } }
    sort: { field: RATING, order: DESC }
    pagination: { first: 10 }
  ) {
    edges {
      node {
        title
        year
        rating
        director {
          name
        }
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
    totalCount
  }
}
```

### Mutation: Add to Watchlist

```graphql
mutation {
  addToWatchlist(movieId: "64a1b2c3d4e5f6789") {
    success
    watchlist {
      movies {
        title
        year
      }
      totalItems
    }
  }
}
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB 6+
- Redis 7+
- Docker (optional)

### Quick Start with Docker

```bash
# Clone the repository
git clone https://github.com/razinahmed/mollywood-cinema-api.git
cd mollywood-cinema-api

# Start all services
docker-compose up -d

# Seed the database with movie data
npm run seed

# Open GraphQL Playground
open http://localhost:4000/graphql
```

### Manual Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start MongoDB and Redis (ensure they're running)

# Seed the database
npm run seed

# Start development server
npm run dev
```

---

## 📡 API Documentation

### Queries

| Query | Description | Arguments |
|-------|-------------|-----------|
| `movie` | Get a single movie | `id`, `title` |
| `movies` | List movies with filters | `filter`, `sort`, `pagination` |
| `actor` | Get actor profile | `id`, `name` |
| `actors` | List actors | `filter`, `sort`, `pagination` |
| `director` | Get director profile | `id`, `name` |
| `directors` | List directors | `filter`, `pagination` |
| `search` | Full-text search | `query`, `type` |
| `awards` | Browse awards | `year`, `category` |
| `topRated` | Top rated movies | `limit`, `genre` |
| `boxOfficeHits` | Highest grossing | `limit`, `year` |

### Mutations

| Mutation | Description |
|----------|-------------|
| `addMovie` | Add a new movie entry |
| `updateMovie` | Update movie details |
| `addRating` | Submit a user rating |
| `addToWatchlist` | Add movie to watchlist |
| `removeFromWatchlist` | Remove from watchlist |

---

## 🗂️ Project Structure

```
mollywood-cinema-api/
├── src/
│   ├── index.ts                 # Apollo Server entry point
│   ├── schema/
│   │   ├── typeDefs/
│   │   │   ├── index.ts         # Merged type definitions
│   │   │   ├── movie.graphql.ts # Movie types & queries
│   │   │   ├── actor.graphql.ts # Actor types & queries
│   │   │   ├── director.graphql.ts
│   │   │   └── award.graphql.ts
│   │   └── resolvers/
│   │       ├── index.ts         # Merged resolvers
│   │       ├── movieResolver.ts
│   │       ├── actorResolver.ts
│   │       └── directorResolver.ts
│   ├── models/
│   │   ├── Movie.ts             # Mongoose Movie model
│   │   ├── Actor.ts             # Mongoose Actor model
│   │   ├── Director.ts          # Mongoose Director model
│   │   └── Award.ts             # Mongoose Award model
│   ├── services/
│   │   ├── movieService.ts      # Movie business logic
│   │   ├── actorService.ts      # Actor business logic
│   │   └── searchService.ts     # Full-text search
│   ├── utils/
│   │   ├── database.ts          # MongoDB connection
│   │   ├── cache.ts             # Redis caching
│   │   └── seed.ts              # Database seeder
│   └── data/
│       ├── movies.json          # 30+ Malayalam movies
│       ├── actors.json          # 20+ Malayalam actors
│       └── directors.json       # 15+ directors
├── tests/
│   ├── movie.test.ts
│   └── actor.test.ts
├── docker-compose.yml
├── Dockerfile
├── package.json
├── tsconfig.json
└── .github/workflows/ci.yml
```

---

## 🎪 Featured Data

### Movies Included
> Drishyam • Bangalore Days • Premam • Kumbalangi Nights • Jallikattu • The Great Indian Kitchen • Virus • Uyare • Lucifer • Maheshinte Prathikaaram • Charlie • Ustad Hotel • Trance • Minnal Murali • Joji • Nayattu • Hridayam • RDX • Manjummel Boys • Aavesham • Vazhakku En Muthuraman • Romancham • 2018 • Kaathal: The Core • Bramayugam • Aadujeevitham

### Actors Featured
> Mohanlal • Mammootty • Fahadh Faasil • Dulquer Salmaan • Prithviraj Sukumaran • Tovino Thomas • Nivin Pauly • Manju Warrier • Parvathy Thiruvothu • Suraj Venjaramoodu • Kunchacko Boban • Asif Ali • Soubin Shahir • Nazriya Nazim • Anna Ben

### Directors Featured
> Lijo Jose Pellissery • Dileesh Pothan • Jeethu Joseph • Aashiq Abu • Anjali Menon • Basil Joseph • Mahesh Narayanan • Madhu C. Narayanan • Rajeev Ravi • Vysakh • Jude Anthany Joseph

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/add-new-movies`)
3. Commit your changes (`git commit -m 'Add new movie entries'`)
4. Push to the branch (`git push origin feature/add-new-movies`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ for Malayalam Cinema**

*From the land of Mohanlal and Mammootty* 🎬

[⬆ Back to Top](#-mollywood-cinema-api)

</div>
