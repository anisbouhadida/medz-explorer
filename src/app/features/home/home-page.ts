import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from '../../layout/hero/hero';

@Component({
  selector: 'app-home-page',
  imports: [Hero],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {}
