import * as dotenv from 'dotenv'
dotenv.config()
import {defineConfig} from 'drizzle-kit'

export default defineConfig({
   schema : './src/databse/schema.ts',
   out: './drizzle',
   dialect : "postgresql",
   dbCredentials:{
    url:process.env.Database_url!,
   },
})