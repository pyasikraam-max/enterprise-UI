import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { HeaderComponent } from "../shared/components/header/header.component";
import { CommonModule } from '@angular/common';

/**
 * Component for the landing page of the application.
 * This serves as the main entry point for users visiting the site.
 * It includes the header component and router outlet for child routes.
 */
@Component({
    selector: 'app-landingpage',
    standalone:true,
    imports: [RouterOutlet, TranslateModule, HeaderComponent, CommonModule],
    templateUrl: './landingpage.component.html',
    styleUrl: './landingpage.component.scss'
})
export class LandingpageComponent {
  // This component currently doesn't have any specific functionality
  // It serves as a container for child components
}
