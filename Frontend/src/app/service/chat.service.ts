// import { Injectable } from '@angular/core';
// import { baseUrl } from '../../config/urls';
// import { HttpClient } from '@angular/common/http';
// import { io, Socket } from 'socket.io-client';
// import { Observable, Subject } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class ChatService {

// private apiUrl=`${baseUrl}`;
// private ws='http://localhost:5000';
// private socket!:Socket;
// constructor(private http:HttpClient) {
//   this.socket=io(this.ws,{transports:['websocket']});

//  }
//  getUsers(id:number):Observable<any>{

//     return this.http.get(`${this.apiUrl}/auth/getUsers/${id}`)
//  }

//  getConversations(userID:number):Observable<any>{
//   return this.http.get(`${this.apiUrl}/conversation/get/${userID}`);
//  }

//  getMessages(conversationId:number):Observable<any>{
//   return this.http.get(`${this.apiUrl}/messages/get/${conversationId}`);
//  }


//  postMessage(data:any):Observable<any>{
//   return this.http.post(`${this.apiUrl}/messages/send`,data);
//  }


// //socket

//  setUser(userID:number){
//   this.socket.emit('setUser',userID);
//  }
//  joinConversation(conversationId:number){
//    this.socket.emit('joinConversation',conversationId);
//  }

//   sendSocketMessage(data: any) {
//     this.socket.emit("sendMessage", data);
//   }

//  setSocketMessage(data:any){
//   this.socket.emit('sendMessage',data);
//  }

//  typing(conversation_id:number,sender_id:number){
//   this.socket.emit('typing',{conversation_id,sender_id});
//  }

//  stopTyping(conversation_id:number,sender_id:number){
//   this.socket.emit('stopTyping',{conversation_id,sender_id});
//  }

//  onNewMessage():Observable<any>{
//   const s=new Subject<any>();
//   this.socket.on('newMessage',(msg)=>s.next(msg));
//   return s.asObservable();
//  }

//  onTyping():Observable<{sender_id:number}>{
//   const s=new Subject<{sender_id:number}>();
//   this.socket.on('userTyping',(d)=>s.next(d));
//   return s.asObservable();
//  }

//  onStopTyping():Observable<{sender_id:number}>{
//   const s=new Subject<{sender_id:number}>();
//   this.socket.on('userStopTyping',(d)=>s.next(d));
//   return s.asObservable();
//  }

//  onUserStatus():Observable<{userId:number,status:string}>{
//   const s=new Subject<{userId:number,status:string}>();
//   this.socket.on('userStatusUpdated',(d)=>s.next(d));
//   return s.asObservable();
//  }



// }






// chat.service.ts
import { Injectable } from '@angular/core';
import { baseUrl } from '../../config/urls';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { io, Socket } from 'socket.io-client';
import { Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private apiUrl = `${baseUrl}`; // e.g. http://localhost:5000/api
  private ws = 'http://localhost:5000';
  private socket!: Socket;

  constructor(private http: HttpClient) {
    this.socket = io(this.ws, { transports: ['websocket'] });
  }

  // If your endpoints are protected, include the JWT
  private authHeaders() {
    const token = sessionStorage.getItem('token') || localStorage.getItem('token');
    return token
      ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) }
      : {};
  }

  // REST
  getUsers(meId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/auth/getUsers/${meId}`, this.authHeaders());
  }

  createConversation(user1: number, user2: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/conversation/send`, { user1_id: user1, user2_id: user2 }, this.authHeaders());
  }

  getConversations(userID: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/conversation/get/${userID}`, this.authHeaders());
  }

  getMessages(conversationId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/messages/get/${conversationId}`, this.authHeaders());
  }

  postMessage(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/messages/send`, data, this.authHeaders());
  }

  // Socket
  setUser(userID: number) {
    this.socket.emit('setUser', userID);
  }

  joinConversation(conversationId: number) {
    this.socket.emit('joinConversation', conversationId);
  }

  sendSocketMessage(data: any) {
    this.socket.emit('sendMessage', data);
  }

  sendTyping(conversation_id: number, sender_id: number) {
    this.socket.emit('typing', { conversation_id, sender_id });
  }

  sendStopTyping(conversation_id: number, sender_id: number) {
    this.socket.emit('stopTyping', { conversation_id, sender_id });
  }

  onNewMessage(): Observable<any> {
    const s = new Subject<any>();
    this.socket.off('newMessage'); // prevent stacked listeners on reinit
    this.socket.on('newMessage', (msg) => s.next(msg));
    return s.asObservable();
  }

  onTyping(): Observable<{ conversation_id: number; sender_id: number }> {
    const s = new Subject<{ conversation_id: number; sender_id: number }>();
    this.socket.off('userTyping');
    this.socket.on('userTyping', (d) => s.next(d));
    return s.asObservable();
  }

  onStopTyping(): Observable<{ conversation_id: number; sender_id: number }> {
    const s = new Subject<{ conversation_id: number; sender_id: number }>();
    this.socket.off('userStopTyping');
    this.socket.on('userStopTyping', (d) => s.next(d));
    return s.asObservable();
  }

  onUserStatus(): Observable<{ userId: number; status: string }> {
    const s = new Subject<{ userId: number; status: string }>();
    this.socket.off('userStatusUpdate'); // ✅ correct event name
    this.socket.on('userStatusUpdate', (d) => s.next(d));
    return s.asObservable();
  }
}
