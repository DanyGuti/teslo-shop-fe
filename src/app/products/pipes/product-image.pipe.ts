import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';
const baseUrl: string = environment.baseUrl;

@Pipe({
  name: 'productImage',
})
export class ProductImagePipe implements PipeTransform {
  transform(value: string | string[] | string | null): any {
    if (value === null) {
      return './assets/images/no-image.jpg';
    }
    if (!value || (Array.isArray(value) && value.length === 0)) {
      return './assets/images/no-image.jpg';
    }
    if (Array.isArray(value) && value.length > 1) {
      return `${baseUrl}/files/product/${value[0]}`;
    }
    if (typeof value === 'string' && value.startsWith('blob:')) {
      return value;
    }
    return `${baseUrl}/files/product/${value}`;
  }
}
