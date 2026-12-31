import { Component } from '@angular/core';
import { Toolbar } from '../../shared/components/common/toolbar/toolbar';
import { ToolbarButtonInterface } from '../../shared/components/common/toolbar/toolbar-button-interface';

@Component({
  selector: 'app-add-category',
  imports: [Toolbar],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {

  toolbarButtons: ToolbarButtonInterface[] = [
    { label: 'Save', action: 'Save', link: null },
    { label: 'Clear', action: 'Clear', link: null },
    { label: 'Close', action: null, link: '/' }
  ];


  onButtonClick(action: string) {
    if (action == 'Save') {

    } else if (action == 'Clear') {

    }
  }

}
