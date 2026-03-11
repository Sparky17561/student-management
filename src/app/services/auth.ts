import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root'
})

export class AuthService {

role:string = ''

setRole(role:string){
  this.role = role
}

getRole(){
  return this.role
}

logout() {
  this.role = ''
}

}