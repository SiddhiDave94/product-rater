import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="acc">
      <button
        type="button"
        class="acc__btn"
        (click)="toggle()"
        [attr.aria-expanded]="open"
        [attr.aria-controls]="panelId"
      >
        <span class="acc__title">{{ title }}</span>
        <span class="acc__icon" aria-hidden="true">{{ open ? '▾' : '▸' }}</span>
      </button>

      <div
        class="acc__panel"
        [id]="panelId"
        role="region"
        [attr.aria-label]="title"
        *ngIf="open"
      >
        <ng-content></ng-content>
      </div>
    </section>
  `,
  styleUrls: ['./accordion.scss'],
})
export class AccordionComponent implements OnChanges {
  @Input() title = 'Details';

  /** Key that changes when the product changes so accordion resets */
  @Input() resetKey: string | number = '';

  open = false;
  panelId = this.makeId();

  ngOnChanges(changes: SimpleChanges) {
    if (changes['resetKey'] && !changes['resetKey'].firstChange) {
      this.open = false;         // close on product change
      this.panelId = this.makeId(); // keep aria-controls unique
    }
  }

  toggle() {
    this.open = !this.open;
  }

  private makeId() {
    return `acc-${Math.random().toString(16).slice(2)}`;
  }
}