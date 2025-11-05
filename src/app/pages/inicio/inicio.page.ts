import { Component, OnInit } from '@angular/core';
import {Personajes as PersonajesApi} from '../../componentes/interfaces/interfaces';
import { RespuestaBD } from '../../componentes/interfaces/interfaces';
import { Personajes } from '../../servces/personajes';
import { DetalleComponent } from 'src/app/componentes/detalle/detalle.component';
import { ModalController } from '@ionic/angular';

@Component({
  standalone:false,
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
})
export class InicioPage implements OnInit {
  PersonajesRecientes : PersonajesApi[]=[];
  constructor(private servicioPersonajes:Personajes,
    private modalCtrl:ModalController
  ) { }
  async verDetalle(id: number){
    const modal= await this.modalCtrl.create({
      component:DetalleComponent,
      componentProps:{id}
    });
    modal.present();
  }

  ngOnInit() {
    this.servicioPersonajes.getDatos().subscribe((resp: RespuestaBD)=>{console.log('Personajes',resp)
      this.PersonajesRecientes=resp.data;
    })
  }

}