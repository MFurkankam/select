export interface SelectOption {
  id: string | number;
  label: string;
  value: any;
  [key: string]: any; // Dinamik olarak ekstra özellikler eklenebilir
}

export interface SelectConfig {
  placeholder?: string;
  multiple?: boolean;
  searchable?: boolean;
  disabled?: boolean;
  returnKeys?: string[]; // Hangi değerlerin döneceğini belirleyen array
}

export interface SelectOutput {
  selectedData: any[];
  originalItems: SelectOption[];
}