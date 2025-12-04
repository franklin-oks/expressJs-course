const allStudents = (req, res) => {
  res.send("ALL students");
};

const addStudent = (req, res) => {
  res.send("Add students");
};
const updateStudent = (req, res) => {
  res.send("Update students");
};
const deleteStudent = (req, res) => {
  res.send("Delete students");
};

export { allStudents, addStudent, updateStudent, deleteStudent };
