const { z } = require("zod");

const workerProfileSchema = z.object({
  profilePhoto: z.string().optional(),
  gender: z.string(),
  skills: z.string(),
  experience: z.number(),
  dailyWage: z.number(),
  bio: z.string(),
  address: z.string(),
  city: z.string(),
  state: z.string(),
  pincode: z.string(),
});

module.exports = {
  workerProfileSchema,
};