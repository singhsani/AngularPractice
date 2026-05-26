// import { Injectable } from '@angular/core';
// import {Employees} from '../models/employee'
// @Injectable({
//   providedIn: 'root',
// })
// export class Employee {

//    private employees: Employees[] = [
//     { id: 1, name: 'Rahul Kumar', department: 'IT', salary: 45000 },
//     { id: 2, name: 'Amit Singh', department: 'HR', salary: 35000 },
//     { id: 3, name: 'Priya Sharma', department: 'Finance', salary: 50000 },
//     { id: 4, name: 'Neha Verma', department: 'Admin', salary: 30000 },
//     { id: 5, name: 'Vikas Gupta', department: 'IT', salary: 60000 }
//   ];

//   getEmployees():Employees[]{
//     return this.employees;
//   }
//   addEmployee(employee: Omit<Employee,'id'>):void{
//     const newEmpl:Employee ={
//       id:this.getNextId(),
//       name:this.employee.name,
//       department:this.employee.department,
//       salary:this.employees.salary
//     }
//   }
//   getNextId() {
//     throw new Error('Method not implemented.');
//   }
  
// }
