import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VecinoListComponent } from './componets/vecino-list/vecino-list.component';
import { JuntaComponent } from './componets/junta/junta.component';

const routes: Routes = [
  {path:'comunidad',component:VecinoListComponent},
  {path:'junta',component:JuntaComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
