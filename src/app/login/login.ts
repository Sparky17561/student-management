import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {

constructor(
  private router:Router,
  private auth:AuthService
){}

login(event:any){

event.preventDefault()

let username = event.target.elements[0].value
let password = event.target.elements[1].value
let role = event.target.elements[2].value

if(username == password){

this.auth.setRole(role)

if(role == "ADMIN")
  this.router.navigate(['/admin'])

else
  this.router.navigate(['/staff'])

}

else{

this.router.navigate(['/failure'])

}

}

}