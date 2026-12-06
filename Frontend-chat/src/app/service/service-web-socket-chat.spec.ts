import { TestBed } from '@angular/core/testing';

import { ServiceWebSocketChat } from './service-web-socket-chat';

describe('ServiceWebSocketChat', () => {
  let service: ServiceWebSocketChat;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceWebSocketChat);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
