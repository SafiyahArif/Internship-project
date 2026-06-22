import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})
export class CourseListComponent
  implements OnInit {

  courses: any[] = [];

  newCourseName = '';

  constructor(
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {

    const token =
      localStorage.getItem('token');

    this.http.get<any[]>(
      'http://localhost:8080/courses',
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
    .subscribe(data => {

      this.courses = data;
    });
  }

  addCourse(): void {

    const token =
      localStorage.getItem('token');

    this.http.post(
      'http://localhost:8080/courses',
      {
        name: this.newCourseName
      },
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
    .subscribe(() => {

      this.newCourseName = '';

      this.loadCourses();
    });
  }
}