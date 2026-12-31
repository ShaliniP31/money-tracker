import { Component } from '@angular/core';
import { Toolbar } from '../../shared/components/common/toolbar/toolbar';
import { ToolbarButtonInterface } from '../../shared/components/common/toolbar/toolbar-button-interface';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-category',
  imports: [Toolbar, ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {

  toolbarButtons: ToolbarButtonInterface[] = [
    { label: 'Save', action: 'Save', link: null },
    { label: 'Clear', action: 'Clear', link: null },
    { label: 'Close', action: null, link: '/' }
  ];

  selectItems = [
    {"ttype_id":0, "ttype_val":"Income"},
    {"ttype_id":1, "ttype_val":"Expense"},
    {"ttype_id":2, "ttype_val":"Both"}
  ]

  onButtonClick(action: string) {
    if (action == 'Save') {

    } else if (action == 'Clear') {

    }
  }

}
