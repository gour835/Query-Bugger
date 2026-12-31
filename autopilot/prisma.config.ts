import 'dotenv/config';
import { defineConfig as ormConfig } from '@prisma/orm-postgres/config';
import { definePrismaConfig } from 'prisma/config';

let databaseUrl= process.env['DATABASE_URL'];

if(!databaseUrl || databaseUrl == ''){
  databaseUrl = "postgresql://postgres:gouransh835@localhost:5432/query-bugger?sslmode=disable"
}
export default definePrismaConfig({
  orm: ormConfig({
    contract: "./src/prisma/contract.prisma",
    db: {
      connection: databaseUrl!,
    },
  }),
});
