import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ChatResponse } from '../interface/ChatResponse';
import { ChatRequest } from '../interface/ChatRequest';

@Injectable({
  providedIn: 'root',
})
export class ApiChat {

  private URL_API : string = "http://localhost:8080/api";

  constructor(
    private httpClient: HttpClient
  ) {
  }

  getAllChats(): Observable<ChatResponse[]> {

    return this.httpClient.get<ChatResponse[]>(
      this.URL_API + '/'
    );

  }

  getLastChat(): Observable<ChatResponse> {

    return this.httpClient.get<ChatResponse>(
      this.URL_API + '/getLastChat'
    );

  }

  
  postChat(chat: ChatRequest): Observable<ChatResponse> {

    return this.httpClient.post<ChatResponse>(
      this.URL_API + '/postChat',
      chat
    );

  }
}
