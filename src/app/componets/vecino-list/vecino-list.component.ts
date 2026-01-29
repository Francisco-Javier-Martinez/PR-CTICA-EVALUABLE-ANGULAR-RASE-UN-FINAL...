import { Component } from '@angular/core';
import { VecinoService } from 'src/app/services/vecino.service';

@Component({
  selector: 'app-vecino-list',
  templateUrl: './vecino-list.component.html',
  styleUrls: ['./vecino-list.component.css']
})
export class VecinoListComponent {
  constructor(private serVecinos: VecinoService){}
 
  listaVecinos:any[]=[];
  nuevoNombre:string='';
  nuevoPiso:string='';
  nuevaDeuda:number=0;

  //inicializar
  ngOnInit(){
    this.listaVecinos=this.serVecinos.devolverVecinos();
  }

  //meter
  anadirVecino(){
    if(this.nuevoNombre=='' || this.nuevaDeuda<0 || this.nuevoPiso==''){
      alert("Mete todo (pablo dimite)");
      return;
    }
    this.serVecinos.meterVecino(this.nuevoNombre,this.nuevoPiso,this.nuevaDeuda);
    this.nuevaDeuda=0;
    this.nuevoNombre='';
    this.nuevoPiso='';
  }

  //modificar
  actualizarVecino(idModificar:number){
    this.serVecinos.modificarVecino(idModificar);
  }

  //eliminar
  eliminarVecino(idBorrar:number){
    this.serVecinos.borrarVecino(idBorrar);
  }
}
