import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario-product',
  imports: [],
  templateUrl: './FormularioProduct.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormularioProduct {

   productForm!: FormGroup;

  constructor(private readonly fb: FormBuilder) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      price: ['', [Validators.required, Validators.min(0.01)]],
      category: ['', Validators.required],
      description: ['', [Validators.maxLength(200)]]
    });
  }

  // Getters para simplificar la lectura de errores en el HTML actual
  get f() {
    return this.productForm.controls;
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      console.log('Producto listo para enviar:', this.productForm.value);
      // Aquí manejarías el envío (ej. a un servicio de Supabase o API REST)
      this.productForm.reset({
        name: '',
        price: '',
        category: '',
        description: ''
      });
    } else {
      this.productForm.markAllAsTouched();
    }
  }

}
