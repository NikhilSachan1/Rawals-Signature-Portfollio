import { Component, effect, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PRODUCTS, ProductId } from '../../core/products';
import { whatsappLink } from '../../core/site';
import { Icon } from '../../shared/icon/icon';

const notBlank = Validators.pattern(/\S/);

@Component({
  selector: 'app-enquiry-form',
  imports: [ReactiveFormsModule, Icon],
  templateUrl: './enquiry-form.html',
  styleUrl: './enquiry-form.css',
})
export class EnquiryForm {
  /** Product to preselect, from /contact?product=turmeric. Unknown or missing means red chilli. */
  readonly product = input<string>();

  protected readonly products = PRODUCTS.filter((product) => !product.comingSoon);
  protected readonly selected = signal<ReadonlySet<ProductId>>(new Set<ProductId>(['red-chilli']));
  protected readonly submitted = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, notBlank]],
    business: '',
    city: ['', [Validators.required, notBlank]],
    quantity: [null as number | null, [Validators.required, Validators.min(1)]],
    unit: 'Quintal',
    note: '',
  });

  constructor() {
    effect(() => {
      const match = this.products.find((product) => product.id === this.product());
      this.selected.set(new Set<ProductId>([match?.id ?? 'red-chilli']));
    });
  }

  protected toggle(id: ProductId): void {
    this.selected.update((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }

  protected invalid(field: 'name' | 'city' | 'quantity'): boolean {
    return this.submitted() && this.form.controls[field].invalid;
  }

  protected submit(formElement: HTMLFormElement): void {
    this.submitted.set(true);
    if (this.form.invalid || !this.selected().size) {
      const target = this.selected().size ? 'input.ng-invalid' : 'input[type=checkbox]';
      formElement.querySelector<HTMLInputElement>(target)?.focus();
      return;
    }

    const { name, business, city, quantity, unit, note } = this.form.getRawValue();
    const products = this.products.filter((product) => this.selected().has(product.id)).map((product) => product.name);
    const lines = [
      'Hello F2Y, I would like a bulk quote.',
      '',
      `Product: ${products.join(', ')}`,
      `Quantity: ${quantity} ${unit}`,
      `Name: ${name.trim()}`,
      `City: ${city.trim()}`,
    ];
    if (business.trim()) lines.push(`Business: ${business.trim()}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);

    window.open(whatsappLink(lines.join('\n')), '_blank', 'noopener');
  }
}
