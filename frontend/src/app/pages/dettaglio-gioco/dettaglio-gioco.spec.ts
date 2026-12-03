import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DettaglioGioco } from './dettaglio-gioco';

describe('DettaglioGioco', () => {
  let component: DettaglioGioco;
  let fixture: ComponentFixture<DettaglioGioco>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DettaglioGioco],
    }).compileComponents();

    fixture = TestBed.createComponent(DettaglioGioco);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
