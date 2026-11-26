import { Component, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product, ProductCategory, ProductCreateRequest, ProductUpdateRequest } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnChanges {
  private readonly formBuilder = inject(FormBuilder);
  private readonly productService = inject(ProductService);

  @Input() mode: 'add' | 'edit' = 'add';
  @Input() product: Product | null = null;
  @Input() categories: ProductCategory[] = [];
  @Output() saved = new EventEmitter<Product>();
  @Output() cancelled = new EventEmitter<void>();

  readonly saving = signal(false);
  readonly errorMessage = signal('');
  readonly form = this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(Number.EPSILON)]],
    category: ['', Validators.required],
    description: ['']
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['product'] || changes['mode']) {
      const product = this.mode === 'edit' ? this.product : null;
      this.form.reset({
        title: product?.title ?? '',
        price: product?.price ?? 0,
        category: product?.category ?? '',
        description: product?.description ?? ''
      });
      this.errorMessage.set('');
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.errorMessage.set('');
    const values = this.form.getRawValue();
    if (this.mode === 'edit' && this.product) {
      const request: ProductUpdateRequest = values;
      this.productService.updateProduct(this.product.id, request).subscribe({
        next: (product) => this.complete(product),
        error: () => this.fail()
      });
      return;
    }

    const request: ProductCreateRequest = values;
    this.productService.addProduct(request).subscribe({
      next: (product) => this.complete(product),
      error: () => this.fail()
    });
  }

  private complete(product: Product): void {
    this.saving.set(false);
    this.saved.emit(product);
  }

  private fail(): void {
    this.saving.set(false);
    this.errorMessage.set('Unable to save product. Please try again.');
  }
}
