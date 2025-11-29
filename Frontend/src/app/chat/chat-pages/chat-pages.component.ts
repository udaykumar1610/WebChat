


import { Component, OnInit } from '@angular/core';
import { ChatService } from '../../service/chat.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../service/auth.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { CryptoService } from '../../service/crypto.service';
import { LoaderComponent } from '../../loader/loader.component';

interface User {
  id: number;
  name: string;
  status: string;
  profile_image:string;
}

interface Message {
  sender_id: number;
  receiver_id: number;
  message: string;
  createdAt?: Date;
  conversation_id?: number;
  Receiver?:any
  Sender?:any;
}

@Component({
  selector: 'app-chat-pages',
  standalone: true,
  imports: [CommonModule, FormsModule,ToastModule],
  providers:[MessageService],
  templateUrl: './chat-pages.component.html',
  styleUrls: ['./chat-pages.component.css']
})
export class ChatPagesComponent implements OnInit {
  meId!: number;
  users: User[] = [];
  loginedUser:any;
  currentPeer: User | null = null;
  conversationId: any = null;
  messages: Message[] = [];
  draft = '';
  searchText = '';
  showContactInfo = false;
selectedUser: any = null;
previewImage:string|null=null;
selectedFile:File|null=null;
user:any;
enlargedImage: string | null = null;
 


  // Typing indicator
  isPeerTyping = false;
  typingTimeout: any;

  constructor(private chatService: ChatService,private authService:AuthService,private messageService:MessageService,private cryptoService:CryptoService) {}

  ngOnInit() {
    const user = sessionStorage.getItem('user');
    
    if (user) {
       this.loginedUser = JSON.parse(user);
      // console.log("loginedUser",this.loadUsers)
      this.meId = this.loginedUser.id;

      // set user as online
      this.chatService.setUser(this.meId);

      // load user list
      this.loadUsers();

      // listen for new messages
      this.chatService.onNewMessage().subscribe((msg: any) => {
        if (msg.conversation_id === this.conversationId) {
          this.messages.push(msg);
          this.isPeerTyping = false;
        }
      });

      // listen for typing
      this.chatService.onTyping().subscribe((data) => {
        if (
          data.conversation_id === this.conversationId &&
          data.sender_id !== this.meId
        ) {
          this.isPeerTyping = true;
        }
      });

      // listen for stop typing
      this.chatService.onStopTyping().subscribe((data) => {
        if (
          data.conversation_id === this.conversationId &&
          data.sender_id !== this.meId
        ) {
          this.isPeerTyping = false;
        }
      });

      // listen for user status updates
      this.chatService.onUserStatus().subscribe((update) => {
        const user = this.users.find((u) => u.id === update.userId);
        if (user) user.status = update.status;
        if (this.currentPeer && this.currentPeer.id === update.userId) {
          this.currentPeer.status = update.status;
        }
      });
    }
    this.fetcUserData();

  }

  fetcUserData(){
    this.authService.getUserData(this.meId).subscribe({
      next:(res)=>{
        if(res.success){
          this.user=this.cryptoService.decrypt(res.encrypted);
          console.log("user",this.user);
        }
      },
      error:(error)=>{
        console.log(error);
      }
    })
  }

  onFileSelected(event:any){
    const file=event.target.files[0];
    if(file){
      const reader=new FileReader();
      reader.onload=()=>{
        this.previewImage=reader.result as string;
      }
    }
    this.selectedFile=file;

  }

  saveProfile(){

    console.log("hii")
    const formData=new FormData();
    formData.append("name",this.user.name);
    formData.append("bio",this.user.bio);
    if(this.selectedFile){
      formData.append("img",this.selectedFile)
    }
    // console.log(this.loginedUser.id)
    const userId=this.loginedUser.id

    this.authService.profileEdit(userId,formData).subscribe({
      next:(res)=>{
        if(res.success){
          this.messageService.add({
            severity:"success",
            summary:"Success",
            detail:res.message ||"profile updated successfully"
          })
        };
        this.fetcUserData();
      },
      error:(error)=>{
        console.log("error",error)
        this.messageService.add({
          severity:'error',
          summary:"Error",
          detail:error.error.message || "Something went error"
        })
      }
    })
  }

  toggleContactInfo(user: any) {
  this.selectedUser = user;
  this.showContactInfo = true;
}

closeContactInfo() {
  this.showContactInfo = false;
  this.selectedUser = null;
}

  loadUsers() {
    this.chatService.getUsers(this.meId).subscribe({
      next: (res) => res.success && (this.users = res.data),
      error: (err) => console.error(err)
    });
  }

  filteredUsers(): User[] {
    if (!this.searchText) return this.users;
    return this.users.filter((u) =>{
      console.log("u",u);
      u.name.toLowerCase().includes(this.searchText.toLowerCase())}
    );
  }

  selectUser(user: User) {
    this.currentPeer = user;
    console.log("cu p",this.currentPeer);
    this.chatService.createConversation(this.meId, user.id).subscribe((res) => {
      if (res.success) {
        this.conversationId = res.conversation.id;

        // join socket room
        this.chatService.joinConversation(this.conversationId);

        // load messages
        this.chatService
          .getMessages(this.conversationId)
          .subscribe((r) => r.success && (this.messages = r.messages));
        console.log("m",this.messages)
        // reset typing indicator
        this.isPeerTyping = false;
      }
    });
  }

  onInputChange() {
    if (!this.conversationId) return;

    // send typing signal
    this.chatService.sendTyping(this.conversationId, this.meId);

    // debounce stopTyping
    if (this.typingTimeout) clearTimeout(this.typingTimeout);
    this.typingTimeout = setTimeout(() => {
      this.chatService.sendStopTyping(this.conversationId!, this.meId);
    }, 1500);
  }

  sendMessage() {
    if (!this.draft.trim() || !this.conversationId || !this.currentPeer) return;

    const payload: Message = {
      conversation_id: this.conversationId,
      sender_id: this.meId,
      receiver_id: this.currentPeer.id,
      message: this.draft.trim(),
      createdAt: new Date()
    };

    // this.messages.push(payload);
    this.chatService.sendSocketMessage(payload);

    this.draft = '';
    this.chatService.sendStopTyping(this.conversationId, this.meId);
  }


  openImageModal(imageUrl: any) {
  this.enlargedImage = imageUrl;
}


closeImageModal() {
  this.enlargedImage = null;
}

  
}
