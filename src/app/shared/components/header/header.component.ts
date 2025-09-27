import { ChangeDetectorRef, Component, ElementRef, HostListener, inject, ViewChild } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MATERIAL_IMPORTS } from '../../files/material.component';
import { CommonModule } from '@angular/common';
import { HeaderMenu } from '../../models/types';
import { Router } from '@angular/router';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { SigninComponent } from '../../popup-components/signin/signin.component';
import { ConfigService } from '../../services/config.service';

/**
 * Header component that provides navigation, language switching, and user authentication.
 * This component is responsible for the main navigation menu, language selection,
 * and accessing authentication dialogs.
 */
@Component({
    selector: 'app-header',
    standalone:true,
    imports: [CommonModule, ...MATERIAL_IMPORTS, TranslateModule ],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {
  /**
   * Current selected language code
   */
  currentLang = 'en';
  
  /**
   * Flag to show/hide language dropdown
   */
  showLang: boolean = false;
  
  /**
   * Flag to show/hide language dropdown on mobile devices
   */
  showLangDevice: boolean = false;
  
  /**
   * Reference to the language menu element
   */
  @ViewChild('langMenu') langMenu!: ElementRef;
  
  /**
   * Array of header menu items loaded from configuration
   */
  headerMenus: HeaderMenu[] = [];
  
  /**
   * Available language options for the application
   */
  languageOptions = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'tn', label: 'தமிழ்' }
  ];
  
  /**
   * Flag to show/hide mobile burger menu
   */
  showBurgerMenu: boolean = false;

  /**
   * Creates an instance of HeaderComponent
   * 
   * @param translate - Translation service for internationalization
   * @param eRef - Element reference for the component
   * @param router - Router service for navigation
   * @param cdr - Change detector for manual change detection
   * @param dialog - Material dialog service for popups
   * @param config - Configuration service for loading app settings
   */
  readonly dialog = inject(MatDialog);
  constructor(
    private translate: TranslateService, 
    private eRef: ElementRef, 
    private router: Router, 
    private cdr: ChangeDetectorRef, 
    private config: ConfigService
  ) {
    this.initializeComponent();
  }
  
  /**
   * Initializes the component with default settings
   */
  private initializeComponent(): void {
    // Load header menus from configuration
    this.headerMenus = this.config.get('headerMenus') as HeaderMenu[] || [];
    
    // Configure translation service
    this.translate.addLangs(['en', 'tn', 'fr']);
    this.translate.setDefaultLang('en');
    
    // Set browser language if supported
    const browserLang: any = this.translate.getBrowserLang();
    const supportedLang = browserLang?.match(/en|tn|fr/) ? browserLang : 'en';
    this.translate.use(supportedLang);
    this.currentLang = supportedLang;
  }

  /**
   * Switches the application language
   * 
   * @param lang - Language code to switch to
   */
  switchLang(lang: string): void {
    this.translate.use(lang);
    this.currentLang = lang;
  }

  /**
   * Toggles the language dropdown menu
   */
  openLangDropdown(): void {
    this.showLang = !this.showLang;
    this.showLangDevice = !this.showLangDevice;
    this.cdr.detectChanges();
  }

  /**
   * Handles navigation based on menu option selection
   * 
   * @param option - The selected menu option
   */
  redirection(option: HeaderMenu): void {
    if (option.label !== 'language') {
      this.showBurgerMenu = false;
    }
    
    switch (option.text) {
      case 'home': // Home
        this.router.navigateByUrl('/home');
        break;
      case 'products': // Products
        this.router.navigateByUrl('/products');
        break;
      case 'recipes': // Recipes
        this.router.navigateByUrl('/recipes');
        break;
      case 'story': // Story
        this.router.navigateByUrl('/story');
        break;
      case 'contact': // Contact
        this.router.navigateByUrl('/contact');
        break;
      case 'signin': // Sign In
        this.openPopup();
        break;
      case 'language':
        this.openLangDropdown();
        break;
      default:
        // Try to use the link property if available
        if (option.link) {
          this.router.navigateByUrl(option.link);
        }
        break;
    }
  }

  /**
   * Opens the sign-in popup dialog
   */
  openPopup(): void {
    const dialogRef = this.dialog.open(SigninComponent, {
      width: '600px',
      height: '600px',
      data: {},
      disableClose: false,
      panelClass: 'custom-dialog-container'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Sign-in successful:', result);
        // Handle successful sign-in here
      } else {
        console.log('Sign-in dialog was closed');
      }
    });
  }

  /**
   * Handles clicks outside the language dropdown to close it
   * 
   * @param event - The mouse click event
   */
  @HostListener('document:click', ['$event'])
  clickout(event: MouseEvent): void {
    if (
      this.showLang &&
      this.langMenu &&
      !this.langMenu.nativeElement.contains(event.target as Node)
    ) {
      this.showLang = false;
    }
  }
  
  /**
   * Toggles the mobile burger menu
   */
  toggleBurgerMenu(): void {
    this.showBurgerMenu = !this.showBurgerMenu;
  }
}
