import { ContactService } from './contact.service.js';

// Create Contact Controller
const createContactController = async (req, res, next) => {
  try {
    const { contactTitle, contactSubtitle, locations, socialMedia, email, phone } = req.body;
    const contactImage = req.file ? `/uploads/images/${req.file.filename}` : null;

    // Parse JSON arrays if they are sent as strings
    const locationsArray = typeof locations === 'string' ? JSON.parse(locations) : locations || [];
    const socialMediaArray = typeof socialMedia === 'string' ? JSON.parse(socialMedia) : socialMedia || [];

    const result = await ContactService.createContactIntoDb({
      contactTitle,
      contactSubtitle,
      contactImage,
      locations: locationsArray,
      socialMedia: socialMediaArray,
      email,
      phone,
    });

    console.log('from controllers', result);

    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get All Contacts Controller
const getAllContactControllers = async (req, res, next) => {
  try {
    const result = await ContactService.getContactFromDb();

    res.status(200).json({
      success: true,
      message: 'Contacts fetched successfully',
      total: result.length,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Get Single Contact Controller
const getSingleContactController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await ContactService.getSingleContactFromDb(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact fetched successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Update Contact Controller
const updateContactController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { contactTitle, contactSubtitle, locations, socialMedia, email, phone } = req.body;
    const contactImage = req.file ? `/uploads/images/${req.file.filename}` : undefined;

    const payLoad = { contactTitle, contactSubtitle, email, phone };

    if (contactImage) {
      payLoad.contactImage = contactImage;
    }

    if (locations) {
      payLoad.locations = typeof locations === 'string' ? JSON.parse(locations) : locations;
    }

    if (socialMedia) {
      payLoad.socialMedia = typeof socialMedia === 'string' ? JSON.parse(socialMedia) : socialMedia;
    }

    const result = await ContactService.updateContactFromDb(id, payLoad);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact updated successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Delete Contact Controller
const deleteContactControllers = async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await ContactService.deleteContactFromDb(id);
    
    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Add Location to Contact
const addLocationController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const locationData = req.body;

    const result = await ContactService.addLocationToContact(id, locationData);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Location added successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Remove Location from Contact
const removeLocationController = async (req, res, next) => {
  try {
    const { id, locationId } = req.params;

    const result = await ContactService.removeLocationFromContact(id, locationId);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Location removed successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Add Social Media to Contact
const addSocialMediaController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const socialMediaData = req.body;

    const result = await ContactService.addSocialMediaToContact(id, socialMediaData);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Social media added successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

// Remove Social Media from Contact
const removeSocialMediaController = async (req, res, next) => {
  try {
    const { id, socialMediaId } = req.params;

    const result = await ContactService.removeSocialMediaFromContact(id, socialMediaId);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Social media removed successfully',
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const ContactControllers = {
  createContactController,
  getAllContactControllers,
  getSingleContactController,
  updateContactController,
  deleteContactControllers,
  addLocationController,
  removeLocationController,
  addSocialMediaController,
  removeSocialMediaController,
};