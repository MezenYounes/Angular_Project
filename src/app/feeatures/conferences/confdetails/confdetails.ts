import { Component, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-confdetails',
  imports: [],
  templateUrl: './confdetails.html',
  styleUrl: './confdetails.css',
})
export class Confdetails {
  idACt!:number;
  id=input.required<number>();
  activeRoute=inject(ActivatedRoute)
  constructor(private acvRoute: ActivatedRoute) {
    console.log('acvRoute:', this.acvRoute);
    this.id=this.acvRoute.snapshot.params['id'];
    console.log('id:', this.id);
  }
}
