export interface LinkProps {
  href: string;
  text: string;
  isActive?: boolean;
}

export interface MenuProps {
  isOpen: boolean;
  onCloseMenu: () => void;
}

export interface MenuButtonProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

