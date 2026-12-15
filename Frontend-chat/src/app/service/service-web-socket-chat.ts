import { ChangeDetectorRef, Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';
import { ChatResponse } from '../interface/ChatResponse';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceWebSocketChat {

  private webSocketClient!: Client;
  private URL_WS : string = "ws://localhost:8080/ws";
  private subjectNewMessage: Subject<ChatResponse> = new Subject<ChatResponse>();
  public observableNewMessage: Observable<ChatResponse> = this.subjectNewMessage.asObservable();
  
  constructor(
    
  ){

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

            const messageConvertitEnJs: ChatResponse = JSON.parse(nouveauMessageRecu.body);

            console.log(messageConvertitEnJs);

            this.subjectNewMessage.next(messageConvertitEnJs);

          }
        );

      }

    });

  }

  public activationWebSocket() : void{

    this.webSocketClient.activate();

  }

}
