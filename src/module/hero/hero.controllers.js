import { HeroService } from "./hero.service.js";

const CreateOrUpdateHeroControllers = async (req, res, next) => {
  try {
    // Accept tittle from req.body
    const tittle = req.body.tittle || req.body.title; 
    // Accept image from multer
    const image = req.file ? `/uploads/images/${req.file.filename}` : null;

    // Validate input
    if (!tittle) {
      return res
        .status(400)
        .json({ success: false, message: 'tittle is required' });
    }

    if (!image) {
      return res
        .status(400)
        .json({ success: false, message: 'image is required' });
    }

    const result = await HeroService.createOrUpdateHeroInfoInDb({ tittle, image });

    res.status(200).json({
      success: true,
      message: 'Hero data create/update successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

const GetHeroDataControllers = async (req, res, next) => {
  try {
    const result = await HeroService.getHeroDataFromDb();
    res.status(200).json({
      success: true,
      message: 'Hero data fetched successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

const DeleteHeroControllers = async (req, res, next) => {
  try {
    const result = await HeroService.deleteHeroDataFromDb();
    res.status(200).json({
      success: true,
      message: 'Hero data deleted successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const HeroControllers = {
  CreateOrUpdateHeroControllers,
  GetHeroDataControllers,
  DeleteHeroControllers,
};
