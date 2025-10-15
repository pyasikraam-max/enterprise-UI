import { TestBed } from '@angular/core/testing';

import { CompanyService } from './company.service';

import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../environment/environment';

describe('CompanyService', () => {
  let service: CompanyService;
  let httpMock: HttpTestingController

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CompanyService]
    });
    service = TestBed.inject(CompanyService);

    service = TestBed.inject(CompanyService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch company details by ID', () => {
    const mockCompanyId = 123;
    const mockResponse = { id: 123, name: 'Test Company' };

    // Step 4: Call the service method
    service.getCompanyDetails(mockCompanyId).subscribe((data) => {
      // Step 8: Assert what we expect from the Observable
      expect(data).toEqual(mockResponse);
    });

    // Step 5: Expect that a request was made to the correct URL
    const req = httpMock.expectOne(`${environment.apiUrl}/details/${mockCompanyId}`);

    // Step 6: Assert that it was a GET request
    expect(req.request.method).toBe('GET');

    // Step 7: Respond to the request with mock data
    req.flush(mockResponse);
  });
});
