import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class VecinoService {

  constructor() { }

  listaVecinos:{id:number,nombre:string,piso:string,deuda:number}[]=
  [{id:1,nombre:'Kiko',piso:'1ºA',deuda:200},
    {id:2,nombre:'Samu',piso:'2ºBajo',deuda:500},
    {id:3,nombre:'Victor',piso:'3ºA',deuda:1000},
    {id:4,nombre:'Pablo',piso:'Sala de contadores',deuda:67},
    {id:5,nombre:'Tilin',piso:'5ºA',deuda:3452},
    {id:6,nombre:'Rastrollo',piso:'Porteria',deuda:50},
    {id:7,nombre:'Alberto',piso:'1ºBajo',deuda:0},
    {id:8,nombre:'Aitor',piso:'5ºA',deuda:1420},
    {id:9,nombre:'Miguel',piso:'6ºC',deuda:25},
    {id:10,nombre:'Paco',piso:'5ºH',deuda:420},
    {id:11,nombre:'Rafa',piso:'1ºE',deuda:340},
    {id:12,nombre:'Santi',piso:'2ºE',deuda:423},
    {id:13,nombre:'Edu',piso:'4ºE',deuda:5210},
    {id:14,nombre:'Javi',piso:'Altillo',deuda:123},
    {id:15,nombre:'Adri',piso:'4ºF',deuda:6440},
    {id:16,nombre:'Vega',piso:'67ºL',deuda:213},
    {id:17,nombre:'Trigo',piso:'6ºR',deuda:410},
    {id:18,nombre:'Isa',piso:'5ºphp',deuda:0},
    {id:19,nombre:'Josehp',piso:'8ºP',deuda:945},
    {id:20,nombre:'Sergio',piso:'1ºP',deuda:54},
    {id:21,nombre:'Juan Carlos',piso:'5ºP',deuda:544},
    {id:22,nombre:'Tomas',piso:'11ºF',deuda:532},
  ];

  devolverVecinos(){
    return this.listaVecinos;
  }

  meterVecino(nuevoNombre:string,nuevoPiso:string,nuevaDeuda:number){
    this.listaVecinos.push({id:this.listaVecinos.length+1,nombre:nuevoNombre,piso:nuevoPiso,deuda:nuevaDeuda})
  }

  modificarVecino(idModificar:number){
    let nuevoPiso= prompt("Mete piso: ");
    if(nuevoPiso==null || nuevoPiso==''){
      alert("MOROSOOOO mete las cosas bien");
      alert("Soy concha abro");
      return;
    }
    this.listaVecinos.forEach(element => {
      if(element.id==idModificar){
        element.piso=nuevoPiso as string;
      }
    });
    alert("Pablo vete ya(CORRECTO)");
  }

  borrarVecino(idBorrar:number){
    this.listaVecinos.forEach(element => {
      if(element.id==idBorrar){
        let indice= this.listaVecinos.indexOf(element);
        this.listaVecinos.splice(indice,1);
        alert("Un moroso menos");
      }
    });
  }
}
