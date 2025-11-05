import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NostrosPage } from './nostros.page';

describe('NostrosPage', () => {
  let component: NostrosPage;
  let fixture: ComponentFixture<NostrosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NostrosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
