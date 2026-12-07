import { Component, signal } from '@angular/core';
import { MenuItems } from '../../../constants/menu-items';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  sideBarMenu = MenuItems.SIDE_BAR_MENU;
  isExpanded = signal(false);
}
