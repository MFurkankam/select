import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectOption, SelectConfig, SelectOutput } from './select.interface';

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class SelectComponent {
  @Input() options: SelectOption[] = [];
  @Input() selectedValues: any[] = [];
  @Input() config: SelectConfig = {
    placeholder: 'Select item',
    multiple: false,
    searchable: true,
    disabled: false,
    returnKeys: ['id', 'value']
  };

  @Output() selectionChange = new EventEmitter<SelectOutput>();
  @Output() opened = new EventEmitter<void>();
  @Output() closed = new EventEmitter<void>();

  selectedItems: SelectOption[] = [];
  filteredOptions: SelectOption[] = [];
  searchText: string = '';
  isOpen: boolean = false;

  private formatOutput(): SelectOutput {
    const returnKeys = this.config.returnKeys || ['id', 'value'];
    
    const selectedData = this.selectedItems.map(item => {
      if (returnKeys.length === 0) {
        return item; // Tüm veriyi döndür
      }

      const formattedItem: any = {};
      returnKeys.forEach(key => {
        if (key in item) {
          formattedItem[key] = item[key];
        }
      });
      return formattedItem;
    });

    return {
      selectedData,
      originalItems: this.selectedItems // Orijinal veriyi de gönder
    };
  }

  selectOption(option: SelectOption) {
    if (!this.config.multiple) {
      this.selectedItems = [option];
      this.isOpen = false;
    } else {
      if (!this.selectedItems.some(item => item.id === option.id)) {
        this.selectedItems.push(option);
      }
    }
    this.filterOptions();
    this.selectionChange.emit(this.formatOutput());
  }

  removeOption(option: SelectOption) {
    this.selectedItems = this.selectedItems.filter(item => item.id !== option.id);
    this.filterOptions();
    this.selectionChange.emit(this.formatOutput());
  }

  filterOptions() {
    if (!this.searchText) {
      this.filteredOptions = this.options.filter(option => 
        !this.selectedItems.some(item => item.id === option.id)
      );
      return;
    }
    
    const searchTextNormalized = this.searchText.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[İı]/g, 'i'); // Türkçe İ/ı karakterleri için özel işlem

    this.filteredOptions = this.options.filter(option => {
      const labelNormalized = option.label.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[İı]/g, 'i');

      return labelNormalized.includes(searchTextNormalized) &&
        !this.selectedItems.some(item => item.id === option.id);
    });
  }

  toggleDropdown() {
    if (!this.config.disabled) {
      this.isOpen = !this.isOpen;
      if (this.isOpen) {
        this.opened.emit();
      } else {
        this.closed.emit();
      }
    }
  }

  onClickOutside() {
    this.isOpen = false;
  }
}