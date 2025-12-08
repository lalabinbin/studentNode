import * as projectService from "../services/projectService.js";
import { successResponse, errorResponse } from "../untils/response.js";

export const create = async (req, res) => {
  try {
    // req.body cần có: name, description, owner (là ID của user)
    const newProject = await projectService.createProject(
      req.body,
      req.user.id
    );
    return successResponse(res, "Tạo dự án thành công", newProject, 201);
  } catch (err) {
    return errorResponse(res, "Lỗi tạo dự án", 500, err.message);
  }
};

export const getAll = async (req, res) => {
  try {
    const projects = await projectService.getAllProjects(
      req.user.id, // ID người đang thao tác
      req.user.role // Role người đang thao tác
    );
    return successResponse(res, "Lấy danh sách dự án thành công", projects);
  } catch (err) {
    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
};

export const getDetail = async (req, res) => {
  try {
    const project = await projectService.getProjectById(
      req.params.id,
      req.user.id, // ID người đang thao tác
      req.user.role // Role người đang thao tác
    );
    if (!project)
      return errorResponse(
        res,
        "Không tìm thấy dự án",
        404,
        "PROJECT_NOT_FOUND"
      );
    return successResponse(res, "Lấy chi tiết thành công", project);
  } catch (err) {
    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
};

export const update = async (req, res) => {
  try {
    const updated = await projectService.updateProject(
      req.params.id,
      req.body,
      req.user.id, // ID người đang thao tác
      req.user.role // Role người đang thao tác
    );
    return successResponse(res, "Cập nhật thành công", updated);
  } catch (err) {
    if (err.message === "FORBIDDEN")
      return errorResponse(
        res,
        "Bạn không có quyền sửa dự án này",
        403,
        "FORBIDDEN"
      );
    if (err.message === "PROJECT_NOT_FOUND")
      return errorResponse(res, "Không tìm thấy", 404);
    return errorResponse(res, "Lỗi server", 500, err.message);
  }
};

export const remove = async (req, res) => {
  try {
    await projectService.deleteProject(
      req.params.id,
      req.user.id,
      req.user.role
    ); // ID người đang thao tác
    return successResponse(res, "Xoa dự án thanh cong");
  } catch (err) {
    if (err.message === "PROJECT_NOT_FOUND") {
      return errorResponse(res, "Khong tim thay du an", 404);
    }
    return errorResponse(res, "Loi he thong", 500, err.message);
  }
};
