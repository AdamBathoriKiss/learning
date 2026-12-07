# Teszt Readme

# DB inicializáció fejlesztéshez

## Schema file-t futtató kód
docker exec -i devboard-db psql -U postgres -d devboard < db/schema.sql

## Seed file-t futtató kód
docker exec -i devboard-db psql -U postgres -d devboard < db/seed.sql