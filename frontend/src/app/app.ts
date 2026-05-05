import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Article } from './models/article.model';
import { ArticleService, CreateArticlePayload } from './services/article.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly categorias = ['tecnología', 'ropa', 'otros'];
  protected readonly imageBaseUrl = 'http://localhost:3000/articles/';

  protected articulos: Article[] = [];
  protected articuloSeleccionado: Article | null = null;
  protected cargando = false;
  protected mensaje = '';
  protected error = '';

  protected nuevoArticulo: CreateArticlePayload = {
    titulo: '',
    descripcion: '',
    precio: 0,
    categoria: 'otros',
    imagen: null
  };

  protected edicion = {
    precio: 0,
    descripcion: ''
  };

  constructor(
    private readonly articleService: ArticleService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarArticulos();
  }

  protected cargarArticulos(): void {
    this.cargando = true;
    this.error = '';
    this.articleService.getAll().subscribe({
      next: (response) => {
        this.articulos = response.data ?? [];
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err?.error?.error ?? 'No se pudo cargar la lista de artículos';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  protected seleccionarArticulo(id: string): void {
    this.articleService.getById(id).subscribe({
      next: (response) => {
        this.articuloSeleccionado = response.data;
        this.edicion.precio = response.data.precio;
        this.edicion.descripcion = response.data.descripcion ?? '';
        this.error = '';
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err?.error?.error ?? 'No se pudo obtener el detalle del artículo';
        this.cdr.markForCheck();
      }
    });
  }

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.nuevoArticulo.imagen = input.files?.[0] ?? null;
  }

  protected crearArticulo(): void {
    this.mensaje = '';
    this.error = '';

    this.articleService.create(this.nuevoArticulo).subscribe({
      next: () => {
        this.mensaje = 'Artículo creado correctamente';
        this.resetFormulario();
        this.cargarArticulos();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err?.error?.error ?? 'No se pudo crear el artículo';
        this.cdr.markForCheck();
      }
    });
  }

  protected actualizarArticulo(id: string): void {
    this.mensaje = '';
    this.error = '';

    this.articleService.update(id, this.edicion).subscribe({
      next: (response) => {
        this.mensaje = 'Artículo actualizado correctamente';
        this.articuloSeleccionado = response.data;
        this.cargarArticulos();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err?.error?.error ?? 'No se pudo actualizar el artículo';
        this.cdr.markForCheck();
      }
    });
  }

  protected eliminarArticulo(id: string): void {
    this.mensaje = '';
    this.error = '';

    this.articleService.delete(id).subscribe({
      next: () => {
        this.mensaje = 'Artículo eliminado';
        if (this.articuloSeleccionado?._id === id) {
          this.articuloSeleccionado = null;
        }
        this.cargarArticulos();
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err?.error?.error ?? 'No se pudo eliminar el artículo';
        this.cdr.markForCheck();
      }
    });
  }

  protected getImagenUrl(filename: string | null | undefined): string {
    if (!filename) {
      return '';
    }
    return `${this.imageBaseUrl}${filename}`;
  }

  private resetFormulario(): void {
    this.nuevoArticulo = {
      titulo: '',
      descripcion: '',
      precio: 0,
      categoria: 'otros',
      imagen: null
    };
  }
}
