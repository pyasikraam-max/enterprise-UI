import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';
import { CompanyService } from '../../shared/services/company.service';
import { of } from 'rxjs';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let fixture: ComponentFixture<ContactComponent>;
  let companyServiceMock: any;

  beforeEach(async () => {
    // Step 1: create a mock service
    companyServiceMock = {
      getCompanyDetails: jest.fn().mockReturnValue(of({ details: { id: 1, name: 'Test Company' } }))
    };

    await TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [
        { provide: CompanyService, useValue: companyServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    // fixture.detectChanges(); 
    // triggers ngOnInit
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load company details on init', () => {
    fixture.detectChanges();
    expect(companyServiceMock.getCompanyDetails).toHaveBeenCalledWith(1);
    expect(component.companyDetails).toEqual({ id: 1, name: 'Test Company' });
  });

  it('should set companyDetails to empty object if details are missing', () => {
    companyServiceMock.getCompanyDetails.mockReturnValue(of({}));
    fixture.detectChanges(); // triggers ngOnInit
    expect(component.companyDetails).toEqual({});
  });

  it('should set companyDetails to empty object if data is null', () => {
    companyServiceMock.getCompanyDetails.mockReturnValue(of(null));
    fixture.detectChanges();
    expect(component.companyDetails).toEqual({});
  });
});
