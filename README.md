# ShopEasy – Product Catalog

A product catalog application built with **Angular 21** and **DummyJSON REST API** as part of the HTTP & API Integration assessment.

ShopEasy allows users to authenticate, browse products, search and filter the catalog, view product details, and perform add, edit, and delete operations.

## Features

### 1. Authentication
- Login using username and password with Angular Reactive Forms.
- Required-field validation.
- Login button disabled while the authentication request is running.
- Displays `Invalid username or password` for invalid credentials.
- Stores the access token in Local Storage.
- Fetches and displays the logged-in user's name.
- Logout clears the authentication token and returns to the login page.
- Redirects to login when the application is accessed without a valid stored token.

### 2. Product Catalog
- Displays product thumbnails, titles, prices, and ratings.
- Pagination using `limit`, `skip`, and `total`.
- Previous and Next navigation with page information.
- Product search using a 400 ms debounce.
- Category dropdown populated from the API.
- Filter products by category.
- Handles loading, error, empty, and data states.

### 3. Product Details
- Dedicated product detail route: `/products/:id`.
- Displays product images, description, price, stock, brand, and category.
- Handles unknown product IDs with a `Product not found` message and a back link.

### 4. Add, Edit and Delete Products
- Reusable product form for creating and editing products.
- Reactive form validation:
  - Title is required.
  - Price is required and must be greater than zero.
  - Category is required.
  - Description is optional.
- Confirmation before deleting a product.
- Displays success messages after successful operations.
- Updates the product list immediately using API responses.

### 5. HTTP Services and Type Safety
- `AuthService` handles authentication-related HTTP requests.
- `ProductService` handles product-related HTTP requests.
- HTTP requests are kept out of components.
- TypeScript interfaces are used for request and response data.
- No explicit TypeScript `any` types in the inspected application code.
- API base URL is maintained in one central location.
- Uses Angular `HttpParams` for query parameters.

### 6. HTTP Interceptors
**Authentication interceptor**
- Automatically attaches the `Authorization: Bearer <token>` header when a token exists.

**Error interceptor**
- Handles HTTP 401 by clearing the token and redirecting to login.
- Handles HTTP 0 and 5xx errors with the global message:

`Server problem, try again`

## Technologies Used

- Angular 21
- TypeScript
- HTML5
- CSS3
- Angular Reactive Forms
- Angular Router
- Angular HttpClient
- RxJS
- DummyJSON REST API

## API Integration

Base URL: `https://dummyjson.com`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/login` | User login |
| GET | `/auth/me` | Fetch current user |
| GET | `/products?limit=10&skip=0` | Paginated products |
| GET | `/products/search?q={query}` | Search products |
| GET | `/products/categories` | Fetch categories |
| GET | `/products/category/{slug}` | Filter by category |
| GET | `/products/{id}` | Fetch product details |
| POST | `/products/add` | Add a product |
| PUT | `/products/{id}` | Update a product |
| DELETE | `/products/{id}` | Delete a product |
| GET | `/http/500` | Test server error handling |

## Project Structure

```text
src/
└── app/
    ├── core/
    │   ├── constants/
    │   ├── models/
    │   ├── services/
    │   │   ├── auth.service.ts
    │   │   └── product.service.ts
    │   └── interceptors/
    │       ├── auth.interceptor.ts
    │       └── error.interceptor.ts
    │
    ├── features/
    │   ├── login/
    │   ├── product-list/
    │   ├── product-detail/
    │   └── product-form/
    │
    ├── app.config.ts
    └── app.routes.ts
```

## Getting Started

### Prerequisites
- Node.js
- npm
- Angular CLI (or use the local Angular CLI through npm)

### Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project directory:

```bash
cd ShopEasy
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

Open the application:

```text
http://localhost:4200
```

### Test Login Credentials

The following test credentials are provided in the assessment brief:

```text
Username: emilys
Password: emilyspass
```

## Testing Performed

The following functionality was manually tested:

- Successful login and invalid login handling.
- Username display and logout.
- Token removal and redirect to login.
- Authorization header in the browser Network tab.
- Product listing, search, category filtering, and pagination.
- Product detail view and unknown product handling.
- Add, edit, and delete operations.
- HTTP 401 authentication error handling.
- HTTP 500 global error message.
- HTTP 0 network error handling.
- Product-specific network error state.
- TypeScript code inspection for explicit `any` types.
- Code inspection for direct `HttpClient` usage in components.
- Production build using `npm run build`.

## Important API Limitation

This project uses DummyJSON, which simulates product creation, updates, and deletion.

The API returns successful responses for POST, PUT, and DELETE operations, but does not permanently save these changes on the server.

Therefore:
- Newly added products appear in the current application list.
- Edited products display their updated values immediately.
- Deleted products are removed from the current application list.
- Refreshing the application may restore the original server data.

This behaviour is expected and is part of the assessment API's design.

## Known Limitations and Possible Improvements

- Product modifications are not persistent because DummyJSON simulates write operations.
- Nested subscriptions identified during code inspection could be refactored into more composable RxJS flows.
- Further improvements could include automated unit tests and additional route protection.

## Assignment Scope

The project implements the six mandatory requirement areas:

- R1 – Login page
- R2 – Product list
- R3 – Product detail
- R4 – Add, edit and delete
- R5 – Services and types
- R6 – HTTP interceptors

Optional bonus features are not presented as completed requirements.

---

## Screenshots

<img width="1906" height="915" alt="image" src="https://github.com/user-attachments/assets/f712956e-d677-4ce3-b4ce-b202164eb2d3" />

<img width="1901" height="916" alt="image" src="https://github.com/user-attachments/assets/4d1f76c4-0844-445f-b071-8e713a7932a7" />

<img width="1901" height="917" alt="image" src="https://github.com/user-attachments/assets/a01318ff-0a15-49b5-8373-670eda529355" />

<img width="1902" height="906" alt="image" src="https://github.com/user-attachments/assets/70105dab-1a47-4fdf-a2f1-ead3d84ecd5f" />

<img width="1897" height="921" alt="image" src="https://github.com/user-attachments/assets/2abd18b4-1162-46fc-99ad-e39617a118e8" />






**Developed as part of the ShopEasy HTTP & API Integration assessment.**
