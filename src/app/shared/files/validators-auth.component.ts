import { AbstractControl, ValidationErrors } from '@angular/forms';

/**
 * Validator function that checks password strength.
 * 
 * Requirements:
 * - Minimum length of 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one number
 * - At least one special character
 * 
 * @param control - The form control to validate
 * @returns Validation errors if password is weak, null otherwise
 */
export function passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;
  
  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  const hasNumeric = /[0-9]/.test(value);
  const hasSpecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(value);
  const isLongEnough = value.length >= 8;
  
  const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecial && isLongEnough;
  
  return passwordValid ? null : {
    passwordStrength: {
      hasUpperCase,
      hasLowerCase,
      hasNumeric,
      hasSpecial,
      isLongEnough,
    }
  };
}

/**
 * Validator function that checks if an email is valid.
 * Uses a standard email regex pattern to validate email format.
 * 
 * @param control - The form control to validate
 * @returns Validation errors if email is invalid, null otherwise
 */
export function emailValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;
  
  // RFC 5322 compliant email regex
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
  return emailPattern.test(value) ? null : { emailInvalid: true };
}

