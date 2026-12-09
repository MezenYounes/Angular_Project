import { Component, input, output } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-card',
  imports: [UpperCasePipe, DatePipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  confCard = input.required<Conference>();
  addFav = output<Conference>();
  addlike = output<number>();
}