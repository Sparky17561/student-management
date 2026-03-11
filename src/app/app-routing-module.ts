import { NgModule } from '@angular/core'
import { RouterModule, Routes } from '@angular/router'

import { LoginComponent } from './login/login'
import { AdminComponent } from './admin/admin'
import { StaffComponent } from './staff/staff'
import { FailureComponent } from './failure/failure'
import { StudentFormComponent } from './student-form/student-form'
import { AuthGuard } from './guards/auth-guard'

const routes: Routes = [

{
path:''
,redirectTo:'login'
,pathMatch:'full'
},

{
path:'login',
component:LoginComponent
},

{
path:'admin',
component:AdminComponent,
canActivate:[AuthGuard]
},

{
path:'staff',
component:StaffComponent
},

{
path:'student-form',
component:StudentFormComponent,
canActivate:[AuthGuard]
},

{
path:'failure',
component:FailureComponent
}

]

@NgModule({
imports:[RouterModule.forRoot(routes)],
exports:[RouterModule]
})

export class AppRoutingModule {}