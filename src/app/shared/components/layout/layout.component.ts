import { Component } from '@angular/core';
import { HeaderComponent } from '../../../modules/outer/components/header/header.component';
import { FooterComponent } from '../../../modules/outer/components/footer/footer.component';
import { FloatingCartButtonComponent } from '../../../shared/components/floating-cart-button/floating-cart-button.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    FloatingCartButtonComponent,
    RouterOutlet
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {}
