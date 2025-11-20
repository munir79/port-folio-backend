import { MissionVission } from "./mission.model.js";

// 1. Create MissionVission
const createMissionVissionIntoDb = async (payload) => {
  const { header, Des, Image } = payload;
  console.log('missionVission service', payload);

  const result = await MissionVission.create({
    header,
    Des,
    Image,
  });

  return result;
};

// 2. Get all MissionVissions
const getMissionVissionFromDb = async () => {
  const result = await MissionVission.find();
  return result;
};

// 3. Get single MissionVission
const getSingleMissionVissionFromDb = async (id) => {
  const result = await MissionVission.findById(id);
  return result;
};

// 4. Update MissionVission
const updateMissionVissionFromDb = async (id, payload) => {
  const result = await MissionVission.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  return result;
};

// 5. Delete MissionVission from db
const deleteMissionVissionFromDb = async (id) => {
  const result = await MissionVission.findByIdAndDelete(id);
  return result;
};

export const MissionVissionService = {
  createMissionVissionIntoDb,
  getMissionVissionFromDb,
  getSingleMissionVissionFromDb,
  updateMissionVissionFromDb,
  deleteMissionVissionFromDb,
};