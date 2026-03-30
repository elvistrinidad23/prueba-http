import { Component, OnInit } from '@angular/core';
import { HttpService } from '../services/http.service';

/**
 * HomePage – Página Principal
 * ============================
 * Implementa la práctica guiada del Módulo 08 – Peticiones HTTP.
 *
 * Contiene:
 *  - Listado de usuarios cargados desde randomuser.me (GET)
 *  - Formulario para crear usuario (POST)
 *  - Formulario para actualizar usuario completo (PUT)
 *  - Formulario para actualización parcial (PATCH)
 *  - Botón para eliminar usuario (DELETE)
 *  - Panel de respuesta que muestra el resultado de cada llamada
 */
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {
  // ── Estado general ────────────────────────────────────────────────────────

  /** Arreglo que almacena los usuarios devueltos por el GET */
  usuarios: any[] = [];

  /** Cantidad de usuarios a solicitar */
  cantidadUsuarios: number = 10;

  /** Pestaña activa en la UI */
  activeTab: string = 'get';

  /** Indica si hay una petición en curso */
  cargando: boolean = false;

  /** Almacena la respuesta de la última petición HTTP */
  respuesta: any = null;

  /** Mensaje de estado de la operación */
  mensajeEstado: string = '';

  /** Color del mensaje: success | danger | warning */
  colorEstado: string = 'success';

  // ── Datos para POST ───────────────────────────────────────────────────────
  nuevoUsuario = {
    name: '',
    email: '',
    phone: '',
    website: '',
  };

  // ── Datos para PUT ────────────────────────────────────────────────────────
  usuarioPut = {
    id: 1,
    name: '',
    email: '',
    phone: '',
    website: '',
    company: '',
  };

  // ── Datos para PATCH ──────────────────────────────────────────────────────
  usuarioPatch = {
    id: 1,
    email: '',
  };

  // ── Datos para DELETE ─────────────────────────────────────────────────────
  idEliminar: number = 1;

  /**
   * Constructor – Inyección del HttpService
   *
   * Angular inyecta automáticamente la instancia del servicio
   * gracias a que lo registramos como Provider en AppModule.
   */
  constructor(private http: HttpService) {}

  ngOnInit(): void {
    // Cargamos usuarios al iniciar la página
    this.cargarUsuarios();
  }

  // ─────────────────────────────────────────────────────────────────────────
  // GET – Cargar usuarios
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * cargarUsuarios()
   * ----------------
   * Invoca el método loadUsers() del servicio.
   * Nos suscribimos al Observable para recibir la respuesta.
   *
   * El método .subscribe() acepta dos funciones:
   *  1. Función de éxito (res)   → procesa los datos recibidos
   *  2. Función de error (error) → maneja errores de red o del servidor
   */
  cargarUsuarios(): void {
    this.cargando = true;
    this.usuarios = [];
    this.respuesta = null;

    this.http.loadUsers(this.cantidadUsuarios).subscribe(
      (res: any) => {
        // La API retorna { results: [...], info: {...} }
        this.usuarios = res.results;
        this.respuesta = res;
        this.mostrarEstado(`✅ GET exitoso – ${this.usuarios.length} usuarios cargados`, 'success');
        this.cargando = false;
      },
      (error: any) => {
        console.error('Error GET:', error);
        this.mostrarEstado('❌ Error al cargar usuarios', 'danger');
        this.cargando = false;
      }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // POST – Crear usuario
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * crearUsuario()
   * --------------
   * Envía los datos del formulario al servidor mediante POST.
   * Los datos viajan en el body de la petición en formato JSON.
   */
  crearUsuario(): void {
    if (!this.nuevoUsuario.name || !this.nuevoUsuario.email) {
      this.mostrarEstado('⚠️ Nombre y email son obligatorios', 'warning');
      return;
    }

    this.cargando = true;
    this.respuesta = null;

    this.http.createUser(this.nuevoUsuario).subscribe(
      (res: any) => {
        this.respuesta = res;
        this.mostrarEstado(`✅ POST exitoso – Usuario creado con ID: ${res.id}`, 'success');
        this.cargando = false;
        // Limpiar formulario
        this.nuevoUsuario = { name: '', email: '', phone: '', website: '' };
      },
      (error: any) => {
        console.error('Error POST:', error);
        this.mostrarEstado('❌ Error al crear usuario', 'danger');
        this.cargando = false;
      }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PUT – Actualizar usuario completo
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * actualizarUsuario()
   * --------------------
   * Reemplaza TODOS los campos del usuario con el ID indicado.
   * Si falta algún campo, el servidor lo elimina o lo deja vacío.
   */
  actualizarUsuario(): void {
    if (!this.usuarioPut.name || !this.usuarioPut.email) {
      this.mostrarEstado('⚠️ Nombre y email son obligatorios', 'warning');
      return;
    }

    this.cargando = true;
    this.respuesta = null;

    const datos = {
      name: this.usuarioPut.name,
      email: this.usuarioPut.email,
      phone: this.usuarioPut.phone,
      website: this.usuarioPut.website,
      company: { name: this.usuarioPut.company },
    };

    this.http.updateUser(this.usuarioPut.id, datos).subscribe(
      (res: any) => {
        this.respuesta = res;
        this.mostrarEstado(`✅ PUT exitoso – Usuario ID ${this.usuarioPut.id} actualizado completamente`, 'success');
        this.cargando = false;
      },
      (error: any) => {
        console.error('Error PUT:', error);
        this.mostrarEstado('❌ Error al actualizar usuario', 'danger');
        this.cargando = false;
      }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PATCH – Actualización parcial
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * actualizarParcial()
   * --------------------
   * Modifica SOLO el campo email del usuario indicado.
   * Solo se envía el campo que queremos cambiar.
   */
  actualizarParcial(): void {
    if (!this.usuarioPatch.email) {
      this.mostrarEstado('⚠️ El email es obligatorio', 'warning');
      return;
    }

    this.cargando = true;
    this.respuesta = null;

    this.http.patchUser(this.usuarioPatch.id, { email: this.usuarioPatch.email }).subscribe(
      (res: any) => {
        this.respuesta = res;
        this.mostrarEstado(`✅ PATCH exitoso – Email del usuario ID ${this.usuarioPatch.id} actualizado`, 'success');
        this.cargando = false;
      },
      (error: any) => {
        console.error('Error PATCH:', error);
        this.mostrarEstado('❌ Error en actualización parcial', 'danger');
        this.cargando = false;
      }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // DELETE – Eliminar usuario
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * eliminarUsuario()
   * ------------------
   * Elimina el recurso indicado por ID.
   * No requiere body, el ID va en la URL.
   */
  eliminarUsuario(): void {
    this.cargando = true;
    this.respuesta = null;

    this.http.deleteUser(this.idEliminar).subscribe(
      (res: any) => {
        this.respuesta = { mensaje: `Usuario ID ${this.idEliminar} eliminado`, respuestaServidor: res };
        this.mostrarEstado(`✅ DELETE exitoso – Usuario ID ${this.idEliminar} eliminado`, 'success');
        this.cargando = false;
      },
      (error: any) => {
        console.error('Error DELETE:', error);
        this.mostrarEstado('❌ Error al eliminar usuario', 'danger');
        this.cargando = false;
      }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Helpers
  // ─────────────────────────────────────────────────────────────────────────

  mostrarEstado(mensaje: string, color: string): void {
    this.mensajeEstado = mensaje;
    this.colorEstado = color;
  }

  cambiarTab(tab: string): void {
    this.activeTab = tab;
    this.respuesta = null;
    this.mensajeEstado = '';
  }

  /** Formatea el objeto respuesta como JSON legible */
  get respuestaJson(): string {
    return this.respuesta ? JSON.stringify(this.respuesta, null, 2) : '';
  }

  /** Nombre completo del usuario */
  nombreCompleto(usuario: any): string {
    return `${usuario.name.first} ${usuario.name.last}`;
  }
}
