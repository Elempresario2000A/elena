import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RespuestaBD } from '../componentes/interfaces/interfaces';
import { RespuestaDetalle } from '../componentes/interfaces/interfaces';
@Injectable({
  providedIn: 'root'
})
export class Personajes {
  constructor(private http: HttpClient) { }
  getDatos(){
    return this.http.get<RespuestaBD>('https://reqres.in/api/users',{headers:{'x-api-key': 'reqres-free-v1'}});
  };
  getDetalle( id: string ) {
return this.http.get<RespuestaDetalle>("https://reqres.in/api/users/"+id,{headers:{'x-api-key':'reqres-free-v1'}});

}
  
}
