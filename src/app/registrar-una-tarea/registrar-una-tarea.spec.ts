import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarUnaTarea } from './registrar-una-tarea';

describe('RegistrarUnaTarea', () => {
  let component: RegistrarUnaTarea;
  let fixture: ComponentFixture<RegistrarUnaTarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarUnaTarea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarUnaTarea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
