import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { Product, NewProduct } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/api/products';

  readonly products = signal<Product[]>([]);

  load() {
    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap((list) => this.products.set(list)),
    );
  }

  add(product: NewProduct) {
    return this.http.post<Product>(this.apiUrl, product).pipe(
      tap((created) => this.products.update((list) => [...list, created])),
    );
  }
}
