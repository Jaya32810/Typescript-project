// interface Student {
//   name: string;
//   marks: number;
// }
// interface StudentList {
//   students: Student[];
// }
// let studentData: StudentList = {
//   students: [
//     { name: "Santhosh", marks: 85 },
//     { name: "Ajay", marks: 90 },
//     { name: "Dharithri", marks: 78 }
//   ]
// };
// studentData.students.forEach((s) => {
//   console.log("Name:", s.name, "Marks:", s.marks);
// });
function printPoint(p) {
    console.log("x =", p.x);
    console.log("y =", p.y);
}
var pt1 = { x: 10, y: 20 };
var pt2 = { x: 5, y: 15 };
printPoint(pt1);
printPoint(pt2);
