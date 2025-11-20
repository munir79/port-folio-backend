// import { BlogService } from "./blog.service.js";

import { TechService1 } from "./tecService.service.js";

// Create Blog Controller
const createTechServiceController = async (req, res, next) => {
  try {
    const { tittle } = req.body;
    const logo = req.file ? `/uploads/images/${req.file.filename}` : null;

    const result = await TechService1.createTechServiceIntoDb({
      tittle,
      logo,
    });

    console.log(' from controllers', result);

    res.status(201).json({
      success: true,
      message: ' Data  created successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Blogs Controller
const getAllTechServiceControllers = async (req, res, next) => {
  try {
    const result = await TechService1.getTechServiceFromDb();

    res.status(200).json({
      success: true,
      message: 'Data fetched successfully',
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};


// update hero controller

const updateTechServiceController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { tittle } = req.body;
    const logo= req.file ? `/uploads/images/${req.file.filename}` : undefined;

    const payLoad = { tittle };

    if (logo) {
      payLoad.logo =logo;
    }

    const result = await TechService1.updateTechServiceFromDb(id, payLoad);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Hero not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Hero updated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

const deleteTechServiceControllers = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await TechService1.deleteTechSericeFromDb(id);
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'data not found',
      });
    }

    res.status(200).json({
      success: true,
      message: ' deleted successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const TechServiceControllers = {
 createTechServiceController,
 getAllTechServiceControllers,
updateTechServiceController,
 deleteTechServiceControllers
};
