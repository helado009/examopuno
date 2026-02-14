import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {

  productos$ : any;
  editando = false;
  idEditar = '';

  constructor(private fb: FormBuilder,
              private productoService: ProductoService) {}

  ngOnInit() {
    this.productos$ = this.productoService.obtenerProductos();
  }

  formulario = this.fb.group({
    nombre: ['', Validators.required],
    precio: [0, [Validators.required, Validators.min(1)]],
    stock: [0, [Validators.required, Validators.min(1)]],
    categoria: ['', Validators.required]
  });

  guardar() {
    if (this.formulario.valid) {

      if (this.editando) {
        this.productoService.actualizarProducto(this.idEditar, this.formulario.value);
        this.editando = false;
        this.idEditar = '';
      } else {
        this.productoService.agregarProducto(this.formulario.value);
      }

      this.formulario.reset();
    }
  }

  eliminar(id: string) {
    this.productoService.eliminarProducto(id);
  }

  editar(producto: any) {
    this.formulario.patchValue(producto);
    this.editando = true;
    this.idEditar = producto.id;
  }

}
