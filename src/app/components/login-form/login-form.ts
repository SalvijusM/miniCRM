import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

const ERROR_MESSAGES:{[code:string]:string}={
  "EMAIL_EXISTS":"Toks el. pašto adresas jau užregistruotas",
  "INVALID_LOGIN_CREDENTIALS":"Neteisingas el. pašto adresas arba slaptažodis",
  "EMAIL_NOT_FOUND":"Neteisingas el. pašto adresas arba slaptažodis",
  "INVALID_PASSWORD":"Neteisingas el. pašto adresas arba slaptažodis",
  "INVALID_EMAIL":"Neteisingas el. pašto adresas",
  "WEAK_PASSWORD":"Slaptažodis per silpnas (mažiausiai 6 simboliai)",
  "USER_DISABLED":"Vartotojas užblokuotas",
  "TOO_MANY_ATTEMPTS_TRY_LATER":"Per daug bandymų, pabandykite vėliau",
};

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-login-form',
  styleUrl: './login-form.css',
  templateUrl: './login-form.html',
})
export class LoginForm {
  public isLogin=true;
  public errorMessage=signal<string|null>(null);

  public loginForm=new FormGroup({
    'email':new FormControl<string>("", [Validators.required, Validators.email]),
    'password':new FormControl<string>("", [Validators.required, Validators.minLength(6)]),
  });

  constructor(private authService:AuthService, private router:Router){
  }

  public isInvalid(name:string){
    const control=this.loginForm.get(name);
    return !!control && !control.valid && control.touched;
  }

  public onLogin(){
    const email=this.loginForm.value.email!;
    const password=this.loginForm.value.password!;
    this.errorMessage.set(null);
    const request=this.isLogin ? this.authService.signIn(email,password) : this.authService.signUp(email,password);
    request.subscribe({
      next:()=>this.router.navigate(["/"]),
      error:(err:HttpErrorResponse)=>this.errorMessage.set(LoginForm.translateError(err)),
    });
  }

  public static translateError(err:HttpErrorResponse){
    const code=String(err.error?.error?.message ?? "").split(" ")[0];
    return ERROR_MESSAGES[code] ?? "Nepavyko prisijungti, bandykite dar kartą";
  }
}
