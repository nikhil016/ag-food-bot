import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-add-product-form',
  imports: [ReactiveFormsModule],
  templateUrl: './add-product-form.html',
  styleUrl: './add-product-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddProductForm {
  private fb = inject(NonNullableFormBuilder);
  private productService = inject(ProductService);

  readonly added = output<Product>();

  readonly form = this.fb.group({
    name:  ['', [Validators.required, Validators.minLength(2)]],
    price: [0,  [Validators.required, Validators.min(1)]],
    image: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.productService.add(this.form.getRawValue()).subscribe((created) => {
      this.added.emit(created);
      this.form.reset({ name: '', price: 0, image: '' });
    });
  }
}
