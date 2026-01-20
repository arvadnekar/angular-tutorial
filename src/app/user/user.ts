import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
// name:null|string="";
// constructor(private route: ActivatedRoute) {

// }
// ngOnInit(){
//   this.route.params.subscribe(params=>{
//     console.log(params);
//     this.name=params['name'];
//   });
// }
// @Input() user:string="";
// @Input() city:string="";
// @Input() user:string="";
// @Output() getUsers=new EventEmitter();
// users = ['Akanksha', 'Mihir', 'Rohit', 'Sonal', 'Ankit'];
// loadData(){
//   this.getUsers.emit(this.users);
// }
@Input() counter:number=0;

name='akanksha'
// constructor() {
//   console.log('Constructor called');  
//   this.name='Ankit';
// }
// ngOnInit() {
//   console.log('ngOnInit called'); 
//   this.name='Mihir'; 
// }
// ngOnDestroy() {
//   console.log('ngOnDestroy called');  
// }
ngOnChanges() {
  console.log('ngOnChanges called');  
}

}
