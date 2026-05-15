import { factory, primaryKey } from '@mswjs/data';
import { faker } from '@faker-js/faker';

faker.seed(42);

export const db = factory({
  user: {
    id: primaryKey(() => faker.string.uuid()),
    name: () => faker.person.fullName(),
    email: () => faker.internet.email().toLowerCase(),
    role: () => faker.helpers.arrayElement(['admin', 'user'] as const),
    createdAt: () => faker.date.past({ years: 2 }).toISOString(),
  },
  metric: {
    id: primaryKey(() => faker.string.uuid()),
    label: String,
    value: Number,
    delta: Number,
    trend: String,
  },
});

export type DbUser = ReturnType<typeof db.user.create>;
export type DbMetric = ReturnType<typeof db.metric.create>;

function seed() {
  // Deterministic seed users including the demo credentials.
  db.user.create({
    id: '1',
    name: 'Alex Guerrero',
    email: 'admin@example.com',
    role: 'admin',
    createdAt: new Date('2024-01-15').toISOString(),
  });
  db.user.create({
    id: '2',
    name: 'Sam Developer',
    email: 'user@example.com',
    role: 'user',
    createdAt: new Date('2024-03-22').toISOString(),
  });

  for (let i = 0; i < 18; i++) {
    db.user.create();
  }

  const metrics = [
    { label: 'Active modules', value: 4, delta: 1, trend: 'up' },
    { label: 'Test coverage', value: 92, delta: 3, trend: 'up' },
    { label: 'CI runs (7d)', value: 38, delta: -2, trend: 'down' },
    { label: 'Bundle (gzip kB)', value: 104, delta: 0, trend: 'flat' },
  ];
  metrics.forEach((m) => db.metric.create(m));
}

seed();
