const { PrismaClient } = require('@prisma/client');
try {
  const prisma = new PrismaClient({ url: "postgresql://foo" });
  console.log("Success with url");
} catch (e) {
  console.log(e.message);
}
