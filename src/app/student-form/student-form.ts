import { Component } from '@angular/core'
import { Student } from '../models/student'
import { StudentService } from '../services/student'
import { Router } from '@angular/router'

@Component({
  selector: 'app-student-form',
  standalone: false,
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent {

student:Student = {
regNo:0,
rollNo:0,
name:'',
standard:0,
school:'',
gender:'',
percentage:0
}

isEdit:boolean = false

constructor(
private studentService:StudentService,
private router:Router
){}

ngOnInit(){

let data = this.studentService.getSelectedStudent()

if(data){
this.student = data
this.isEdit = true
}

}

saveStudent(){

if(this.isEdit){

this.studentService.updateStudent(this.student)
.subscribe(()=>{
this.router.navigate(['/admin'])
})

}
else{

this.studentService.addStudent(this.student)
.subscribe(()=>{
this.router.navigate(['/admin'])
})

}

}

}