import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { FooterComponent } from './shared/components/footer/footer.component';
import { CartService } from './core/service/cart.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLinkWithHref,FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'commerce-ui';
  cartService = inject(CartService);
}
