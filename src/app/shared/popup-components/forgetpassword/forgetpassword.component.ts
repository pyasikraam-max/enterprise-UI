import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AuthHeaderComponent } from '../../components/auth-header/auth-header.component';
import { emailValidator } from '../../files/validators-auth.component';
import { MATERIAL_IMPORTS } from '../../files/material.component';

/**
 * Component for password reset functionality.
 * Provides a form for users to request a password reset via email.
 */
@Component({
    selector: 'app-forgetpassword',
    standalone:true,
    imports: [ReactiveFormsModule, CommonModule, AuthHeaderComponent, TranslateModule, ...MATERIAL_IMPORTS],
    templateUrl: './forgetpassword.component.html',
    styleUrl: './forgetpassword.component.scss'
})
export class ForgetpasswordComponent implements OnInit {
  /**
   * Reactive form for password reset request
   */
  forgotPasswordForm: FormGroup;
  
  /**
   * Header text for the authentication form
   */
  authHeader: string = 'landingPage.forgot-password';
  
  /**
   * Flag to indicate if password reset request is in progress
   */
  isSubmitting: boolean = false;
  
  /**
   * Flag to indicate if reset email was sent successfully
   */
  emailSent: boolean = false;
  
  /**
   * Event emitted when password reset email is sent successfully
   */
  @Output() resetEmailSent = new EventEmitter<string>();
  
  /**
   * Event emitted when there's an error sending reset email
   */
  @Output() resetError = new EventEmitter<string>();

  /**
   * Creates an instance of ForgetpasswordComponent
   * 
   * @param formBuilder - Angular FormBuilder service for creating reactive forms
   */
  constructor(private formBuilder: FormBuilder) {
    this.forgotPasswordForm = this.createForgotPasswordForm();
  }
  
  /**
   * Component initialization lifecycle hook
   */
  ngOnInit(): void {
    // Additional initialization logic can be added here
  }
  
  /**
   * Creates the reactive form for password reset
   * 
   * @returns FormGroup configured with validators
   */
  private createForgotPasswordForm(): FormGroup {
    return this.formBuilder.group({
      email: ['', [Validators.required, emailValidator]]
    });
  }

  /**
   * Handles form submission for password reset
   */
  onSubmit(): void {
    if (this.forgotPasswordForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      
      const email = this.forgotPasswordForm.get('email')?.value;
      this.sendPasswordResetEmail(email);
    } else {
      this.markFormGroupTouched();
    }
  }
  
  /**
   * Simulates sending password reset email (replace with actual service)
   * 
   * @param email - Email address to send reset link to
   */
  private sendPasswordResetEmail(email: string): void {
    // Simulate API call delay
    setTimeout(() => {
      this.isSubmitting = false;
      this.emailSent = true;
      this.resetEmailSent.emit(email);
    }, 1500);
  }
  
  /**
   * Marks all form controls as touched to show validation errors
   */
  private markFormGroupTouched(): void {
    Object.keys(this.forgotPasswordForm.controls).forEach(key => {
      this.forgotPasswordForm.get(key)?.markAsTouched();
    });
  }
  
  /**
   * Resets the form to allow another password reset request
   */
  resetForm(): void {
    this.emailSent = false;
    this.forgotPasswordForm.reset();
  }
  
  /**
   * Gets error message for the email field
   * 
   * @returns Error message string or null
   */
  getEmailErrorMessage(): string | null {
    const emailField = this.forgotPasswordForm.get('email');
    
    if (emailField && emailField.touched && emailField.errors) {
      if (emailField.errors['required']) {
        return 'Email is required';
      }
      if (emailField.errors['emailInvalid']) {
        return 'Please enter a valid email address';
      }
    }
    
    return null;
  }
}
