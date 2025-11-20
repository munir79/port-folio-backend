import { OurStoryService } from "./story.service.js";

// Create OurStory Controller
const createOurStoryController = async (req, res, next) => {
  try {
    const { storyTitle, storyDes, storyYear } = req.body;
    const storyImage = req.file ? `/uploads/images/${req.file.filename}` : null;

    const result = await OurStoryService.createOurStoryIntoDb({
      storyTitle,
      storyDes,
      storyYear,
      storyImage,
    });

    console.log('from controllers', result);

    res.status(201).json({
      success: true,
      message: 'OurStory created successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get All OurStories Controller
const getAllOurStoryControllers = async (req, res, next) => {
  try {
    const result = await OurStoryService.getOurStoryFromDb();

    res.status(200).json({
      success: true,
      message: 'OurStories fetched successfully',
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single OurStory Controller
const getSingleOurStoryController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await OurStoryService.getSingleOurStoryFromDb(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'OurStory not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'OurStory fetched successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Update OurStory Controller
const updateOurStoryController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { storyTitle, storyDes, storyYear } = req.body;
    const storyImage = req.file ? `/uploads/images/${req.file.filename}` : undefined;

    const payLoad = { storyTitle, storyDes, storyYear };

    if (storyImage) {
      payLoad.storyImage = storyImage;
    }

    const result = await OurStoryService.updateOurStoryFromDb(id, payLoad);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'OurStory not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'OurStory updated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Delete OurStory Controller
const deleteOurStoryControllers = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await OurStoryService.deleteOurStoryFromDb(id);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'OurStory not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'OurStory deleted successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const OurStoryControllers = {
  createOurStoryController,
  getAllOurStoryControllers,
  getSingleOurStoryController,
  updateOurStoryController,
  deleteOurStoryControllers,
};