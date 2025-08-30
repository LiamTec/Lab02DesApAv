let students = [
    {
        id: 1,
        name: "Juan Pérez",
        grade: 20,
        age: 23,
        email: "juan.perez@ejemplo.com",
        phone: "+51 987654321",
        enrollmentNumber: "2025001",
        course: "Diseño y Desarrollo de Software C24",
        year: 3,
        subjects: ["Algoritmos", "Bases de Datos", "Redes"],
        gpa: 3.8,
        status: "Activo",
        admissionDate: "2022-03-01"
    },
    {
        id: 2,
        name: "Ana Torres",
        grade: 18,
        age: 22,
        email: "ana.torres@ejemplo.com",
        phone: "+51 987654322",
        enrollmentNumber: "2025002",
        course: "Ingeniería de Sistemas",
        year: 2,
        subjects: ["Matemática", "Programación"],
        gpa: 3.5,
        status: "Activo",
        admissionDate: "2022-04-01"
    }
]

function getAll() {
    return students;
}

function create(student) {
    student.id = students.length > 0 ? students[students.length - 1].id + 1 : 1;
    // Asegura que todos los campos existan
    const defaultStudent = {
        name: "",
        grade: 0,
        age: null,
        email: "",
        phone: "",
        enrollmentNumber: "",
        course: "",
        year: null,
        subjects: [],
        gpa: null,
        status: "",
        admissionDate: ""
    };
    const newStudent = { ...defaultStudent, ...student, id: student.id };
    students.push(newStudent);
    return newStudent;
}

function getById(id) {
    return students.find(student => student.id === parseInt(id));
}

function update(id, updateData) {
    const index = students.findIndex(student => student.id === parseInt(id));
    if (index !== -1) {
        students[index] = { ...students[index], ...updateData };
        return students[index];
    }
    return null;
}

function remove(id) {
    const index = students.findIndex(student => student.id === parseInt(id));
    if (index !== -1) {
        return students.splice(index, 1)[0];
    }
    return null;
}
module.exports = { getAll, getById, create, update, remove };