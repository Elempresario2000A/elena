import { Component, OnInit, Input } from '@angular/core';
import { RespuestaBD } from '../interfaces/interfaces';
import { Detalle } from '../interfaces/interfaces';
import { InfGeneral } from '../interfaces/interfaces';
import { Personajes } from 'src/app/servces/personajes';
import { RespuestaDetalle } from '../interfaces/interfaces';
import { ModalController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss'],
})
export class DetalleComponent implements OnInit {
@Input() id:any;
detallePersonaje:Detalle={}
detalleGeneral={} as InfGeneral;
  constructor(
    private detalle: Personajes,
    private modalCtrl :ModalController
  ) {}

  regresar(){
    this.modalCtrl.dismiss();
  }

  ngOnInit() {
    this.detalle.getDetalle(this.id)
      .subscribe((respuesta: RespuestaDetalle) => {
        console.log('Detalle Personaje', respuesta);
        this.detallePersonaje = respuesta.data;
        this.detalleGeneral = respuesta.support;
      });
  }
}
