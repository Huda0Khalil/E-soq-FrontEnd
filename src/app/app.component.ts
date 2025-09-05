import { CommonModule } from '@angular/common';
import { Component, Injectable } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from "./pages/Customer/footer/footer.component";
import { HeaderComponent } from "./pages/Customer/header/header.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'E-soq';
}
