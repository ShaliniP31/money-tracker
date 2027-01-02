import { Component, inject, OnInit, signal } from '@angular/core';
import { Toolbar } from '../../shared/components/common/toolbar/toolbar';
import { ToolbarButtonInterface } from '../../shared/components/common/toolbar/toolbar-button-interface';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RefService } from '../../shared/services/ref-service';
import { RefTransactionType } from '../../shared/services/ref-service';
import { CategoryRequest, CategoryService } from '../../shared/services/category-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-category',
  imports: [Toolbar, ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory implements OnInit {

  private refService = inject(RefService);
  private categoryService = inject(CategoryService);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  toolbarButtons: ToolbarButtonInterface[] = [
    { label: 'Save', action: 'Save', link: null },
    { label: 'Clear', action: 'Clear', link: null },
    { label: 'Close', action: null, link: '/' }
  ];

  selectItems = signal<RefTransactionType[]>([]);

  form = this.fb.group({
    name: ['', Validators.required],
    rtt: ['', Validators.required],
    desc: ['']
  })

  ngOnInit() {
    this.refService.getAllTransactionTypes().subscribe({
      next: (data) => {
        this.selectItems.set(data);
      },
      error: (err) => {
        console.error('Failed to load categories', err);
      },
    });
  }

  onButtonClick(action: string) {
    if (action === 'Save') {
      this.submitForm();
    } else if (action === 'Clear') {
      this.clearForm();
    }
  }

  submitForm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const selectedRtt = raw.rtt;

    const request: CategoryRequest = {
      name: raw.name ?? '',
      rtt_id: Number(selectedRtt),
      description: raw.desc ?? ''
    };

    this.categoryService.saveCategory(request).subscribe({
      next: (saved) => {
        this.form.reset();
        this.router.navigate(["/"]);
      },
      error: (err) => console.error('Save failed:', err)
    });
  }

  clearForm() {
    this.form.reset();
  }
}
