import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListaGiochi } from './lista-giochi';

describe('ListaGiochi', () => {
  let component: ListaGiochi;
  let fixture: ComponentFixture<ListaGiochi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaGiochi],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaGiochi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
