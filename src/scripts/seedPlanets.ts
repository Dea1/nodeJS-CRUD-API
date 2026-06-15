import { GraphQLClient, gql } from 'graphql-request';
import { sequelizeReady } from '../db';
import { Planet } from '../models/planet';

const ENDPOINT = 'https://swapi-graphql.netlify.app/graphql';

const client = new GraphQLClient(ENDPOINT, { headers: { 'Content-Type': 'application/json' } });

const QUERY = gql`
  query {
    allPlanets {
      planets {
        name
        population
        terrains
        climates
      }
    }
  }
`;

function normalizeArrayField(value: unknown): string[] | null {
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length === 0) return null;
    return trimmed.split(',').map(s => s.trim()).filter(Boolean);
  }
  return null;
}

async function seed() {
  await sequelizeReady;
  console.log('Fetching planets from GraphQL...');
  const data = await client.request(QUERY);
  const planets = (data?.allPlanets?.planets ?? []);

  for (const p of planets) {
    const name = p.name ?? null;
    if (!name) continue;
    const population = p.population ?? null;
    const terrains = normalizeArrayField(p.terrains);
    const climates = normalizeArrayField(p.climates);

    await Planet.upsert({
      name,
      population,
      terrains,
      climates,
    });
  }

  console.log(`Seeded ${planets.length} planets (upsert attempted).`);
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
