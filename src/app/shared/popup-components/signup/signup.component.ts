import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { AuthHeaderComponent } from '../../components/auth-header/auth-header.component';
import { emailValidator, passwordStrengthValidator } from '../../files/validators-auth.component';
import { User } from '../../models/types';
import { MATERIAL_IMPORTS } from '../../files/material.component';

/**
 * Interface for sign-up form data
 */
export interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword: string;
  displayName: string;
  acceptTerms: boolean;
}

/**
 * Component for user registration functionality.
 * Provides a form for new users to create an account.
 */
@Component({
    selector: 'app-signup',
    standalone:true,
    imports: [ReactiveFormsModule, CommonModule, AuthHeaderComponent, TranslateModule, ...MATERIAL_IMPORTS],
    templateUrl: './signup.component.html',
    styleUrl: './signup.component.scss'
})
export class SignupComponent implements OnInit {
  /**
   * Reactive form for sign-up information
   */
  signupForm: FormGroup;
  
  /**
   * Header text for the authentication form
   */
  authHeader: string = 'landingPage.sign-up';
  
  /**
   * Flag to indicate if sign-up is in progress
   */
  isSigningUp: boolean = false;
  
  /**
   * Flag to control password visibility
   */
  hidePassword: boolean = true;
  
  /**
   * Flag to control confirm password visibility
   */
  hideConfirmPassword: boolean = true;
  
  /**
   * Event emitted when sign-up is successful
   */
  @Output() signUpSuccess = new EventEmitter<User>();
  
  /**
   * Event emitted when there's a sign-up error
   */
  @Output() signUpError = new EventEmitter<string>();

  /**
   * Creates an instance of SignupComponent
   * 
   * @param formBuilder - Angular FormBuilder service for creating reactive forms
   */
  constructor(private formBuilder: FormBuilder) {
    this.signupForm = this.createSignUpForm();
  }
  
  /**
   * Component initialization lifecycle hook
   */
  ngOnInit(): void {
    // Additional initialization logic can be added here
  }
  
  /**
   * Creates the reactive form for sign-up
   * 
   * @returns FormGroup configured with validators
   */
  private createSignUpForm(): FormGroup {
    return this.formBuilder.group({
      displayName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, emailValidator]],
      password: ['', [Validators.required, passwordStrengthValidator]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]]
    }, {
      validators: this.passwordMatchValidator
    });
  }
  
  /**
   * Custom validator to check if passwords match
   * 
   * @param formGroup - The form group to validate
   * @returns Validation errors or null
   */
  private passwordMatchValidator(formGroup: FormGroup): { [key: string]: any } | null {
    const password = formGroup.get('password');
    const confirmPassword = formGroup.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    
    return null;
  }

  /**
   * Handles form submission for sign-up
   */
  onSubmit(): void {
    if (this.signupForm.valid && !this.isSigningUp) {
      this.isSigningUp = true;
      
      const formData: SignUpFormData = this.signupForm.value;
      this.registerUser(formData);
    } else {
      this.markFormGroupTouched();
    }
  }
  
  /**
   * Simulates user registration (replace with actual auth service)
   * 
   * @param formData - User registration data
   */
  private registerUser(formData: SignUpFormData): void {
    // Simulate API call delay
    setTimeout(() => {
      this.isSigningUp = false;
      
      // Create user object for success emission
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        displayName: formData.displayName
      };
      
      this.signUpSuccess.emit(newUser);
    }, 2000);
  }
  
  /**
   * Marks all form controls as touched to show validation errors
   */
  private markFormGroupTouched(): void {
    Object.keys(this.signupForm.controls).forEach(key => {
      this.signupForm.get(key)?.markAsTouched();
    });
  }
  
  /**
   * Toggles password visibility
   */
  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }
  
  /**
   * Toggles confirm password visibility
   */
  toggleConfirmPasswordVisibility(): void {
    this.hideConfirmPassword = !this.hideConfirmPassword;
  }
  
  /**
   * Gets error message for a specific form field
   * 
   * @param fieldName - Name of the form field
   * @returns Error message string or null
   */
  getFieldErrorMessage(fieldName: string): string | null {
    const field = this.signupForm.get(fieldName);
    
    if (field && field.touched && field.errors) {
      if (field.errors['required']) {
        return `${fieldName} is required`;
      }
      if (field.errors['requiredTrue']) {
        return 'You must accept the terms and conditions';
      }
      if (field.errors['minlength']) {
        return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['emailInvalid']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['passwordStrength']) {
        return 'Password must meet strength requirements';
      }
    }
    
    // Check for password mismatch at form level
    if (fieldName === 'confirmPassword' && this.signupForm.errors?.['passwordMismatch']) {
      return 'Passwords do not match';
    }
    
    return null;
  }
}
