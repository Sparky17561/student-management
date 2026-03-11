import { Component, signal } from '@angular/core'
import { StudentService } from '../services/student'
import { Student } from '../models/student'
import { AuthService } from '../services/auth'
import { Router } from '@angular/router'

@Component({
  selector: 'app-staff',
  standalone: false,
  templateUrl: './staff.html',
  styleUrl: './staff.css'
})
export class StaffComponent {

  students = signal<Student[]>([])

  // Search/Filter properties
  schoolSearch: string = ''
  resultFilter: string = ''
  
  // Independent Standard Count properties
  standardSearch: number | null = null
  standardCount: number | null = null

  // Independent Strength Check properties
  strengthGender: string = ''
  strengthStandard: number | null = null
  strengthCount: number | null = null

  // Summary counts
  schoolCount: number | null = null

  constructor(
    private studentService: StudentService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadAll()
  }

  logout() {
    this.authService.logout()
    this.router.navigate(['/login'])
  }

  loadAll() {
    this.studentService.getStudents().subscribe(data => this.students.set(data))
  }

  filterBySchool() {
    if (this.schoolSearch) {
      this.studentService.getStudentsBySchool(this.schoolSearch)
        .subscribe(data => this.students.set(data))

      this.studentService.getSchoolCount(this.schoolSearch)
        .subscribe(count => this.schoolCount = count)
    }
  }

  getStdCount() {
    if (this.standardSearch && this.standardSearch > 0) {
      this.studentService.getStandardCount(this.standardSearch)
        .subscribe(count => this.standardCount = count)
    }
  }

  filterByResult() {
    if (this.resultFilter) {
      const isPass = this.resultFilter === 'true'
      this.studentService.getStudentsByResult(isPass)
        .subscribe(data => this.students.set(data))
    }
  }

  checkStrengthDetail() {
    if (this.strengthGender && this.strengthStandard && this.strengthStandard > 0) {
      this.studentService.getStrength(this.strengthGender, this.strengthStandard)
        .subscribe(count => this.strengthCount = count)
    }
  }

  reset() {
    this.schoolSearch = ''
    this.resultFilter = ''
    this.standardSearch = null
    this.standardCount = null
    this.strengthGender = ''
    this.strengthStandard = null
    this.strengthCount = null
    this.schoolCount = null
    this.loadAll()
  }

}