const { PrismaClient } = require("@prisma/client");

const bcrypt = require("bcrypt");
const prisma = new PrismaClient();
async function main() {
  const alice = await prisma.admin.upsert({
    where: { email: "rozhinadmin@gmail.com" },
    update: {},
    create: {
      email: "rozhinadmin@gmail.com",
      name: "rozhin",
      password: bcrypt.hashSync("rozhinadmin", 10),
    },
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
