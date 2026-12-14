import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCard } from '../product-card/product-card';
import { AddProductForm } from '../add-product-form/add-product-form';
import { Product } from '../../models/product';

@Component({
  selector: 'app-landing-page',
  imports: [ProductCard, AddProductForm],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingPage implements OnInit {
  private productService = inject(ProductService);
  private cart = inject(CartService);

  readonly products = this.productService.products;
  readonly cartCount = this.cart.count;
  readonly cartTotal = this.cart.total;

  ngOnInit() {
    this.productService.load().subscribe();
  }

  onBuy(product: Product) {
    this.cart.add(product);
  }
}
