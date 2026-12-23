const prisma = require("../config/prisma");

const publicFields = {
  id: true,
  name: true,
  email: true,
  created_at: true
};

async function findByEmail(email) {
  return prisma.user.findUnique({
    where: { email }
  });
}

async function findById(id) {
  return prisma.user.findUnique({
    where: { id: Number(id) },
    select: publicFields
  });
}

async function create({ name, email, password }) {
  return prisma.user.create({
    data: { name, email, password },
    select: publicFields
  });
}

module.exports = { findByEmail, findById, create };
