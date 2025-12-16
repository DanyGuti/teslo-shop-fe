import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCarouselComponent } from '@products/components/product-carousel/product-carousel.component';
import { ProductService } from '@products/services/products.service';

@Component({
  selector: 'app-product-page',
  imports: [ProductCarouselComponent],
  templateUrl: './product-page.component.html',
})
export class ProductPageComponent {
  productsService = inject(ProductService);
  private route = inject(ActivatedRoute);

  slug = computed(() => this.route.snapshot.paramMap.get('idSlug'));
  productResource = rxResource({
    request: () => ({ slug: this.slug() }),
    loader: ({ request }) => {
      return this.productsService.getProduct(request.slug || '');
    },
  });
}
