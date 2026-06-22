import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

import { ToastComponent } from '../toast/toast';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ToastComponent
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  students: any[] = [];

  newStudentName = '';

  editStudentId = 0;

  editStudentName = '';

  searchText = '';

  toastVisible = false;

  toastMessage = '';

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.loadStudents();

  }

  loadStudents(): void {

    const token =
      localStorage.getItem('token');

    this.http.get<any[]>(
      'http://localhost:8080/students',
      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }
    )
    .subscribe({

      next: (data) => {

        this.students = [...data];

        this.cdr.detectChanges();

        console.log(
          'Students Loaded',
          data
        );

      },

      error: (err) => {

        console.log(err);

        this.showToast(
          'Failed to Load Students'
        );

      }

    });

  }

  get filteredStudents() {

    return this.students.filter(student =>

      student.name
        ?.toLowerCase()
        .includes(
          this.searchText.toLowerCase()
        )

    );

  }

  addStudent(): void {

    if (!this.newStudentName.trim()) {

      this.showToast(
        'Enter Student Name'
      );

      return;

    }

    const token =
      localStorage.getItem('token');

    this.http.post(

      'http://localhost:8080/students',

      {
        name:
          this.newStudentName
      },

      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }

    )
    .subscribe({

      next: () => {

        this.newStudentName = '';

        this.loadStudents();

        this.showToast(
          'Student Added Successfully'
        );

      },

      error: (err) => {

        console.log(err);

        this.showToast(
          'Failed to Add Student'
        );

      }

    });

  }

  startEdit(student: any): void {

    this.editStudentId =
      student.id;

    this.editStudentName =
      student.name;

  }

  updateStudent(): void {

    if (!this.editStudentId) {

      this.showToast(
        'Select a Student First'
      );

      return;

    }

    const token =
      localStorage.getItem('token');

    this.http.put(

      `http://localhost:8080/students/${this.editStudentId}`,

      {
        name:
          this.editStudentName
      },

      {
        headers: {
          Authorization:
            'Bearer ' + token
        }
      }

    )
    .subscribe({

      next: () => {

        this.editStudentName = '';

        this.loadStudents();

        this.showToast(
          'Student Updated Successfully'
        );

      },

      error: (err) => {

        console.log(err);

        this.showToast(
          'Update Failed'
        );

      }

    });

  }

  deleteStudent(id: number): void {

    const token =
      localStorage.getItem('token');

    this.http.delete(

      `http://localhost:8080/students/${id}`,

      {
        headers: {
          Authorization:
            'Bearer ' + token
        },
        responseType: 'text'
      }

    )
    .subscribe({

      next: () => {

        this.students =
          this.students.filter(
            s => s.id !== id
          );

        this.cdr.detectChanges();

        this.showToast(
          'Student Deleted Successfully'
        );

      },

      error: (err) => {

        console.log(err);

        this.showToast(
          'Delete Failed'
        );

      }

    });

  }

  viewStudent(id: number): void {

    this.router.navigate(
      ['/student', id]
    );

  }

  logout(): void {

    localStorage.removeItem(
      'token'
    );

    this.router.navigate(
      ['/']
    );

  }

  showToast(message: string): void {

    this.toastMessage =
      message;

    this.toastVisible =
      true;

    setTimeout(() => {

      this.toastVisible =
        false;

    }, 3000);

  }

}