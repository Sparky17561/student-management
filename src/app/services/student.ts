import { Injectable, signal } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { Student } from '../models/student'

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseURL = "http://localhost:8080/students"

    selectedStudent = signal<Student | null>(null)

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.baseURL)
  }

  getStudent(regNo:number): Observable<Student> {
    return this.http.get<Student>(`${this.baseURL}/${regNo}`)
  }

  addStudent(student:Student): Observable<any> {
    return this.http.post(this.baseURL, student, { responseType: 'text' })
  }

  updateStudent(student:Student): Observable<any> {
    return this.http.put(`${this.baseURL}/${student.regNo}`, student, { responseType: 'text' })
  }

  deleteStudent(regNo:number): Observable<any> {
    return this.http.delete(`${this.baseURL}/${regNo}`, { responseType: 'text' })
  }

  getStudentsBySchool(name: string): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.baseURL}/school`, { params: { name } })
  }

  getSchoolCount(name: string): Observable<number> {
    return this.http.get<number>(`${this.baseURL}/school/count`, { params: { name } })
  }

  getStandardCount(standard: number): Observable<number> {
    return this.http.get<number>(`${this.baseURL}/school/standard/count`, { params: { class: standard.toString() } })
  }

  getStudentsByResult(pass: boolean): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.baseURL}/result`, { params: { pass: pass.toString() } })
  }

  getStrength(gender: string, standard: number): Observable<number> {
    return this.http.get<number>(`${this.baseURL}/strength`, { 
      params: { 
        gender, 
        standard: standard.toString() 
      } 
    })
  }

  setStudent(student:Student){
    this.selectedStudent.set({...student})
  }

  getSelectedStudent(){
    return this.selectedStudent()
  }

}