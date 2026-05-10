import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-donation',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './donation.html',
  styleUrl: './donation.css',
})
export class Donation { }
