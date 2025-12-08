import * as authService from "../services/authService.js";
import { successResponse, errorResponse } from "../untils/response.js";

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

export const register = async (req, res) => {
  try {
    const result = await authService.registerUser(req.body);
    return successResponse(res, "Đăng ký thành công", result, 201);
  } catch (err) {
    if (err.message === "EMAIL_EXIST") {
      return errorResponse(res, "Email đã tồn tại", 400, "EMAIL_EXIST");
    }
    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
};

export const login = async (req, res) => {
  try {
    const { tokens, user } = await authService.loginUser(req.body);
    res.cookie("refreshToken", tokens.refreshToken, COOKIE_OPTIONS);
    return successResponse(res, "Đăng nhập thành công", {
      accessToken: tokens.accessToken,
      user,
    });
  } catch (err) {
    if (err.message === "INVALID_CREDENTIALS") {
      return errorResponse(
        res,
        "Email hoặc mật khẩu không đúng",
        400,
        "INVALID_CREDENTIALS"
      );
    }

    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
};

export const refresh = async (req, res) => {
  try {
    const refreshTokenFromCookie = req.cookies.refreshToken;

    if (!refreshTokenFromCookie) {
      return errorResponse(
        res,
        "Không có refresh token",
        401,
        "NO_REFRESH_TOKEN"
      );
    }
    const tokens = await authService.refreshTokenProcess(
      refreshTokenFromCookie
    );

    return successResponse(res, "Lấy token mới thành công", {
      accessToken: tokens.accessToken,
    });
  } catch (err) {
    return errorResponse(res, "Refresh token không hợp lệ", 401, err.message);
  }
};

export const getMe = async (req, res) => {
  try {
    const data = await authService.getMe(req.user);
    return successResponse(res, "Lấy thông tin thành công", data);
  } catch (err) {
    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
};

export const logout = async (req, res) => {
  try {
    if (req.user) {
      await authService.logoutUser(req.user.id);
    }

    res.clearCookie("refreshToken");

    return successResponse(res, "Đăng xuất thành công");
  } catch (err) {
    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
};

export const deleteUser = async (req, res) => {
  try {
    if (!req.user)
      return errorResponse(res, "Không có tài khoản", 401, "NO_USER");

    const targetId = req.params.id;

    // ✅ Chỉ admin mới được xóa người khác
    if (req.user.role !== "admin" && req.user.id !== targetId) {
      return errorResponse(res, "Khong co quyen", 403, "FORBIDDEN");
    }

    await authService.deleteUser(targetId);

    return successResponse(res, "Xoa tai khoan thanh cong");
  } catch (err) {
    return errorResponse(res, "Loi he thong", 500, err.message);
  }
};

export const updateUser = async (req, res) => {
  try {
    if (!req.user)
      return errorResponse(res, "Không có tài khoản", 401, "NO_USER");
    const data = await authService.updateUser(
      req.params.id,
      req.user.id,
      req.user.role,
      req.body
    );
    return successResponse(res, "Cap nhat thong tin thanh cong", data);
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

//get all user
export const getAllUser = async (req, res) => {
  try {
    const data = await authService.getAllUser();
    return successResponse(res, "Lấy tất cả người dùng thành công", data);
  } catch (err) {
    return errorResponse(res, "Lỗi hệ thống", 500, err.message);
  }
}
