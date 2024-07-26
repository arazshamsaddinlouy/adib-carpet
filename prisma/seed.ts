const { PrismaClient } = require("@prisma/client");

const bcrypt = require("bcrypt");
const prisma = new PrismaClient();
async function main() {
  await prisma.user.upsert({
    where: { email: "rozhinadmin@gmail.com" },
    update: {},
    create: {
      id: "1",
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
