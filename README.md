dev: docker-compose --env-file .env.dev up --build
prod: docker-compose -f docker-compose.yml -f docker-compose.prod.yml --env-file .env.prod up -d --build
docker-compose down
docker-compose logs -f server

The reason we have env file here only for demo how we can use .env file.
Due to using .env file, when run docker-compose down, it will warn because we don't special the env file, but it will still remove the containers.