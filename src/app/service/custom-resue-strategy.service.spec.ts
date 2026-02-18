import { TestBed } from '@angular/core/testing';

import { CustomResueStrategyService } from './custom-resue-strategy.service';

describe('CustomResueStrategyService', () => {
  let service: CustomResueStrategyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomResueStrategyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
