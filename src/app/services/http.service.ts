import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

/**
 * HttpService – Servicio de Peticiones HTTP
 * =========================================
 * Creado con: ionic g service services/http
 *
 * Este servicio centraliza TODAS las llamadas HTTP de la aplicación.
 * Utiliza el HttpClient de Angular para realizar peticiones REST.
 *
 * Módulo 08 – Videos 01, 02, 03, 04:
 *  - Video 01: Creación del proyecto Ionic y configuración inicial
 *  - Video 02: Registro de HttpClientModule en AppModule y creación del servicio
 *  - Video 03: Creación de los métodos (loadUsers, etc.)
 *  - Video 04: Ajustes finales y pruebas
 *
 * API utilizada: https://randomuser.me  (genera datos de usuarios aleatorios)
 */
@Injectable({
  providedIn: 'root',
})
export class HttpService {
  /** URL base de la API Random User */
  private apiUrl: string = environment.apiUrl;

  /**
   * Constructor – Inyección de HttpClient
   *
   * Al declarar "public http: HttpClient" dentro del constructor,
   * Angular inyecta automáticamente una instancia de HttpClient
   * que podemos usar en todos los métodos del servicio.
   */
  constructor(public http: HttpClient) {}

  // ─────────────────────────────────────────────────────────────────────────
  // GET – Obtener / consultar datos
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * loadUsers() – Carga de usuarios (GET)
   * --------------------------------------
   * Realiza una petición GET a randomuser.me y devuelve
   * un Observable con el listado de usuarios.
   *
   * El parámetro "results" indica cuántos usuarios queremos recibir.
   *
   * @param cantidad  Número de usuarios a solicitar (default: 25)
   */
  loadUsers(cantidad: number = 25): Observable<any> {
    return this.http.get(`${this.apiUrl}/?results=${cantidad}`);
  }

  /**
   * getUserById() – Obtener usuario por semilla (GET)
   * --------------------------------------------------
   * Obtiene un usuario específico usando una semilla (seed).
   * Esto simula la consulta de un registro por ID.
   *
   * @param seed  Identificador único para el usuario
   */
  getUserById(seed: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/?seed=${seed}&results=1`);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // POST – Crear un nuevo recurso
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * createUser() – Crear usuario (POST)
   * ------------------------------------
   * Simula el envío de datos para crear un nuevo recurso.
   * Los datos se envían en el body de la petición en formato JSON.
   *
   * NOTA: randomuser.me no soporta POST real, por eso usamos
   * JSONPlaceholder (https://jsonplaceholder.typicode.com) como
   * API de prueba que sí acepta peticiones POST.
   *
   * @param datos  Objeto con los datos del nuevo usuario
   */
  createUser(datos: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post('https://jsonplaceholder.typicode.com/users', datos, {
      headers,
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PUT – Reemplazar/actualizar un recurso completo
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * updateUser() – Actualizar usuario completo (PUT)
   * -------------------------------------------------
   * Reemplaza TODOS los campos de un recurso existente.
   * Se debe enviar el objeto completo en el body.
   *
   * @param id    ID del recurso a actualizar
   * @param datos Objeto completo con los nuevos datos
   */
  updateUser(id: number, datos: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      datos,
      { headers }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // PATCH – Actualizar parcialmente un recurso
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * patchUser() – Actualización parcial (PATCH)
   * --------------------------------------------
   * Modifica SOLO los campos indicados del recurso.
   * Más eficiente que PUT cuando solo cambia un dato.
   *
   * @param id    ID del recurso a modificar
   * @param campo Objeto con únicamente los campos a cambiar
   */
  patchUser(id: number, campo: any): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.patch(
      `https://jsonplaceholder.typicode.com/users/${id}`,
      campo,
      { headers }
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // DELETE – Eliminar un recurso
  // ─────────────────────────────────────────────────────────────────────────

  /**
   * deleteUser() – Eliminar usuario (DELETE)
   * -----------------------------------------
   * Elimina el recurso identificado por el ID de la URL.
   * No requiere body. El servidor retorna 200 OK o 204 No Content.
   *
   * @param id  ID del recurso a eliminar
   */
  deleteUser(id: number): Observable<any> {
    return this.http.delete(
      `https://jsonplaceholder.typicode.com/users/${id}`
    );
  }
}
