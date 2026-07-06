#!/bin/sh
set -e

echo "Waiting for PostgreSQL..."
until nc -z "$DB_HOST" 5432; do
  sleep 1
done
echo "PostgreSQL is ready"

echo "Running migrations..."
npx prisma migrate deploy

echo "Seeding database..."
npx tsx prisma/seeds/seed.ts

echo "Starting server..."
node dist/index.js
