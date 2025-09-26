import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CompanyService } from '../../shared/services/company.service';

/**
 * Interface representing contact form data
 */
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Component for displaying the contact information page.
 * This component allows users to view contact details and send messages to the restaurant.
 */
@Component({
    selector: 'app-contact',
    standalone:true,
    imports: [CommonModule, TranslateModule, FormsModule, ReactiveFormsModule],
    templateUrl: './contact.component.html',
    styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  companyDetails: any;

  constructor(private compService: CompanyService) { }
  ngOnInit(): void {
        let companyId = 1;
         this.compService.getCompanyDetails(companyId).subscribe((data:any) => {
        console.log('Company details loaded:', data );
        if(data && data.details){
        this.companyDetails = data.details;
        }else{
          this.companyDetails = {};
        }
         })
  }

}
