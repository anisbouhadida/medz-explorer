import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../../../layout/hero/hero';
import { MedicineSearch } from '../medicine-search/medicine-search';

@Component({
  selector: 'app-medicine-search-page',
  imports: [Hero, MedicineSearch],
  templateUrl: './medicine-search-page.html',
  styleUrl: './medicine-search-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MedicineSearchPage {}
