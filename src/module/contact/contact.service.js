import { Contact } from './contact.model.js';

// 1. Create Contact
const createContactIntoDb = async (payload) => {
  const { contactTitle, contactSubtitle, contactImage, locations, socialMedia, email, phone } = payload;
  console.log('contact service', payload);

  const result = await Contact.create({
    contactTitle,
    contactSubtitle,
    contactImage,
    locations,
    socialMedia,
    email,
    phone,
  });

  return result;
};

// 2. Get all Contacts
const getContactFromDb = async () => {
  const result = await Contact.find();
  return result;
};

// 3. Get single Contact
const getSingleContactFromDb = async (id) => {
  const result = await Contact.findById(id);
  return result;
};

// 4. Update Contact
const updateContactFromDb = async (id, payload) => {
  const result = await Contact.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// 5. Delete Contact from db
const deleteContactFromDb = async (id) => {
  const result = await Contact.findByIdAndDelete(id);
  return result;
};

// 6. Add Location to Contact
const addLocationToContact = async (id, locationData) => {
  const result = await Contact.findByIdAndUpdate(
    id,
    { $push: { locations: locationData } },
    { new: true, runValidators: true }
  );
  return result;
};

// 7. Remove Location from Contact
const removeLocationFromContact = async (id, locationId) => {
  const result = await Contact.findByIdAndUpdate(
    id,
    { $pull: { locations: { _id: locationId } } },
    { new: true }
  );
  return result;
};

// 8. Add Social Media to Contact
const addSocialMediaToContact = async (id, socialMediaData) => {
  const result = await Contact.findByIdAndUpdate(
    id,
    { $push: { socialMedia: socialMediaData } },
    { new: true, runValidators: true }
  );
  return result;
};

// 9. Remove Social Media from Contact
const removeSocialMediaFromContact = async (id, socialMediaId) => {
  const result = await Contact.findByIdAndUpdate(
    id,
    { $pull: { socialMedia: { _id: socialMediaId } } },
    { new: true }
  );
  return result;
};

export const ContactService = {
  createContactIntoDb,
  getContactFromDb,
  getSingleContactFromDb,
  updateContactFromDb,
  deleteContactFromDb,
  addLocationToContact,
  removeLocationFromContact,
  addSocialMediaToContact,
  removeSocialMediaFromContact,
};