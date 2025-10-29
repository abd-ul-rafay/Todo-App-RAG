import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

import * as schema from "@/db/schema";

const connectionString = process.env.SUPABASE_DATABASE_URL!;
const client = postgres(connectionString, { max: 15 });
export const db = drizzle(client, { schema });
