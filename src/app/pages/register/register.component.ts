import { Component, inject } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule,NgClass],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
http = inject(HttpClient)
ngform:any= {
  
  "userId": 0,
  "userName": "string",
  "emailId": "string",
  "fullName": "string",
  "password": "string"

}
role:string=''
setRole(role:string){
  this.role=role
console.log(role)
}
onRegister() {
  const url = 'https://api.freeprojectapi.com/api/BankLoan/RegisterCustomer';

  if (this.role === 'banker') {

    const payload = this.ngform.value; // <-- THIS is what you should send

    this.http.post(url, payload)
      .subscribe({
        next: (res: any) => {
          console.log('Success response:', res);

          // Example usage
          if (res.result) {
            alert('User registered successfully');
          } else {
            alert(res.message);
          }
        },
        error: (err) => {
          console.error('Error:', err);
        }
      });
  }
}
}

