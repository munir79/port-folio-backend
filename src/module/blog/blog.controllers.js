import { BlogService } from "./blog.service.js";

// Create Blog Controller
const createBlogController = async (req, res, next) => {
  try {
    const { blogTittle, shortDescription, details, tags } = req.body;
    const Image = req.file ? `/uploads/images/${req.file.filename}` : null;

    if (!Image) {
      return res.status(400).json({
        success: false,
        message: 'Image is required',
      });
    }

    const result = await BlogService.createBlogIntoDb({
      blogTittle,
      shortDescription,
      details,
      tags,
      Image,
    });

    console.log('from controllers', result);

    res.status(201).json({
      success: true,
      message: 'Blog created successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Blogs Controller
const getAllBlogControllers = async (req, res, next) => {
  try {
    const result = await BlogService.getBlogFromDb();

    res.status(200).json({
      success: true,
      message: 'Blogs fetched successfully',
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single Blog Controller
const getSingleBlogController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await BlogService.getSingleBlogFromDb(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog fetched successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Update Blog Controller
const updateBlogController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { blogTittle, shortDescription, details, tags } = req.body;
    const Image = req.file ? `/uploads/images/${req.file.filename}` : undefined;

    const payLoad = { blogTittle, shortDescription, details, tags };

    if (Image) {
      payLoad.Image = Image;
    }

    const result = await BlogService.updateBlogFromDb(id, payLoad);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog updated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Blog Controller
const deleteBlogControllers = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await BlogService.deleteBlogFromDb(id);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Blog deleted successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const BlogControllers = {
  createBlogController,
  getAllBlogControllers,
  getSingleBlogController,
  updateBlogController,
  deleteBlogControllers,
};