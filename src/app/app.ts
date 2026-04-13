import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    RouterOutlet,
    MatToolbarModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatSelectModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {

  // 🔹 SIGNAL PRINCIPAL (lista de actividades)
  actividades = signal<any[]>([]);

  // 🔹 SIGNAL PARA FILTRO
  filtro = signal<'todas' | 'pendientes' | 'completadas'>('todas');

  // 🔹 MODELO DEL FORMULARIO
  nuevaActividad = {
    nombre: '',
    materia: '',
    fecha: '',
    prioridad: ''
  };

  // 🔹 AGREGAR ACTIVIDAD
  agregarActividad() {
    // Validación
    if (!this.nuevaActividad.nombre ||
        !this.nuevaActividad.materia ||
        !this.nuevaActividad.fecha ||
        !this.nuevaActividad.prioridad) return;

    // Insertar al inicio
    this.actividades.update(lista => [
      {
        ...this.nuevaActividad,
        estado: false // pendiente por defecto
      },
      ...lista
    ]);

    // Limpiar formulario
    this.nuevaActividad = {
      nombre: '',
      materia: '',
      fecha: '',
      prioridad: ''
    };
  }

  // 🔹 ELIMINAR
  eliminar(index: number) {
    this.actividades.update(lista => lista.filter((_, i) => i !== index));
  }

  // 🔹 CAMBIAR ESTADO
  toggleEstado(index: number) {
    this.actividades.update(lista => {
      lista[index].estado = !lista[index].estado;
      return [...lista];
    });
  }

  // 🔹 COMPUTED (OBLIGATORIO)
  total = computed(() => this.actividades().length);

  pendientes = computed(() =>
    this.actividades().filter(a => !a.estado).length
  );

  completadas = computed(() =>
    this.actividades().filter(a => a.estado).length
  );

  // 🔹 FILTRO DINÁMICO
  actividadesFiltradas = computed(() => {
    switch (this.filtro()) {
      case 'pendientes':
        return this.actividades().filter(a => !a.estado);
      case 'completadas':
        return this.actividades().filter(a => a.estado);
      default:
        return this.actividades();
    }
  });

  protected readonly title = signal('gestor-actividades-academicas');
}
