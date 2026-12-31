import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarButtonInterface } from './toolbar-button-interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-toolbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.css',
})
export class Toolbar {
  buttons = input.required<ToolbarButtonInterface[]>();
  buttonClick = output<string>();

  onButtonClick(action: string) {
    this.buttonClick.emit(action);
  }
}
