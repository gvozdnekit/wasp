

I using Node version v24.8.0


## To start kafka
```bash
docker compose -f ./docker-compose.dev.yaml up  
```

## To run dev
```bash
npx tsx server.ts
```

## To run producer 
```bash
npx tsx ./src/server/kafka/producer.ts
```