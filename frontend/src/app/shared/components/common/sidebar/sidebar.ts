import { Component, signal } from '@angular/core';
import { MenuItems } from '../../../constants/menu-items';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  sideBarMenu = MenuItems.SIDE_BAR_MENU;
  isExpanded = signal(false);
}
