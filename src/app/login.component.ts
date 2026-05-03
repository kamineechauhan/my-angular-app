import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth.service';
import { SessionService } from './session.service';   // ✅ IMPORTANT

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm!: FormGroup;
  errorMsg: string = '';
  showPassword: boolean = false;
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private session: SessionService,   // ✅ now works
    private router: Router
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    this.errorMsg = '';

    if (this.loginForm.invalid) {
      this.errorMsg = 'Please enter valid email and password';
      return;
    }

    this.loading = true;

    this.authService.login(this.loginForm.value).subscribe({
      next: (res: any) => {
        this.loading = false;

        if (res.status === 'SUCCESS') {

         if (res && res.token) {
           console.log('LOGIN RESPONSE 👉', res);
           this.session.setSession(res);
           this.router.navigateByUrl('/app/dashboard'); // 🔥 correct
         }

        } else {
          this.errorMsg = 'Invalid credentials';
        }
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = 'Server error. Please try again';
        console.error(err);
      }
    });
  }
}
