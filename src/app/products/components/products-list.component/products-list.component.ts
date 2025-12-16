import { Component, input } from '@angular/core';
import { ProductsResponse } from '@products/interfaces/product-response.interface';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'products-list',
  imports: [ProductCardComponent],
  templateUrl: './products-list.component.html',
})
export class ProductsListComponent {
  products = input.required<ProductsResponse | undefined>();
}
