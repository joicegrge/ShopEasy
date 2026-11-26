import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../constants/api.constants';
import { DeleteProductResponse, Product, ProductCategory, ProductCreateRequest, ProductListResponse, ProductUpdateRequest } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  getProducts(limit = 10, skip = 0): Observable<ProductListResponse> {
    return this.http.get<ProductListResponse>(`${API_BASE_URL}/products`, {
      params: this.paginationParams(limit, skip)
    });
  }

  searchProducts(query: string, limit = 10, skip = 0): Observable<ProductListResponse> {
    const params = this.paginationParams(limit, skip).set('q', query);
    return this.http.get<ProductListResponse>(`${API_BASE_URL}/products/search`, { params });
  }

  getCategories(): Observable<ProductCategory[]> {
    return this.http.get<ProductCategory[]>(`${API_BASE_URL}/products/categories`);
  }

  getProductsByCategory(slug: string, limit = 10, skip = 0): Observable<ProductListResponse> {
    return this.http.get<ProductListResponse>(`${API_BASE_URL}/products/category/${slug}`, {
      params: this.paginationParams(limit, skip)
    });
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${API_BASE_URL}/products/${id}`);
  }

  addProduct(product: ProductCreateRequest): Observable<Product> {
    return this.http.post<Product>(`${API_BASE_URL}/products/add`, product);
  }

  updateProduct(id: number, product: ProductUpdateRequest): Observable<Product> {
    return this.http.put<Product>(`${API_BASE_URL}/products/${id}`, product);
  }

  deleteProduct(id: number): Observable<DeleteProductResponse> {
    return this.http.delete<DeleteProductResponse>(`${API_BASE_URL}/products/${id}`);
  }

  private paginationParams(limit: number, skip: number): HttpParams {
    return new HttpParams().set('limit', limit).set('skip', skip);
  }
}
