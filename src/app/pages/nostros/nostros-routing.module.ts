import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NostrosPage } from './nostros.page';

const routes: Routes = [
  {
    path: '',
    component: NostrosPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NostrosPageRoutingModule {}
