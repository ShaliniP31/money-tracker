import { Component, signal } from '@angular/core';
import { MenuItems } from '../../shared/constants/menu-items';
import { RouterLink, Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-add-new',
  imports: [RouterLink],
  templateUrl: './add-new.html',
  styleUrl: './add-new.css',
})
export class AddNew {
  addNewMenu = MenuItems.ADD_NEW_MENU;
  showAddList = signal(false);
  showAddButton = signal(true);

  // Added to check for required routing data
  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        let route = this.activatedRoute;

        while (route.firstChild) {
          route = route.firstChild;
        }

        this.showAddButton.set(
          route.snapshot.data['showAddButton'] ?? false
        );
      });
  }
}
