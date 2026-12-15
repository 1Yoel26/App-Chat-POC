import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { ApiChat } from '../../service/api-chat';
import { MessageClient } from '../../component/message-client/message-client';
import { ChatRequest } from '../../interface/ChatRequest';
import { ChatResponse } from '../../interface/ChatResponse';
import { MessageSupport } from '../../component/message-support/message-support';
import { BehaviorSubject, Observable, switchMap } from 'rxjs';
import { AsyncPipe, DatePipe } from '@angular/common';
import { ServiceWebSocketChat } from '../../service/service-web-socket-chat';

@Component({
  selector: 'app-page-chat',
  imports: [
    MatToolbarModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatRadioModule,
    ReactiveFormsModule,
    MessageClient,
    MessageSupport,
    AsyncPipe,
    DatePipe
],
  templateUrl: './page-chat.html',
  styleUrl: './page-chat.scss',
})
export class PageChat implements OnInit{ 

  formChat!: FormGroup;

  public listeMessages$!: Observable<ChatResponse[]>;
  
  public listeNewMessageRecept: ChatResponse[] = [];

  formValide: boolean = false;

  constructor(
    private serviceApi: ApiChat,
    private serviceWebSocket: ServiceWebSocketChat,
    private changeDetector: ChangeDetectorRef
  
  ){}


  ngOnInit(): void {

    this.listeMessages$ = this.serviceApi.getAllChats();


    this.formChat = new FormGroup({
      auteur: new FormControl('Client', [
        Validators.required
      ]),
      contenuMessage: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ]
      )
    });


    this.serviceWebSocket.observableNewMessage.subscribe(
      (message: ChatResponse)=>{

        this.listeNewMessageRecept.unshift(message);
        this.changeDetector.detectChanges();
      
      }
    )

  }


  public envoyerMessage(){
    if(this.formChat.valid){

      this.formValide = true;

      const contenuFormulaire : ChatRequest = {

        auteur: this.formChat.value.auteur,
        contenuMessage: this.formChat.value.contenuMessage

      };
      
      this.serviceApi.postChat(contenuFormulaire).subscribe();

      this.formChat.reset(); 
      

    }else{
      this.formValide = false;
    }

  }

}