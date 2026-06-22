import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  login() {

    this.http.post(
      'http://localhost:8080/auth/login',
      {
        username: this.username,
        password: this.password
      },
      {
        responseType: 'text'
      }
    )
    .subscribe(token => {

      localStorage.setItem(
        'token',
        token
      );

      this.router.navigate(
        ['/dashboard']
      );
    });
  }
}