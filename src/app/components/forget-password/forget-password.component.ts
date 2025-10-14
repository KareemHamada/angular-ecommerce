import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-forget-password',
  standalone: true,
  imports: [ReactiveFormsModule,RouterLink],
  templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.css'
})
export class ForgetPasswordComponent {
  step:number = 1;

  private readonly _AuthService = inject(AuthService)
  private readonly _Router = inject(Router)

  verifyEmail: FormGroup = new FormGroup({
    email: new FormControl(null,[Validators.required,Validators.email])
  })

   verifyCode: FormGroup = new FormGroup({
    resetCode: new FormControl(null,[Validators.required,Validators.pattern(/^[0-9]{6}$/)])
  })

  resetPassword: FormGroup = new FormGroup({
    email: new FormControl(null,[Validators.required,Validators.email]),
    newPassword:new FormControl(null, [Validators.required, Validators.pattern(/^\w{6,}$/)]),

  })


  VerifyEmailSubmit():void {
    let emailValue = this.verifyEmail.get('email')?.value
    this._AuthService.setEmailVerify(this.verifyEmail.value).subscribe({
      next:(res)=>{
        if(res.statusMsg === 'success'){
          this.resetPassword.get('email')?.patchValue(emailValue)
          this.step = 2
        }
      }
    })
  }


  VerifyCodeSubmit():void {
    this._AuthService.setCodeVerify(this.verifyCode.value).subscribe({
      next:(res)=>{
        if(res.status === 'Success'){
          
          this.step = 3 
        }
      }
    })
  }


  resetPasswordSubmit():void {
    this._AuthService.SetResetPass(this.resetPassword.value).subscribe({
      
        next:(res)=>{
        localStorage.setItem('userToken',res.token)
        this._AuthService.saveUserData();
        this._Router.navigate(['/home'])
        }
    })
  }
}
