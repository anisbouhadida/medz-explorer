import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatSelectionList } from '@angular/material/list';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { MedicineSearch } from './medicine-search';
import {
  Medicine as MedicineModel,
  MedicineOrigin,
  MedicineStatus,
} from '../../../shared/model/medicine';
import {
  Medicine,
  MedicineConnection,
  MedicineEdge,
  MedicineSortField,
  PageInfo,
  SortDirection,
} from '../../../shared/service/api/medicine';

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
  searchMedicines: vi.fn(
    () =>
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
  ),
};

describe('MedicineSearch', () => {
  let component: MedicineSearch;
  let fixture: ComponentFixture<MedicineSearch>;
  const navigate = vi.fn().mockResolvedValue(true);

  beforeEach(async () => {
    navigate.mockClear();
    medicineApiMock.searchMedicines.mockClear();

    await TestBed.configureTestingModule({
      imports: [MedicineSearch, NoopAnimationsModule],
      providers: [
        { provide: Medicine, useValue: medicineApiMock },
        { provide: Router, useValue: { navigate } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MedicineSearch);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renders result rows and paginator state from the medicine connection', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const paginator = fixture.debugElement.query(By.directive(MatPaginator))?.componentInstance as
      | MatPaginator
      | undefined;

    expect(medicineApiMock.searchMedicines).toHaveBeenCalledWith(
      { status: MedicineStatus.ACTIVE },
      { first: 20 },
      [{ field: MedicineSortField.REGISTRATION_NUMBER, direction: SortDirection.ASC }],
    );
    expect(compiled.textContent).toContain('Doliprane');
    expect(compiled.textContent).toContain('Paracetamol');
    expect(paginator?.length).toBe(42);
  });

  it('routes to the medicine details page from a rendered result row', async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>(
      'button[aria-label="View medicine details"]',
    );

    button?.click();

    expect(button).not.toBeNull();
    expect(navigate).toHaveBeenCalledWith(['/medicine', 'med-1']);
  });

  it('includes the selected laboratory holder in the search filter', async () => {
    const selectionList = {
      selectedOptions: {
        selected: [{ value: 'Medz Labs' }],
      },
      deselectAll: vi.fn(),
    } as unknown as MatSelectionList;

    (
      component as MedicineSearch & {
        onLaboratoryHolderChange: (list: MatSelectionList) => void;
      }
    ).onLaboratoryHolderChange(selectionList);
    await fixture.whenStable();

    expect(medicineApiMock.searchMedicines).toHaveBeenLastCalledWith(
      {
        laboratoryHolders: 'Medz Labs',
        status: MedicineStatus.ACTIVE,
      },
      { first: 20 },
      [{ field: MedicineSortField.REGISTRATION_NUMBER, direction: SortDirection.ASC }],
    );
  });
});
