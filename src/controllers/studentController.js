import * as studentService from "../services/studentService.js";

export const getAllStudents = async (req, res) => {
  try {
    const students = await studentService.getAllStudents();
    res.status(200).json({
      message: "Students retrieved successfully",
      data: students,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createStudent = async (req, res) => {
  try {
    const student = await studentService.createStudent(req.body);
    res.status(201).json({
      message: "Student created successfully",
      data: student,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getDetailStudent = async (req, res) => {
  try {
    const student = await studentService.getStudentById(req.params.studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.status(200).json({
      message: "Student retrieved successfully",
      data: student,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const updatedStudent = await studentService.updateStudent(
      req.params.studentId,
      req.body
    );
    res.status(200).json({
      message: "Student updated successfully",
      data: updatedStudent,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteStudent = async (req, res) => {
  try {
    await studentService.deleteStudent(req.params.studentId);
    res.status(204).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export default {
  getAllStudents,
  createStudent,
  getDetailStudent,
  updateStudent,
  deleteStudent,
};