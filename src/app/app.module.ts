import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { VecinoListComponent } from './componets/vecino-list/vecino-list.component';
import { FormsModule } from '@angular/forms';
import { JuntaComponent } from './componets/junta/junta.component';
import { PMayusculasPipe } from './pipe/p-mayusculas.pipe';
import { DGritarDirective } from './directives/d-gritar.directive';

@NgModule({
  declarations: [
    AppComponent,
    VecinoListComponent,
    JuntaComponent,
    PMayusculasPipe,
    DGritarDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
