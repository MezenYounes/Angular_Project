import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-favorite',
  imports: [DatePipe],
  templateUrl: './favorite.html',
  styleUrl: './favorite.css',
})
export class Favorite {
  favconf = input.required<Conference>();
}