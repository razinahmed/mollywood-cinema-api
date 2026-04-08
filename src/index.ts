import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema/typeDefs';
import { resolvers } from './schema/resolvers';
import { connectDatabase } from './utils/database';
import { initCache } from './utils/cache';
import dotenv from 'dotenv';

dotenv.config();

async function startServer(): Promise<void> {
  // Connect to MongoDB
  await connectDatabase();

  // Initialize Redis cache
  await initCache();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: Number(process.env.PORT) || 4000 },
  });

  console.log(`🎬 Mollywood Cinema API ready at ${url}`);
  console.log(`📊 GraphQL Playground available at ${url}`);
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
