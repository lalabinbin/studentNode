import Project from "../models/projectModel.js";

// 1. Tạo Project mới
export const createProject = async (data, userId) => {
  return await Project.create({ ...data, owner: userId });
};

// 2. Lấy tất cả Project (Kèm thông tin người tạo)
export const getAllProjects = async (userId, userRole) => {
  // .populate('owner') => Sẽ thay thế ID bằng thông tin user tương ứng
  // 'name email' => Chỉ lấy trường name và email của user đó (bỏ qua password, age...)
  if (userRole === "admin") {
    return await Project.find().populate("owner", "name email");
  }
  return await Project.find({ owner: userId });
};

// 3. Lấy chi tiết Project
export const getMyProjects = async (userId, userRole) => {
  if (userRole === "admin") {
    return await Project.find().populate("owner", "name email");
  }
  // Nếu là user thường, chỉ lấy project của mình
  return await Project.find({ owner: userId });
};

// 4. Update & Delete (Giống User)
export const updateProject = async (projectId, data, userId, userRole) => {
  const project = await Project.findById(projectId);

  if (!project) throw new Error("PROJECT_NOT_FOUND");

  // CHECK QUYỀN SỞ HỮU:
  // Nếu người sửa KHÔNG PHẢI chủ sở hữu VÀ cũng KHÔNG PHẢI admin
  if (project.owner.toString() !== userId && userRole !== "admin") {
    throw new Error("FORBIDDEN"); // Không có quyền
  }

  // Nếu qua được bước trên nghĩa là có quyền
  const updatedProject = await Project.findByIdAndUpdate(projectId, data, {
    new: true,
  });
  return updatedProject;
};

export const deleteProject = async (projectId, userId, userRole) => {
  const project = await Project.findById(projectId);
  if (!project) throw new Error("PROJECT_NOT_FOUND");

  // if (project.owner.toString() !== userId && userRole !== "admin") {
  //   throw new Error("FORBIDDEN");
  // }

  return await Project.findByIdAndDelete(projectId);
};

export const getProjectById = async (projectId, userId, userRole) => {
  const project = await Project.findById(projectId).populate(
    "owner",
    "name email"
  );
  if (!project) throw new Error("PROJECT_NOT_FOUND");
  if (userRole === "admin") return project;
  if (project.owner.toString() !== userId && userRole !== "admin") {
    throw new Error("FORBIDDEN");
  }
  return project;
};
