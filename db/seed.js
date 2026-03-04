import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  const employees = [{
    name: "Test",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Alex",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Taylor",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Casey",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Morgan",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "John",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Jamie",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Avery",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Quinn",
    birthday: new Date(),
    salary: 75000,
  },{
    name: "Parker",
    birthday: new Date(),
    salary: 75000,
  }
]
for(let i = 0; i < employees.length; i++){
  await createEmployee(employees[i]);
};
}
