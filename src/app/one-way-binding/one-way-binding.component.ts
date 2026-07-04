import { Component } from '@angular/core';

@Component({
  selector: 'app-one-way-binding',
  templateUrl: './one-way-binding.component.html',
  styleUrls: ['./one-way-binding.component.css']
})
export class OneWayBindingComponent {
  // Variable for interpolation
  title: string = 'One Way Data Binding Example';

  // Variable for property binding
  imageUrl: string = 'https://angular.io/assets/images/logos/angular/angular.png';
}
