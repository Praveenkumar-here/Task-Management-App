import { Component, Input, computed, Output, EventEmitter, output } from '@angular/core';

// const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class UserComponent {
  @Input({ required: true }) id!: string;
  @Input({required: true}) avatar!: string;
  @Input({required: true}) name!: string;
  @Output() select = new EventEmitter<string>();
  

  get imagePath() {
    return 'assets/users/' + this.avatar;
  }


  onSelectUser() {
    this.select.emit(this.id);
  }

  onSelectName() {
    this.select.emit(this.name);
  }

}


// Some changes an other ways to do things are below
// // select = output<string>();
// // Getter computed values
  // get imagePath() {
  //   return 'assets/users/' + this.selectedUser.avatar
  // }

  // onSelectUser() {
  //   const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
  //   this.selectedUser.set(DUMMY_USERS[randomIndex]);
  // }

  // Signal based
  // avatar = input.required<string>();
  // name = input.required<string>();