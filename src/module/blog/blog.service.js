import { Blog } from "./blog.model.js";

// 1. Create Blog
const createBlogIntoDb = async (payload) => {
  const { blogTittle, shortDescription, details, tags, Image } = payload;
  console.log('blog service', payload);

  const result = await Blog.create({
    blogTittle,
    shortDescription,
    details,
    tags,
    Image,
  });

  return result;
};

// 2. Get all Blogs
const getBlogFromDb = async () => {
  const result = await Blog.find().sort({ createdAt: -1 });
  return result;
};

// 3. Get single Blog
const getSingleBlogFromDb = async (id) => {
  const result = await Blog.findById(id);
  return result;
};

// 4. Update Blog
const updateBlogFromDb = async (id, payload) => {
  const result = await Blog.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// 5. Delete Blog from db
const deleteBlogFromDb = async (id) => {
  const result = await Blog.findByIdAndDelete(id);
  return result;
};

export const BlogService = {
  createBlogIntoDb,
  getBlogFromDb,
  getSingleBlogFromDb,
  updateBlogFromDb,
  deleteBlogFromDb,
};