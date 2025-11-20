import { OurStory } from "./story.model.js";

// 1. Create OurStory
const createOurStoryIntoDb = async (payload) => {
  const { storyTitle, storyDes, storyYear, storyImage } = payload;
  console.log('ourStory service', payload);

  const result = await OurStory.create({
    storyTitle,
    storyDes,
    storyYear,
    storyImage,
  });

  return result;
};

// 2. Get all OurStories
const getOurStoryFromDb = async () => {
  const result = await OurStory.find();
  return result;
};

// 3. Get single OurStory
const getSingleOurStoryFromDb = async (id) => {
  const result = await OurStory.findById(id);
  return result;
};

// 4. Update OurStory
const updateOurStoryFromDb = async (id, payload) => {
  const result = await OurStory.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// 5. Delete OurStory from db
const deleteOurStoryFromDb = async (id) => {
  const result = await OurStory.findByIdAndDelete(id);
  return result;
};

export const OurStoryService = {
  createOurStoryIntoDb,
  getOurStoryFromDb,
  getSingleOurStoryFromDb,
  updateOurStoryFromDb,
  deleteOurStoryFromDb,
};