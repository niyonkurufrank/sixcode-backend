const prisma = require("../config/prisma");

const withAuthor = {
  author: {
    select: { id: true, name: true }
  }
};

async function getAll(search) {
  if (search) {
    return await prisma.blog.findMany({
      where: {
        title: {
          contains: search,
          mode: "insensitive"
        }
      },
      orderBy: { created_at: "desc" },
      include: withAuthor
    });
  }

  return await prisma.blog.findMany({
    orderBy: { created_at: "desc" },
    include: withAuthor
  });
}

async function findById(id) {
  const blogId = Number(id);
  if (!Number.isInteger(blogId)) return null;

  return await prisma.blog.findUnique({
    where: { id: blogId },
    include: withAuthor
  });
}

async function create({ title, description, image_url, author_id }) {
  return await prisma.blog.create({
    data: { title, description, image_url, author_id },
    include: withAuthor
  });
}

async function update(id, title, description, image_url) {
  const blogId = Number(id);
  if (!Number.isInteger(blogId)) return null;

  try {
    return await prisma.blog.update({
      where: { id: blogId },
      data: { title, description, image_url },
      include: withAuthor
    });
  } catch (error) {
    if (error.code === "P2025") return null;
    throw error;
  }
}

async function remove(id) {
  const blogId = Number(id);
  if (!Number.isInteger(blogId)) return null;

  try {
    return await prisma.blog.delete({
      where: { id: blogId }
    });
  } catch (error) {
    if (error.code === "P2025") return null;
    throw error;
  }
}

module.exports = { getAll, findById, create, update, remove };