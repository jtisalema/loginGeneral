import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  url: string = environment.api_url;
  constructor(
    private _http: HttpClient
  ) { }

  verificarUsuario(usuario: string, password: string): Observable<any> {
    let form = new FormData();
    form.append('username', usuario);
    form.append('password', password);
    form.append('platformId', '1');
    return this._http.post(this.url + 'loginGenericoPlataformas', form);
  }

  ingresarUsuarioDirecto(usuario: string): Observable<any> {
    let form = new FormData();
    form.append('usuario', usuario);
    return this._http.post(this.url + 'loginParamodulos', form);
  }

  ingresarUsuarioDirectoGiova(usuario: string, plataforma: any, urlApi: string): Observable<any> {
    let form = new FormData();
    form.append('usuario', usuario);
    form.append('password', "");
    form.append('platformId', plataforma);
    console.log('urlApi',urlApi);
    return this._http.post(urlApi, form);
  }

  obtenerInformacionUsuario(token: string): Observable<any> {
    const URL_API = `${this.url}userInfor`;

    // Construyes los headers con el token Bearer
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });

    try {
      // Pasas los headers en las opciones de la petición GET
      return this._http.get(URL_API, { headers });
    } catch (error) {
      return of({
        esError: true,
        mensaje: `${error ?? 'Error desconocido.\nContactese con TI.'}`,
        response: null
      });
    }
  }

}

