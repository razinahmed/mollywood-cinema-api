import { connectDatabase, disconnectDatabase } from './database';
import { MovieModel } from '../models/Movie';
import { ActorModel } from '../models/Actor';
import { DirectorModel } from '../models/Director';
import moviesData from '../data/movies.json';
import actorsData from '../data/actors.json';
import directorsData from '../data/directors.json';

async function seed(): Promise<void> {
  console.log('🎬 Seeding Mollywood Cinema Database...\n');

  await connectDatabase();

  // Clear existing data
  await Promise.all([
    MovieModel.deleteMany({}),
    ActorModel.deleteMany({}),
    DirectorModel.deleteMany({}),
  ]);

  console.log('Cleared existing data');

  // Seed directors
  const directors = await DirectorModel.insertMany(directorsData);
  console.log(`✅ Seeded ${directors.length} directors`);

  // Seed actors
  const actors = await ActorModel.insertMany(actorsData);
  console.log(`✅ Seeded ${actors.length} actors`);

  // Seed movies
  const movies = await MovieModel.insertMany(moviesData);
  console.log(`✅ Seeded ${movies.length} movies`);

  console.log('\n🎉 Database seeded successfully!');
  console.log(`   Directors: ${directors.length}`);
  console.log(`   Actors: ${actors.length}`);
  console.log(`   Movies: ${movies.length}`);

  await disconnectDatabase();
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
