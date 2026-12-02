import { Component } from '@angular/core';
import { Header } from './shared/components/common/header/header'
import { Footer } from './shared/components/common/footer/footer'
import { AddNew } from './modules/add-new/add-new';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [Header, Footer, AddNew, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
