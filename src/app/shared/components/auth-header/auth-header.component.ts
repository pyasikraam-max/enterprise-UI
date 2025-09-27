import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MATERIAL_IMPORTS } from '../../files/material.component';

@Component({
    selector: 'app-auth-header',
    standalone:true,
    imports: [TranslateModule, ...MATERIAL_IMPORTS],
    templateUrl: './auth-header.component.html',
    styleUrl: './auth-header.component.scss'
})
export class AuthHeaderComponent {

  @Input() authHeader: string = '';

}
