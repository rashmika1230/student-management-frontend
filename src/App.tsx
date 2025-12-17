import { useEffect, useState } from "react";
import type { Student } from "..//src/types/Student";
import { getStudents, createStudent, updateStudent, deleteStudent } from "./services/studentService";

function App() {
  // State for storing the list of students
  const [students, setStudents] = useState<Student[]>([]);
  
  // State for the form inputs
  const [form, setForm] = useState<Student>({
    firstName: "",
    lastName: "",
    email: "",
    age: 18,
    major: "",
    enrollmentDate: new Date().toISOString().split('T')[0] // Today's date YYYY-MM-DD
  });

  // State to track if we are editing (vs creating)
  const [editingId, setEditingId] = useState<number | null>(null);

  // Load students when the page opens
  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      console.error(error);
      alert("Error loading students. Is the Spring Boot backend running?");
    }
  };

  // Handle Form Input Changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "age" ? Number(value) : value });
  };

  // Handle Submit (Create or Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Stop page reload
    try {
      if (editingId) {
        await updateStudent(editingId, form);
      } else {
        await createStudent(form);
      }
      // Reset form and reload list
      setForm({ firstName: "", lastName: "", email: "", age: 18, major: "", enrollmentDate: "" });
      setEditingId(null);
      loadStudents();
    } catch (error) {
      console.error(error);
      alert("Operation failed");
    }
  };

  // Handle Delete
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return;
    try {
      await deleteStudent(id);
      loadStudents();
    } catch (error) {
      console.error(error);
      alert("Failed to delete");
    }
  };

  // Populate form for editing
  const handleEdit = (student: Student) => {
    setEditingId(student.id!);
    setForm(student);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">Student Management System</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* --- LEFT SIDE: FORM --- */}
          <div className="bg-white p-6 rounded-lg shadow-md h-fit">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? "Edit Student" : "Add New Student"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">First Name</label>
                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} className="w-full border p-2 rounded" required />
              </div>
              <div>
                <label className="block text-sm font-medium">Last Name</label>
                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} className="w-full border p-2 rounded" required />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full border p-2 rounded" required />
              </div>
              <div>
                <label className="block text-sm font-medium">Age</label>
                <input type="number" name="age" value={form.age} onChange={handleChange} className="w-full border p-2 rounded" required />
              </div>
              <div>
                <label className="block text-sm font-medium">Major</label>
                <input type="text" name="major" value={form.major} onChange={handleChange} className="w-full border p-2 rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium">Enrollment Date</label>
                <input type="date" name="enrollmentDate" value={form.enrollmentDate} onChange={handleChange} className="w-full border p-2 rounded" />
              </div>

              <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition">
                {editingId ? "Update Student" : "Add Student"}
              </button>
              
              {editingId && (
                <button 
                  type="button" 
                  onClick={() => { setEditingId(null); setForm({ firstName: "", lastName: "", email: "", age: 18, major: "", enrollmentDate: "" }); }}
                  className="w-full bg-gray-400 text-white p-2 rounded mt-2 hover:bg-gray-500"
                >
                  Cancel
                </button>
              )}
            </form>
          </div>

          {/* --- RIGHT SIDE: LIST --- */}
          <div className="md:col-span-2 bg-white p-6 rounded-lg shadow-md overflow-x-auto">
            <h2 className="text-xl font-semibold mb-4">Student List</h2>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Age</th>
                  <th className="p-3">Major</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-4 text-center text-gray-500">No students found.</td>
                  </tr>
                ) : (
                  students.map((student) => (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{student.firstName} {student.lastName}</td>
                      <td className="p-3">{student.email}</td>
                      <td className="p-3">{student.age}</td>
                      <td className="p-3">{student.major || "-"}</td>
                      <td className="p-3 text-center space-x-2">
                        <button 
                          onClick={() => handleEdit(student)}
                          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 text-sm"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(student.id!)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;