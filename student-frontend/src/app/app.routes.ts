import { Routes } from '@angular/router';

import { LoginComponent } from './login/login';
import { DashboardComponent } from './dashboard/dashboard';
import { StudentDetailsComponent } from './student-details/student-details';
import { CourseListComponent } from './course-list/course-list';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent
  },

  {
    path: 'student/:id',
    component: StudentDetailsComponent
  },

  {
    path: 'courses',
    component: CourseListComponent
  }

];

