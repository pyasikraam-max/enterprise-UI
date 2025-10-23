export interface MenuGroup {
  group: string;
  isExpanded: boolean;
  icon?: string; // Optional property for the icon of the menu group
  submenu: SubMenuItem[];
}

export interface SubMenuItem {
  item: string;
  icon?: string; // Optional property for the icon of the submenu item
  price: number;
  description: string;
  isExpanded?: boolean; // Optional property to control expansion state
  name?: string;
  submenu: any[]; // Optional property for the name of the submenu item
}
