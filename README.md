# Módulo 08 – Peticiones HTTP en Ionic v7
## Práctica Guiada: Consumo de APIs REST con Angular HttpClient

---

## 📋 Descripción del Proyecto

Aplicación **Ionic v7 + Angular** que demuestra el uso de los cinco métodos HTTP principales
(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) consumiendo APIs REST externas.

**APIs utilizadas:**
- 🔵 **randomuser.me** → para las peticiones GET (datos de usuarios aleatorios)
- 🟣 **jsonplaceholder.typicode.com** → para POST, PUT, PATCH, DELETE (API de prueba)

---

## 🚀 Instalación y Ejecución

### Prerrequisitos
```bash
node --version   # v16 o superior
npm --version    # v8 o superior
ionic --version  # Ionic CLI v7
```

### Instalar Ionic CLI (si no lo tienes)
```bash
npm install -g @ionic/cli
```

### Pasos
```bash
# 1. Entrar a la carpeta del proyecto
cd prueba-http

# 2. Instalar dependencias
npm install

# 3. Ejecutar en el navegador
ionic serve
# o
npm start
```

La aplicación abrirá en: **http://localhost:8100**

---

## 📂 Estructura del Proyecto

```
prueba-http/
├── src/
│   ├── app/
│   │   ├── services/
│   │   │   └── http.service.ts       ← SERVICIO HTTP (corazón de la práctica)
│   │   ├── home/
│   │   │   ├── home.page.ts          ← Lógica de la página principal
│   │   │   ├── home.page.html        ← Template con tabs por método HTTP
│   │   │   ├── home.page.scss        ← Estilos
│   │   │   └── home.module.ts        ← Módulo de la página
│   │   ├── app.module.ts             ← Registro de HttpClientModule y HttpService
│   │   ├── app.component.ts
│   │   └── app-routing.module.ts
│   ├── environments/
│   │   ├── environment.ts            ← URL base de la API
│   │   └── environment.prod.ts
│   ├── theme/
│   │   └── variables.scss            ← Variables de color Ionic
│   ├── global.scss
│   ├── index.html
│   └── main.ts
├── angular.json
├── ionic.config.json
├── package.json
└── tsconfig.json
```

---

## 🎥 Videos del Módulo 08

| # | Video | Contenido |
|---|-------|-----------|
| 01 | Creación del Proyecto | `ionic start prueba-http blank --type=angular` |
| 02 | Configuración del Servicio HTTP | `HttpClientModule` en `AppModule`, `ionic g service` |
| 03 | Creación de Funciones | Método `loadUsers()`, `*ngFor`, `subscribe()` |
| 04 | Ajustes Finales y Pruebas | Corrección de errores, pruebas en navegador |

---

## 🌐 Métodos HTTP – Resumen

### GET – Obtener datos
```typescript
loadUsers(cantidad: number = 25): Observable<any> {
  return this.http.get(`${this.apiUrl}/?results=${cantidad}`);
}
```
- **Acción**: Consulta / lectura
- **Body**: No
- **Idempotente**: Sí
- **Código típico**: 200 OK

---

### POST – Crear recurso
```typescript
createUser(datos: any): Observable<any> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  return this.http.post('https://jsonplaceholder.typicode.com/users', datos, { headers });
}
```
- **Acción**: Crear nuevo registro
- **Body**: Sí (objeto JSON completo)
- **Idempotente**: No
- **Código típico**: 201 Created

---

### PUT – Reemplazar recurso completo
```typescript
updateUser(id: number, datos: any): Observable<any> {
  return this.http.put(`https://jsonplaceholder.typicode.com/users/${id}`, datos);
}
```
- **Acción**: Reemplazar todos los campos
- **Body**: Sí (objeto completo)
- **Idempotente**: Sí
- **Código típico**: 200 OK

---

### PATCH – Actualización parcial
```typescript
patchUser(id: number, campo: any): Observable<any> {
  return this.http.patch(`https://jsonplaceholder.typicode.com/users/${id}`, campo);
}
```
- **Acción**: Modificar solo campos indicados
- **Body**: Sí (solo campos a cambiar)
- **Idempotente**: No necesariamente
- **Código típico**: 200 OK

---

### DELETE – Eliminar recurso
```typescript
deleteUser(id: number): Observable<any> {
  return this.http.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
}
```
- **Acción**: Eliminar recurso
- **Body**: No
- **Idempotente**: Sí
- **Código típico**: 200 OK / 204 No Content

---

## 🔧 Conceptos Clave Aplicados

### 1. HttpClientModule
Registrado en `AppModule` para habilitar peticiones HTTP en toda la app:
```typescript
imports: [ HttpClientModule ]
```

### 2. Servicio (Service)
Creado con `ionic g service services/http`. Centraliza todas las llamadas HTTP.
Registrado como Provider en `AppModule`:
```typescript
providers: [ HttpService ]
```

### 3. Observable y subscribe()
El `HttpClient` retorna `Observable`. Usamos `.subscribe()` para recibir la respuesta:
```typescript
this.http.loadUsers().subscribe(
  (res: any) => { this.usuarios = res.results; },  // éxito
  (error)    => { console.error(error); }           // error
);
```

### 4. *ngFor (directiva estructural)
Recorre el arreglo de usuarios y repite el elemento por cada registro:
```html
<ion-item *ngFor="let usuario of usuarios">
  <img [src]="usuario.picture.medium" />
  <h2>{{ usuario.name.first }} {{ usuario.name.last }}</h2>
</ion-item>
```

---

## 📚 Referencias

- [Ionic Framework v7](https://ionicframework.com/docs)
- [Angular HttpClient](https://angular.io/guide/http)
- [randomuser.me API](https://randomuser.me/documentation)
- [JSONPlaceholder API](https://jsonplaceholder.typicode.com)
