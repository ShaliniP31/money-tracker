import { Component, signal } from '@angular/core';
import { MenuItems } from '../../shared/constants/menu-items';

@Component({
  selector: 'app-add-new',
  imports: [],
  templateUrl: './add-new.html',
  styleUrl: './add-new.css',
})
export class AddNew {
  addNewMenu = MenuItems.ADD_NEW_MENU;
  showAddList = signal(false);
}
