import { Component,computed,inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@core/service/auth'
import { Router } from '@angular/router';
import { CartService } from '@core/service/cart';

@Component({
  selector: 'app-topbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './topbar.html',
  styleUrl: './topbar.css',
})
export class Topbar {
  public  authService = inject(AuthService)
  private router = inject(Router);
  private readonly cartService = inject(CartService);
  
  protected readonly cartCount = computed(() =>
    this.cartService.cartItemCount()
  );
  
  public logout(): void {
    this.authService.logout();
    this.router.navigate(['/tienda']);
  }

}
