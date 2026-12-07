# Teszt Readme

# DB inicializáció fejlesztéshez

docker exec -i devboard-db psql -U postgres -d devboard < db/schema.sql
docker exec -i devboard-db psql -U postgres -d devboard < db/seed.sql