# Teszt Readme

# DB inicializáció fejlesztéshez

## Docker konténer indítása
```docker run```
## Database létrehozása
```docker exec -it devboard-db psql -U postgres -c "CREATE DATABASE devboard;"```
## Schema file-t futtató kód
```docker exec -i devboard-db psql -U postgres -d devboard < db/schema.sql```
## Seed file-t futtató kód
```docker exec -i devboard-db psql -U postgres -d devboard < db/seed.sql```