import { Component } from '@angular/core';
import { SelectComponent } from './shared/components/select/select.component';
import { SelectOption, SelectConfig, SelectOutput } from './shared/components/select/select.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [SelectComponent, CommonModule]
})
export class AppComponent {
  // Daha zengin örnek veri
  products: SelectOption[] = [
    { 
      id: 1, 
      label: 'MacBook Pro 14"', 
      value: 'macbook-pro-14',
      price: 2499,
      stock: 25,
      category: 'Electronics',
      brand: 'Apple',
      description: 'High-performance laptop with M2 Pro chip'
    },
    { 
      id: 2, 
      label: 'iPhone 15 Pro', 
      value: 'iphone-15-pro',
      price: 1199,
      stock: 150,
      category: 'Electronics',
      brand: 'Apple',
      description: 'Latest iPhone with titanium design'
    },
    { 
      id: 3, 
      label: 'Samsung Galaxy S24', 
      value: 'galaxy-s24',
      price: 899,
      stock: 80,
      category: 'Electronics',
      brand: 'Samsung',
      description: 'Android flagship with AI features'
    },
    { 
      id: 4, 
      label: 'Dell XPS 13', 
      value: 'dell-xps-13',
      price: 1299,
      stock: 45,
      category: 'Electronics',
      brand: 'Dell',
      description: 'Compact laptop with premium build'
    },
    { 
      id: 5, 
      label: 'iPad Air', 
      value: 'ipad-air',
      price: 599,
      stock: 120,
      category: 'Electronics',
      brand: 'Apple',
      description: 'Versatile tablet for work and play'
    },
    { 
      id: 6, 
      label: 'Sony WH-1000XM5', 
      value: 'sony-headphones',
      price: 399,
      stock: 75,
      category: 'Audio',
      brand: 'Sony',
      description: 'Premium noise-canceling headphones'
    },
    { 
      id: 7, 
      label: 'Nintendo Switch OLED', 
      value: 'nintendo-switch-oled',
      price: 349,
      stock: 200,
      category: 'Gaming',
      brand: 'Nintendo',
      description: 'Portable gaming console with OLED screen'
    },
    { 
      id: 8, 
      label: 'Logitech MX Master 3S', 
      value: 'logitech-mouse',
      price: 99,
      stock: 300,
      category: 'Accessories',
      brand: 'Logitech',
      description: 'Advanced wireless mouse for professionals'
    }
  ];

  selectConfig: SelectConfig = {
    placeholder: 'Select products...',
    multiple: true,
    searchable: true,
    returnKeys: ['id', 'price', 'stock', 'brand'] // İstenen alanları belirle
  };

  // Seçilen ürünlerin durumunu takip et
  selectedData: any[] = [];
  originalItems: SelectOption[] = [];
  lastActionMessage: string = '';

  onSelectionChange(event: SelectOutput) {
    this.selectedData = event.selectedData;
    this.originalItems = event.originalItems;
    
    // Log için konsol çıktısı
    console.log('📊 Seçilen ürünlerin istenen bilgileri:', event.selectedData);
    console.log('📋 Seçilen ürünlerin tüm bilgileri:', event.originalItems);
    
    // Son aksiyon mesajını güncelle
    if (event.selectedData.length === 0) {
      this.lastActionMessage = 'Tüm seçimler temizlendi';
    } else if (event.selectedData.length === 1) {
      this.lastActionMessage = `1 ürün seçildi`;
    } else {
      this.lastActionMessage = `${event.selectedData.length} ürün seçildi`;
    }
  }

  onDropdownOpened() {
    console.log('🔽 Select dropdown açıldı');
    this.lastActionMessage = 'Dropdown açıldı';
  }

  onDropdownClosed() {
    console.log('🔼 Select dropdown kapandı');
    this.lastActionMessage = 'Dropdown kapandı';
  }

  // Toplam değeri hesapla
  getTotalValue(): number {
    return this.selectedData.reduce((total, item) => total + (item.price || 0), 0);
  }

  // Toplam stok sayısını hesapla
  getTotalStock(): number {
    return this.selectedData.reduce((total, item) => total + (item.stock || 0), 0);
  }

  // Seçilen markaları getir
  getSelectedBrands(): string[] {
    const brands = this.selectedData
      .map(item => item.brand)
      .filter((brand, index, self) => brand && self.indexOf(brand) === index);
    return brands;
  }

  // Tüm seçimleri temizle
  clearAllSelections() {
    this.selectedData = [];
    this.originalItems = [];
    this.lastActionMessage = 'Tüm seçimler manuel olarak temizlendi';
    console.log('🗑️ Tüm seçimler temizlendi');
  }

  // JSON formatında göster
  getFormattedSelectedData(): string {
    return JSON.stringify(this.selectedData, null, 2);
  }

  getFormattedOriginalData(): string {
    return JSON.stringify(this.originalItems, null, 2);
  }
}