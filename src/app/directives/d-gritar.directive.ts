import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDGritar]'
})
export class DGritarDirective {

  constructor(private gritar:ElementRef) { }

  @HostListener('mouseenter')
  OnMouseEnter(){
    this.gritar.nativeElement.style.color='red';
  }
  @HostListener('mouseleave')
  OnMouseLeave(){
    this.gritar.nativeElement.style.color='black';
  }
}
