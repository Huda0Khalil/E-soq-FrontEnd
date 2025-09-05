import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  year!:string;
  constructor(){}
  ngOnInit(){
    const currentYear = new Date().getFullYear();
    this.year = currentYear.toString();
  }
}
