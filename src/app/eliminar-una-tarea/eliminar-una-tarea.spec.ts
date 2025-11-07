import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EliminarUnaTarea } from './eliminar-una-tarea';

describe('EliminarUnaTarea', () => {
  let component: EliminarUnaTarea;
  let fixture: ComponentFixture<EliminarUnaTarea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EliminarUnaTarea]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EliminarUnaTarea);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
