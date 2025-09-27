import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AuthHeaderComponent } from '../../components/auth-header/auth-header.component';
import { emailValidator, passwordStrengthValidator } from '../../files/validators-auth.component';
import { AuthCredentials } from '../../models/types';
import { MATERIAL_IMPORTS } from '../../files/material.component';

/**
 * Component for user sign-in functionality.
 * Provides a form for users to authenticate with email and password.
 */
@Component({
    selector: 'app-signin',
    standalone:true,
    imports: [ReactiveFormsModule, CommonModule, AuthHeaderComponent, TranslateModule, ...MATERIAL_IMPORTS],
    templateUrl: './signin.component.html',
    styleUrl: './signin.component.scss'
})
export class SigninComponent implements OnInit {
  /**
   * Reactive form for sign-in credentials
   */
  signinForm: FormGroup;
  
  /**
   * Header text for the authentication form
   */
  authHeader: string = 'landingPage.sign-in';
  
  /**
   * Flag to indicate if sign-in is in progress
   */
  isSigningIn: boolean = false;
  
  /**
   * Flag to control password visibility
   */
  hidePassword: boolean = true;
  
  /**
   * Event emitted when sign-in is successful
   */
  @Output() signInSuccess = new EventEmitter<AuthCredentials>();
  
  /**
   * Event emitted when there's a sign-in error
   */
  @Output() signInError = new EventEmitter<string>();

  /**
   * Creates an instance of SigninComponent
   * 
   * @param formBuilder - Angular FormBuilder service for creating reactive forms
   */
  constructor(private formBuilder: FormBuilder) {
    this.signinForm = this.createSignInForm();
  }
  
  /**
   * Component initialization lifecycle hook
   */
  ngOnInit(): void {
    // Additional initialization logic can be added here
  }
  
  /**
   * Creates the reactive form for sign-in
   * 
   * @returns FormGroup configured with validators
   */
  private createSignInForm(): FormGroup {
    return this.formBuilder.group({
      email: ['', [Validators.required, emailValidator]],
      password: ['', [Validators.required, passwordStrengthValidator]]
    });
  }

  /**
   * Handles form submission for sign-in
   */
  onSubmit(): void {
    if (this.signinForm.valid && !this.isSigningIn) {
      this.isSigningIn = true;
      
      const credentials: AuthCredentials = {
        email: this.signinForm.get('email')?.value,
        password: this.signinForm.get('password')?.value
      };
      
      // In a real application, this would call an authentication service
      this.authenticateUser(credentials);
    } else {
      this.markFormGroupTouched();
    }
  }
  
  /**
   * Simulates user authentication (replace with actual auth service)
   * 
   * @param credentials - User authentication credentials
   */
  private authenticateUser(credentials: AuthCredentials): void {
    // Simulate API call delay
    setTimeout(() => {
      this.isSigningIn = false;
      // For demo purposes, accept any valid form data
      this.signInSuccess.emit(credentials);
    }, 1500);
  }
  
  /**
   * Marks all form controls as touched to show validation errors
   */
  private markFormGroupTouched(): void {
    Object.keys(this.signinForm.controls).forEach(key => {
      this.signinForm.get(key)?.markAsTouched();
    });
  }
  
  /**
   * Toggles password visibility
   */
  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }
  
  /**
   * Gets error message for a specific form field
   * 
   * @param fieldName - Name of the form field
   * @returns Error message string or null
   */
  getFieldErrorMessage(fieldName: string): string | null {
    const field = this.signinForm.get(fieldName);
    
    if (field && field.touched && field.errors) {
      if (field.errors['required']) {
        return `${fieldName} is required`;
      }
      if (field.errors['emailInvalid']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['passwordStrength']) {
        return 'Password must meet strength requirements';
      }
    }
    
    return null;
  }
}