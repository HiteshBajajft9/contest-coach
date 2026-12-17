import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";

config({ path: ".env.local" });

const sql = neon(process.env.DATABASE_URL!);

export const db = drizzle(sql); //drizzle orm instance mei neon sql ko wrap kiya jisse hum apne database ke saath interact kar sakein bina sql queries likhe.