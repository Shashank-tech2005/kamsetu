const prisma = require("../config/prisma");
const { workerProfileSchema } = require("../validations/worker.validation");

const createWorkerProfile = async (req, res) => {
  try {
    const data = workerProfileSchema.parse(req.body);

    const existingProfile = await prisma.workerProfile.findUnique({
      where: {
        userId: req.user.id,
      },
    });

    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: "Worker profile already exists",
      });
    }

    const profile = await prisma.workerProfile.create({
      data: {
        userId: req.user.id,
        ...data,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Worker profile created successfully",
      profile,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createWorkerProfile,
};