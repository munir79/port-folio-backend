import { MissionVissionService } from "./mission.service.js";

// Create MissionVission Controller
const createMissionVissionController = async (req, res, next) => {
  try {
    const { header, Des } = req.body;
    const Image = req.file ? `/uploads/images/${req.file.filename}` : null;

    const result = await MissionVissionService.createMissionVissionIntoDb({
      header,
      Des,
      Image,
    });

    console.log('from controllers', result);

    res.status(201).json({
      success: true,
      message: 'MissionVission created successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get All MissionVissions Controller
const getAllMissionVissionControllers = async (req, res, next) => {
  try {
    const result = await MissionVissionService.getMissionVissionFromDb();

    res.status(200).json({
      success: true,
      message: 'MissionVissions fetched successfully',
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single MissionVission Controller
const getSingleMissionVissionController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await MissionVissionService.getSingleMissionVissionFromDb(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'MissionVission not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'MissionVission fetched successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Update MissionVission Controller
const updateMissionVissionController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { header, Des } = req.body;
    const Image = req.file ? `/uploads/images/${req.file.filename}` : undefined;

    const payLoad = { header, Des };

    if (Image) {
      payLoad.Image = Image;
    }

    const result = await MissionVissionService.updateMissionVissionFromDb(id, payLoad);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'MissionVission not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'MissionVission updated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Delete MissionVission Controller
const deleteMissionVissionControllers = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await MissionVissionService.deleteMissionVissionFromDb(id);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'MissionVission not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'MissionVission deleted successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const MissionVissionControllers = {
  createMissionVissionController,
  getAllMissionVissionControllers,
  getSingleMissionVissionController,
  updateMissionVissionController,
  deleteMissionVissionControllers,
};