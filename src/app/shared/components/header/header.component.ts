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

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ...MATERIAL_IMPORTS, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  headerMenus: HeaderMenu[] = [];
  languageOptions = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'tn', label: 'தமிழ்' }
  ];
  showBurgerMenu: boolean = false;
  readonly dialog = inject(MatDialog);
  currentLang = 'en';
  showLang: boolean = false;
  showLangDevice: boolean = false;
  @ViewChild('langMenu') langMenu!: ElementRef;
  currentRoute: string = '';

  constructor(
    private translate: TranslateService,
    private eRef: ElementRef,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private config: ConfigService
  ) {
    this.initializeComponent();
    this.router.events.subscribe(event => {
      // Only update on NavigationEnd
      if (event.constructor.name === "NavigationEnd") {
        this.currentRoute = this.router.url;
      }
    });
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

  isActive(item: HeaderMenu): boolean {
    // Compare the route with item.text or item.link
    return this.currentRoute === '/' + item.text;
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
