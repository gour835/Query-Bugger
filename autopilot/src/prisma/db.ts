import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

let databaseUrl = process.env['DATABASE_URL'];

if(!databaseUrl || databaseUrl == ''){
  databaseUrl = "postgresql://postgres:gouransh835@localhost:5432/query-bugger?sslmode=disable"
}
export const db = postgres({
  contract,
  url: databaseUrl!,
});
