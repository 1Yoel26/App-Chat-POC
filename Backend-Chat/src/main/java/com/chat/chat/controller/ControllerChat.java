package com.chat.chat.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.chat.chat.model.Chat;
import com.chat.chat.service.ServiceChat;

@CrossOrigin(origins = "http://localhost:4200")
@Controller
@RequestMapping("/api")
public class ControllerChat {
	
	@Autowired
	private ServiceChat serviceChat;

	@Autowired
	private SimpMessagingTemplate simpMessagingTemplate;
	
	@PostMapping("/postChat")
	public ResponseEntity<Chat> postChat(@RequestBody Chat infoChat) {

		Chat messageCompletEnvoyer = serviceChat.postMessage(infoChat);


		//envois par Web Socket du nouveaux message:
		simpMessagingTemplate.convertAndSend("/canalDeDiffusionDuMessageDepuisSpring/notification", messageCompletEnvoyer);

		return ResponseEntity.ok(messageCompletEnvoyer);
		
	}
	
	
	@GetMapping("/")
	public ResponseEntity<List<Chat>> getAllChats() {
		
		List<Chat> listChat = serviceChat.getAllMessages();
		
		return ResponseEntity.ok(listChat);
		
	}


}
