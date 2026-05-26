import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { Medicine as MedicineModel, MedicineOrigin, MedicineStatus } from './shared/model/medicine';
import {
  Medicine,
  MedicineConnection,
  MedicineEdge,
  PageInfo,
} from './shared/service/api/medicine';

function createPageInfo(overrides: Partial<PageInfo> = {}): PageInfo {
  return {
    hasNextPage: false,
    hasPreviousPage: false,
    startCursor: 'cursor-1',
    endCursor: 'cursor-1',
    ...overrides,
  };
}

function createMedicine(overrides: Partial<MedicineModel> = {}): MedicineModel {
  return {
    brandName: 'Doliprane',
    code: 'MED-001',
    dosage: '500mg',
    event: [],
    form: 'Tablet',
    id: 'med-1',
    initialRegistrationDate: '2024-01-01',
    internationalCommonDenomination: 'Paracetamol',
    laboratoryCountry: 'Algeria',
    laboratoryHolder: 'Medz Labs',
    list: 'A',
    origin: MedicineOrigin.MANUFACTURED,
    p1: '',
    p2: '',
    packaging: 'Box',
    registrationNumber: 'REG-001',
    status: MedicineStatus.ACTIVE,
    type: 'GE',
    ...overrides,
  };
}

function createConnection(edges: MedicineEdge[]): MedicineConnection {
  return {
    edges,
    pageInfo: createPageInfo(),
    totalCount: 42,
  };
}

const medicineApiMock = {
  searchMedicines: () =>
    ({
      valueChanges: of({
        loading: false,
        data: {
          medicinesSearch: createConnection([
            {
              cursor: 'cursor-1',
              node: createMedicine(),
            },
          ]),
        },
      }),
    }) as unknown as ReturnType<Medicine['searchMedicines']>,
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App, NoopAnimationsModule],
      providers: [provideRouter(routes), { provide: Medicine, useValue: medicineApiMock }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the prerender-safe home shell without the medicine search form', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[data-testid="page-title"]')?.textContent).toContain(
      'Explore Data',
    );
    expect(compiled.textContent).toContain('Medz Explorer');
    expect(
      compiled.querySelector('input[placeholder="Search molecules, protocols, or shelf codes"]'),
    ).toBeNull();
  });

  it('should render the routed medicine search page with a realistic medicine row', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/medicines');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(
      compiled.querySelector('input[placeholder="Search molecules, protocols, or shelf codes"]'),
    ).not.toBeNull();
    expect(compiled.textContent).toContain('Doliprane');
    expect(compiled.textContent).toContain('Paracetamol');
  });

  it('renders a medicine details route target for /medicine/:id', async () => {
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/medicine/MED-123');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('Medicine details');
    expect(compiled.textContent).toContain('MED-123');
  });
});
