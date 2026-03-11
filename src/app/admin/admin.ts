import { Component, signal } from '@angular/core'
import { StudentService } from '../services/student'
import { Student } from '../models/student'
import { Router } from '@angular/router'
import { AuthService } from '../services/auth'

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class AdminComponent {

  students = signal<Student[]>([])

constructor(
private studentService:StudentService,
private authService: AuthService,
private router:Router
){}

logout() {
  this.authService.logout()
  this.router.navigate(['/login'])
}

ngOnInit(){
this.loadStudents()
}

  loadStudents(){
    this.studentService.getStudents()
    .subscribe(data=>{
      console.log('Data received from backend:', data);
      this.students.set(data)
    })
  }

deleteStudent(regNo:number){

this.studentService.deleteStudent(regNo)
.subscribe(()=>{
this.loadStudents()
})

}

editStudent(student:Student){

this.studentService.setStudent(student)

this.router.navigate(['/student-form'])

}

}