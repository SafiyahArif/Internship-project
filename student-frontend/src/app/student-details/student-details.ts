import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import {
  ActivatedRoute,
  Router,
  RouterModule
} from '@angular/router';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './student-details.html',
  styleUrls: ['./student-details.css']
})
export class StudentDetailsComponent
  implements OnInit {

  student: any = null;

  courses: any[] = [];

  selectedCourseId = 0;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {

    const id =
      this.route.snapshot.paramMap.get('id');

    const token =
      localStorage.getItem('token');

    this.http.get<any>(
      `http://localhost:8080/students/${id}`,
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
      .subscribe({
        next: (data) => {

          this.student = data;

          this.cdr.detectChanges();
        }
      });

    this.http.get<any[]>(
      'http://localhost:8080/courses',
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
      .subscribe({
        next: (data) => {

          this.courses = [...data];

          this.cdr.detectChanges();
        }
      });
  }

  enrollCourse(): void {

    if (!this.selectedCourseId) {

      alert('Please select a course');

      return;
    }

    const token =
      localStorage.getItem('token');

    this.http.post<any>(
      `http://localhost:8080/students/${this.student.id}/courses/${this.selectedCourseId}`,
      {},
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
      .subscribe({
        next: (updatedStudent) => {

          console.log(
            'ENROLL SUCCESS',
            updatedStudent
          );

          this.student =
            updatedStudent;

          this.cdr.detectChanges();

          alert(
            'Course Enrolled Successfully'
          );
        },

        error: (err) => {

          console.log(
            'ENROLL ERROR',
            err
          );

          alert(
            'Enroll Failed: '
            + err.status
          );
        }
      });
  }


  removeCourse(courseId: number): void {

    const token =
      localStorage.getItem('token');

    this.http.delete<any>(
      `http://localhost:8080/students/${this.student.id}/courses/${courseId}`,
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
      .subscribe({
        next: (updatedStudent) => {

          this.student =
            updatedStudent;

          this.cdr.detectChanges();

          alert(
            'Course Removed'
          );
        },

        error: (err) => {

          console.log(err);

          alert(
            'Remove Failed'
          );
        }
      });
  }

  back(): void {

    this.router.navigate(
      ['/dashboard']
    );
  }
}