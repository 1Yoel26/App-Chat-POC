import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';
import { ChatResponse } from '../interface/ChatResponse';

@Injectable({
  providedIn: 'root',
})
export class ServiceWebSocketChat {

  private webSocketClient!: Client;
  private URL_WS : string = "ws://localhost:8080/ws";

  
  constructor(
    
  ){

    (window as any).global = window;

    this.webSocketClient = new Client();
    this.configurationWebSocket();
    this.activationWebSocket();

  }


  public configurationWebSocket() :void {

    this.webSocketClient.configure({

      webSocketFactory: ()=>{
        return new WebSocket(this.URL_WS);
      },

      onConnect: ()=>{

        console.log("Connection web socket réussi !!!!! bravo !!!!");

        this.webSocketClient.subscribe(
          "/canalDeDiffusionDuMessageDepuisSpring/notification",
          (nouveauMessageRecu: any)=>{

            console.log(nouveauMessageRecu.body);

          }
        );

      }

    });

  }

  public activationWebSocket() : void{

    this.webSocketClient.activate();

  }

}
