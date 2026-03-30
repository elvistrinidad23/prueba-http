import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';   // ← Módulo HTTP de Angular

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { HttpService } from './services/http.service';     // ← Servicio HTTP creado

/**
 * AppModule – Módulo raíz de la aplicación
 *
 * EXPLICACIÓN (Módulo 08 - Video 02):
 *  - HttpClientModule  → habilita las peticiones HTTP en toda la app.
 *  - HttpService       → se registra como Provider para que esté disponible
 *                        en cualquier componente vía inyección de dependencias.
 */
@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,   // ← Registro del módulo HTTP
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    HttpService,        // ← Proveedor del servicio HTTP personalizado
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
