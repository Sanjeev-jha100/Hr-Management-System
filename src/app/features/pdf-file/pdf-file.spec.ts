import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfFile } from './pdf-file';

describe('PdfFile', () => {
  let component: PdfFile;
  let fixture: ComponentFixture<PdfFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PdfFile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdfFile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
