import { Component } from '@angular/core';
import { SelectComponent } from './shared/components/select/select.component';
import { SelectOption, SelectConfig, SelectOutput } from './shared/components/select/select.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: true,
  imports: [SelectComponent, CommonModule]
})
export class AppComponent {
  products: SelectOption[] = [
    { 
      id: 1, 
      label: 'Laptop', 
      value: 'laptop',
      price: 1000,
      stock: 50,
      category: 'Electronics'
    },
    { 
      id: 2, 
      label: 'Phone', 
      value: 'phone',
      price: 800,
      stock: 100,
      category: 'Electronics'
    }
  ];

  selectConfig: SelectConfig = {
    placeholder: 'Select products',
    multiple: true,
    searchable: true,
    returnKeys: ['id', 'price', 'stock'] // Sadece bu bilgileri almak istiyoruz
  };

  onSelectionChange(event: SelectOutput) {
    console.log('Seçilen ürünlerin istenen bilgileri:', event.selectedData);
    console.log('Seçilen ürünlerin tüm bilgileri:', event.originalItems);
  }
}