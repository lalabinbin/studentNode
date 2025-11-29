import Student from "../models/studentModel.js";

export const getAllStudents = async () => {
  const students = await Student.find().exec();
  return students;
};

export const getStudentById = async (studentId) => {
  const student = await Student.findById(studentId).exec();
  return student;
};

export const createStudent = async (studentData) => {
  const student = await Student.create(studentData);
  return student;
};

export const updateStudent = async (studentId, updateData) => {
  const student = await Student.findByIdAndUpdate(studentId, updateData, {
    new: true,
  }).exec();
  return student;
};

export const deleteStudent = async (studentId) => {
  await Student.findByIdAndDelete(studentId).exec();
};
