import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
// constructor(private router: Router) {}
//   goToProfile(){
//   this.router.navigate(['/profile'], { queryParams: { name: 'Akanksha Vadnekar' } });
// }
users=[
  {
  id: 1,
  name: 'Akanksha Vadnekar',
  age: 24,
  email: 'akanksha@test.com',
  city: 'Vadodara'  
},
{
  id: 2,
  name: 'Damini Vadnekar',
  age: 25,
  email: 'damini@test.com',
  city: 'Mumbai'  
},
{
  id: 3,
  name: 'Mihir Shah',
  age: 26,
  email: 'Mihir@test.com',
  city: 'ahmedabad'  
},
{
  id: 4,
  name: 'Hiral Vadnekar',
  age: 27,
  email: 'Hiral@test.com',
  city: 'kerala'  
},
{
  id: 5,
  name: 'Dhruti Vadnekar',
  age: 28,
  email: 'Dhruti@test.com',
  city: 'hyderabad'  
}
]
}
