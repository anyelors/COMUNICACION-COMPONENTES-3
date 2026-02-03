import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hijo1',
  imports: [],
  templateUrl: './hijo1.html',
  styleUrl: './hijo1.css',
})
export class Hijo1 {

   @Output() mensaje = new EventEmitter<string>();

  enviarMensaje(): void {
    console.log("Enviando mensaje desde Hijo1");
    this.mensaje.emit("Mensaje desde Hijo1");
  } 

}
