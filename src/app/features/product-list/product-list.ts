import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductForm } from '../product-form/product-form';
import { DeleteProductResponse, Product, ProductCategory, ProductListResponse } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { catchError, debounceTime, distinctUntilChanged, EMPTY, map, startWith, Subject, switchMap, Subscription } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, ProductForm],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit, OnDestroy {
  private readonly productService = inject(ProductService);
  private readonly pageSize = 10;

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly total = signal(0);
  readonly skip = signal(0);
  readonly limit = signal(this.pageSize);
  readonly categories = signal<ProductCategory[]>([]);
  readonly searchControl = new FormControl('', { nonNullable: true });
  readonly selectedCategory = signal('');
  readonly formVisible = signal(false);
  readonly formMode = signal<'add' | 'edit'>('add');
  readonly editingProduct = signal<Product | null>(null);
  readonly successMessage = signal('');
  private readonly pageRequests = new Subject<number>();
  private readonly searchSubscription: Subscription;
  private readonly productsSubscription: Subscription;

  constructor() {
    this.searchSubscription = this.searchControl.valueChanges
      .pipe(
        map((query) => query.trim()),
        debounceTime(400),
        distinctUntilChanged()
      )
      .subscribe((query) => {
        this.selectedCategory.set('');
        this.skip.set(0);
        this.pageRequests.next(0);
      });

    this.productsSubscription = this.pageRequests
      .pipe(
        startWith(0),
        switchMap((pageSkip) => {
          this.loading.set(true);
          this.errorMessage.set('');
          return this.getActiveListing(pageSkip).pipe(
            catchError((_error: HttpErrorResponse) => {
              this.errorMessage.set('Unable to load products. Please try again.');
              this.loading.set(false);
              return EMPTY;
            })
          );
        })
      )
      .subscribe({
        next: (response: ProductListResponse) => {
          this.products.set(response.products);
          this.total.set(response.total);
          this.skip.set(response.skip);
          this.limit.set(this.pageSize);
          this.loading.set(false);
        },
      });
  }

  get currentPage(): number {
    return Math.floor(this.skip() / this.limit()) + 1;
  }

  get totalPages(): number {
    return Math.ceil(this.total() / this.limit());
  }

  ngOnInit(): void {
    this.loadCategories();
  }

  ngOnDestroy(): void {
    this.searchSubscription.unsubscribe();
    this.productsSubscription.unsubscribe();
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.categories.set([])
    });
  }

  onCategoryChange(slug: string): void {
    this.selectedCategory.set(slug);
    this.searchControl.setValue('', { emitEvent: false });
    this.skip.set(0);
    this.pageRequests.next(0);
  }

  openAddForm(): void {
    this.formMode.set('add');
    this.editingProduct.set(null);
    this.formVisible.set(true);
    this.successMessage.set('');
  }

  openEditForm(product: Product): void {
    this.formMode.set('edit');
    this.editingProduct.set(product);
    this.formVisible.set(true);
    this.successMessage.set('');
  }

  onProductSaved(product: Product): void {
    if (this.formMode() === 'add') {
      this.products.update((products) => [product, ...products].slice(0, this.pageSize));
      this.total.update((total) => total + 1);
      this.successMessage.set('Product added successfully');
    } else {
      this.products.update((products) => products.map((item) => item.id === product.id ? product : item));
      this.successMessage.set('Product updated successfully');
    }
    this.formVisible.set(false);
    this.editingProduct.set(null);
  }

  deleteProduct(product: Product): void {
    if (!confirm(`Are you sure you want to delete ${product.title}?`)) {
      return;
    }

    this.successMessage.set('');
    this.productService.deleteProduct(product.id).subscribe({
      next: (deletedProduct: DeleteProductResponse) => {
        this.products.update((products) => products.filter((item) => item.id !== deletedProduct.id));
        this.total.update((total) => Math.max(0, total - 1));
        this.successMessage.set('Product deleted successfully');
      },
      error: () => this.errorMessage.set('Unable to delete product. Please try again.')
    });
  }

  onCategorySelect(event: Event): void {
    const select = event.target;
    if (select instanceof HTMLSelectElement) {
      this.onCategoryChange(select.value);
    }
  }

  loadProducts(skip = this.skip()): void {
    this.pageRequests.next(skip);
  }

  private getActiveListing(skip: number) {
    const query = this.searchControl.value.trim();
    const category = this.selectedCategory();
    return query
      ? this.productService.searchProducts(query, this.pageSize, skip)
      : category
        ? this.productService.getProductsByCategory(category, this.pageSize, skip)
        : this.productService.getProducts(this.pageSize, skip);
  }

  previousPage(): void {
    if (this.skip() > 0) {
      this.loadProducts(Math.max(0, this.skip() - this.limit()));
    }
  }

  nextPage(): void {
    if (this.skip() + this.limit() < this.total()) {
      this.loadProducts(this.skip() + this.limit());
    }
  }

}
