import { Component } from '@angular/core';
import { FormsModule,NgForm  } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  imports: [FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
    title="employee Details"
    searchText=''
    isTableActive=true
    employee=[
      {id:1,name:"Mohan",address:"21/7 new delhi",department:"IT",salary:10000},
      {id:2,name:"Sohan",address:"21/7 new delhi",department:"IT",salary:10000},
      {id:3,name:"Ram",address:"21/7 new delhi",department:"IT",salary:10000}
    ];
    getfilterEmployee(){
      if(!this.searchText){
        return this.employee
      }
      return this.employee.filter(emp=>
        emp.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        emp.department.toLowerCase().includes(this.searchText.toLowerCase())
      )
    }
    toggleTable(){
      this.isTableActive=!this.isTableActive
    }

    deleteEmployee(id : number){
      this.employee = this.employee.filter(emp=> emp.id !=id);
      return this.employee;
    }

    newEmployee={
      name:'',
      address:'',
      department:'',
      salary:0
    }
    addEmployee(newEmployeeForm:NgForm){
  
      if(newEmployeeForm.invalid){
        return;
      }
      const empl={
        id: this.employee.length+1,
        name: this.newEmployee.name,
        address: this.newEmployee.address,
        department: this.newEmployee.department,
        salary:this.newEmployee.salary
      }
      this.employee.push(empl);

      this.newEmployee = {
      name: '',
      address:'',
      department: '',
      salary: 0
    };

    newEmployeeForm.resetForm();

    }
}
