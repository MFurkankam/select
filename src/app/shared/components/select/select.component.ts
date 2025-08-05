import { Component, Input, Output, EventEmitter, HostListener, OnInit } from '@angular/core';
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
export class SelectComponent implements OnInit {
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

  ngOnInit() {
    this.initializeComponent();
  }

  // Click outside listener eklendi
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    const selectContainer = target.closest('.select-container');
    
    if (!selectContainer && this.isOpen) {
      this.closeDropdown();
    }
  }

  private initializeComponent() {
    try {
      // Başlangıç değerlerini ayarla
      this.filteredOptions = [...this.options];
      
      // Eğer selectedValues varsa, bunları selectedItems'a dönüştür
      if (this.selectedValues && this.selectedValues.length > 0) {
        this.selectedItems = this.options.filter(option => 
          this.selectedValues.some(value => 
            typeof value === 'object' ? value.id === option.id : value === option.value
          )
        );
      }
    } catch (error) {
      console.error('Select component initialization error:', error);
    }
  }

  private formatOutput(): SelectOutput {
    try {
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
        originalItems: [...this.selectedItems] // Shallow copy
      };
    } catch (error) {
      console.error('Format output error:', error);
      return {
        selectedData: [],
        originalItems: []
      };
    }
  }

  selectOption(option: SelectOption) {
    try {
      if (!option || this.config.disabled) {
        return;
      }

      if (!this.config.multiple) {
        this.selectedItems = [option];
        this.closeDropdown();
      } else {
        // Multi-select için duplicate kontrolü
        const exists = this.selectedItems.some(item => item.id === option.id);
        if (!exists) {
          this.selectedItems = [...this.selectedItems, option];
        }
      }
      
      this.updateFilteredOptions();
      this.emitSelectionChange();
    } catch (error) {
      console.error('Select option error:', error);
    }
  }

  removeOption(option: SelectOption) {
    try {
      if (!option || this.config.disabled) {
        return;
      }

      this.selectedItems = this.selectedItems.filter(item => item.id !== option.id);
      this.updateFilteredOptions();
      this.emitSelectionChange();
    } catch (error) {
      console.error('Remove option error:', error);
    }
  }

  filterOptions() {
    try {
      this.updateFilteredOptions();
    } catch (error) {
      console.error('Filter options error:', error);
    }
  }

  private updateFilteredOptions() {
    if (!this.searchText.trim()) {
      // Multi-select için seçili olmayan option'ları göster
      if (this.config.multiple) {
        this.filteredOptions = this.options.filter(option => 
          !this.selectedItems.some(selected => selected.id === option.id)
        );
      } else {
        this.filteredOptions = [...this.options];
      }
      return;
    }
    
    const searchTextNormalized = this.normalizeText(this.searchText);

    this.filteredOptions = this.options.filter(option => {
      const labelNormalized = this.normalizeText(option.label);
      const matchesSearch = labelNormalized.includes(searchTextNormalized);
      
      // Multi-select için zaten seçili olan item'ları gösterme
      if (this.config.multiple) {
        const notSelected = !this.selectedItems.some(item => item.id === option.id);
        return matchesSearch && notSelected;
      }
      
      return matchesSearch;
    });
  }

  private normalizeText(text: string): string {
    return text.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[İı]/g, 'i')
      .replace(/[Şş]/g, 's')
      .replace(/[Ğğ]/g, 'g')
      .replace(/[Üü]/g, 'u')
      .replace(/[Öö]/g, 'o')
      .replace(/[Çç]/g, 'c');
  }

  toggleDropdown() {
    if (this.config.disabled) {
      return;
    }

    if (this.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }

  private openDropdown() {
    this.isOpen = true;
    this.searchText = ''; // Search'ü temizle
    this.updateFilteredOptions();
    this.opened.emit();
  }

  private closeDropdown() {
    this.isOpen = false;
    this.searchText = ''; // Search'ü temizle
    this.closed.emit();
  }

  private emitSelectionChange() {
    const output = this.formatOutput();
    this.selectionChange.emit(output);
  }

  // TrackBy fonksiyonu performans için
  trackByFn(index: number, item: SelectOption): any {
    return item.id;
  }

  // Option seçili mi kontrol et
  isSelected(option: SelectOption): boolean {
    return this.selectedItems.some(item => item.id === option.id);
  }

  // Klavye navigasyonu için
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (this.config.disabled) {
      return;
    }

    switch (event.key) {
      case 'Escape':
        if (this.isOpen) {
          this.closeDropdown();
          event.preventDefault();
        }
        break;
      case 'Enter':
      case ' ':
        if (!this.isOpen) {
          this.openDropdown();
          event.preventDefault();
        }
        break;
    }
  }
}