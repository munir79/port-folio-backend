import { Hero } from "./hero.model.js";

const createOrUpdateHeroInfoInDb = async ({ tittle, image }) => {
  const result = await Hero.findOneAndUpdate(
    {}, // find any existing hero document
    { tittle, image },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  return result;
};

const getHeroDataFromDb = async () => {
  return await Hero.find();
};

const deleteHeroDataFromDb = async () => {
  return await Hero.deleteOne({});
};

export const HeroService = {
  createOrUpdateHeroInfoInDb,
  getHeroDataFromDb,
  deleteHeroDataFromDb,
};
