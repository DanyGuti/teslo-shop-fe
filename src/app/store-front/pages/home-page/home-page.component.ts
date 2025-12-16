import { Component, inject } from '@angular/core';
import { ProductService } from '@products/services/products.service';
// import { ProductCardComponent } from '../../../products/components/product-card/product-card.component';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductsListComponent } from '@products/components/products-list.component/products-list.component';
import { PaginationComponent } from '@shared/components/pagination/pagination.component';
import { PaginationService } from '@shared/components/pagination/pagination.service';

@Component({
  selector: 'app-home-page',
  imports: [ProductsListComponent, PaginationComponent],
  templateUrl: './home-page.component.html',
})
export default class HomePageComponent {
  productsService = inject(ProductService);
  paginationService = inject(PaginationService);

  productResource = rxResource({
    request: () => ({ page: this.paginationService.currentPage() - 1 }),
    loader: ({ request }) => {
      return this.productsService.getProducts({
        offset: request.page * 9,
      });
    },
  });
}
