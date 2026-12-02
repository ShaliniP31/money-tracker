import { Component, signal } from '@angular/core';
import { Header } from './shared/components/common/header/header'
import { Footer } from './shared/components/common/footer/footer'
import { AddNew } from './modules/add-new/add-new';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Sidebar } from './shared/components/common/sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, AddNew, RouterOutlet, CommonModule, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
showSideBar = signal(true);
}
