process.env.DATABASE_URL = "postgresql://neondb_owner:npg_cn0gmvUr2dXp@ep-morning-feather-ahaoauee-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";
const { PrismaClient } = require('@prisma/client');
try {
  const prisma = new PrismaClient();
  console.log("Success without arguments!");
} catch (e) {
  console.log("Failed:", e.message);
}
