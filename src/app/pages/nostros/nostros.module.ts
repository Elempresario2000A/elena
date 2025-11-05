import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ComponentesModule } from 'src/app/componentes/componentes-module';

import { NostrosPageRoutingModule } from './nostros-routing.module';

import { NostrosPage } from './nostros.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NostrosPageRoutingModule,
    ComponentesModule
  ],
  declarations: [NostrosPage]
})
export class NostrosPageModule {}
