import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  url: string = environment.api_url;
  constructor(
    private _http: HttpClient
  ) { }

  verificarUsuario(usuario: string, password: string):Observable<any> {
    let form = new FormData();
    form.append('username', usuario);
    form.append('password', password);
    form.append('platformId', '1');
    return this._http.post(this.url+ 'loginGenericoPlataformas', form);
  }
}

