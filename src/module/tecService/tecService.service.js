import { TechService } from './tecService.model.js';

// 1.Create Blog (Strict Rule)
const createTechServiceIntoDb = async (payload) => {
  const { tittle, logo } = payload;
  console.log(' blog service', payload);

  const result = await TechService.create({
    tittle,
    logo,
  });

  return result;
};
//

//2. get all hero
const getTechServiceFromDb = async () => {
  const result = await TechService.find();
  return result;
};

// 3.Get single blog (with People info)
// const getSingleHeroFromDb = async (id) => {
//   const result = await Hero.findById(id);
//   return result;
// };

//4. update hero

const updateTechServiceFromDb = async (id, payload) => {
  const result = await TechService.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

//5. delete hero from db

const deleteTechSericeFromDb = async (id) => {
  const result = await TechService.findByIdAndDelete(id);
  return result;
};

export const TechService1 = {
 createTechServiceIntoDb,
  getTechServiceFromDb,
  
 updateTechServiceFromDb,
  deleteTechSericeFromDb,
};
