import XLSX from "xlsx";
import fs from "fs";

const filePath = "./students.xlsx";

// Create Excel file if not exists
if (!fs.existsSync(filePath)) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet([]);
  XLSX.utils.book_append_sheet(wb, ws, "Students");
  XLSX.writeFile(wb, filePath);
}

export const registerStudent = (req, res) => {
  const { name, email, phone, course, branch, gender, address } = req.body;

  try {
    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets["Students"];
    const students = XLSX.utils.sheet_to_json(worksheet);

    // Add new student record
    students.push({
      name,
      email,
      phone,
      course,
      branch,
      gender,
      address,
      date: new Date().toLocaleString(),
    });

    const newSheet = XLSX.utils.json_to_sheet(students);
    workbook.Sheets["Students"] = newSheet;
    XLSX.writeFile(workbook, filePath);

    res.json({ message: "🎓 Student Registered Successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving student data" });
  }
};
