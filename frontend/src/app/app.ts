import { Component, signal } from '@angular/core';
import { Header } from './shared/components/common/header/header'
import { Footer } from './shared/components/common/footer/footer'
import { AddNew } from './modules/add-new/add-new';
import { RouterOutlet, Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Sidebar } from './shared/components/common/sidebar/sidebar';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, AddNew, RouterOutlet, CommonModule, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected showSideBar = signal(true);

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

        this.showSideBar.set(
          route.snapshot.data['showSideBar'] ?? false
        );
      });
  }
}
