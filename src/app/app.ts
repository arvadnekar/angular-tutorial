import { CommonModule, NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { CurrencyConvertorPipe } from './pipe/currency-convertor-pipe';
import { User } from './user/user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf,NgFor,NgSwitch, NgSwitchCase,NgSwitchDefault,RouterLink,RouterOutlet,Header,ReactiveFormsModule,FormsModule,User,CommonModule,CurrencyConvertorPipe,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // count = 0;
  // handleCounter(val: string) {
  //   if (val === 'plus') {
  //     this.count++;
  //   } else if (val === 'minus') {
  //     if (this.count > 0) {
  //       this.count--;
  //     }
  //   } else {
  //     this.count = 0;
  //   }
  // }
  // handleEvent(event: Event) {
  //   console.log('event works', event.type);
  //   console.log('event works', (event.target as Element).classList);
  //   console.log('value', (event.target as HTMLInputElement).value);
  // }
  // name = '';
  // displayName = '';
  // email = '';
  // GetName(event: Event) {
  //   const val = (event.target as HTMLInputElement).value;
  //   this.name = val;
  // }
  // showName() {
  //   this.displayName = this.name;
  // }
  // setName() {
  //   this.name = ' Sam';
  // }
  // getEmail(val: string) {
  //   console.log(val);
  //   this.email = val;
  // }
  // setEmail() {
  //   this.email = 'default@test.com';
  // }

  // display = true;
  // ToggleDiv = true;

  // hide() {
  //   this.display = false;
  // }
  // show() {
  //   this.display = true;
  // }
  // toggle() {
  //   this.display = !this.display;
  // }
  // toggletwo() {
  //   this.ToggleDiv = !this.ToggleDiv;
  // }
  // color = 2;
  // handleColor(val: number) {
  //   this.color = val;
  // }
  // handleInput(event: Event) {
  //   this.color = parseInt((event.target as HTMLInputElement).value);
  // }

  // colors = 'Red';
  // hadlecolor(val: string) {
  //   this.colors = val;
  // }
  // changedcolor(event: Event) {
  //   this.colors = (event.target as HTMLInputElement).value;
  // }
  // users = ['Akanksha', 'Mihir', 'Rohit', 'Sonal', 'Ankit'];
  // students = [
  //   { name: 'Akanksha', age: 24, email: 'abc@gmail.com' },
  //   { name: 'Mihir', age: 25, email: 'def@gmail.com' },
  //   { name: 'Rohit', age: 23, email: 'rty@gmail.com' },
  //   { name: 'Sonal', age: 22, email: 'hjy@gmail.com' },
  //   { name: 'Ankit', age: 26, email: 'angc@gmail.com' },
  // ];
  // getName(name: string) {
  //   console.log(name);
  // }
  // counts = signal(10);
  // constructor() {
  //   effect(() => {
  //     console.log(this.counts());
  //   });
  // }
  // updateValue() {
  //   this.counts.set(this.counts() + 1);
  // }
  // updateValues(action: string) {
  //   if (action === 'inc') {
  //     this.counts.set(this.counts() + 1);
  //   } else if (action === 'dec') {
  //     this.counts.set(this.counts() - 1);
  //   }
  // }
  // data: WritableSignal<number | string> = signal(10);
  // // countt: Signal<number> = computed(() => 200);
  // updateSignal(){
  //   this.data.set("Hello");
  //   // this.data.update((val) => val+1);
  // }
  // 
  // userName=signal('Akanksha');
  // count=signal(0);
  // displayHeading=false
  
  // constructor(){
  //   effect(() => {
  //     if(this.count()==2){
  //       this.displayHeading=true
  //       setTimeout(() => {
  //         this.displayHeading=false
  //       },2000 )
  //     }
  //     else{
  //       this.displayHeading=false
  //     }
  //     // console.log(this.userName());
  //   })
  //   }
  //   toggleValue(){
  //     this.count.set(this.count()+1);
  // }
  // users = ['Akanksha', 'Mihir', 'Rohit', 'Sonal', 'Ankit', 'mnp', 'jpm', 'abc', 'gfh', 'yui']
  // user=[]
  // name=""
  // changename(event:Event){
  //   const val=(event.target as HTMLInputElement).value
  //   this.name=val
  // }
  // task=""
  // taskList:{id:number,task:string}[]=[]
  // addTask(){
  //   this.taskList.push({id:this.taskList.length+1,task:this.task})
  //   this.task=""
  //   console.log(this.taskList);
  // }
  // deleteTask(id:number){
  //   this.taskList=this.taskList.filter((item) => item.id !== id);
  // }
// bgcolor="green"
// Fontsize="25"
// Headingsizebig="80px"
// Headingsizesmall="40px"
// zoom=true
// updateheadingsize(){
//   this.zoom=!this.zoom 
// show=true
// students=['Akanksha', 'Mihir', 'Rohit', 'Sonal', 'Ankit']

// StudentsData=[{
//     name:'Akanksha',
//     age:24,
//     email:'akanksha@test.com'
//   },
//   {
//     name:'Mihir',
//     age:26,
//     email:'mihir@test.com'
//   },
// {
//     name:'Rohit',
//     age:27,
//     email:'Rohit@test.com'
//   },
//   {
//     name:'Sonal',
//     age:29,
//     email:'Sonal@test.com'
//   },
//   {
//     name:'Ankit',
//     age:20,
//     email:'Ankit@test.com'
//   }]
// login=false;
// block=0;
// UpdateBlock(){
//   this.block++;
// }
// color='black';
// changeColor(color:string){
//   this.color=color;
// }
// name=new FormControl('akanksha');
// email=new FormControl('akankshavadnekar@gmail.com');
// password=new FormControl('Vadnekar');
// displayvalue(){
//   console.log(this.name.value,this.email.value,this.password.value);
// }
// setvalues(){
//   this.name.setValue('Mihir');
//   this.email.setValue('mihir@gmail.com');
//   this.password.setValue('misha123');
// }
// profileForm = new FormGroup({
//   name: new FormControl<string>('',[Validators.required]),
//   email: new FormControl<string>('',[Validators.required, Validators.email,Validators.maxLength(20),Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
//   password: new FormControl<string>('',[Validators.required,Validators.minLength(6)]),
// })
// onSubmit(){
//   console.log(this.profileForm.value); 
// }
// get name(){ 
//   return this.profileForm.get('name')!;
// }
// get email(){
//   return this.profileForm.get('email')!;  
// }
// get password(){ 
//   return this.profileForm.get('password')!;
// }
// userDetails:any;
// addDetails(val:NgForm){
// console.log(val);
// this.userDetails=val;
// 
// userName="akanksha";
// onUserChange(value:string){
//   this.userName=value;
// }
// users:undefined|string[];
// handleUsers(users:string[]){
// console.log(users);
// this.users=users;
// }
// title="code step by step" 
// name="AKANKSHA"
// date=new Date()
// amount=10
// @ViewChild('usercomponent') userComponent!: any;
// counter=0;
// constructor(){
//   afterRenderEffect(()=>{
//     console.log('afterRenderEffect called', this.userComponent);
//   })
//   afterNextRender(()=>{
//     console.log('afterNextRender called', this.userComponent);
//   })
// }
// updateCounter(){
//   this.counter++;
// }
// productsData:{
//     name: string;
//     brand: string;
//     price: number;
// }[]|undefined;
// constructor(private productService: Product) {
// }
// getproductsData() {
//   this.productsData = this.productService.getProduct() 
//   console.log(this.productsData);
// }
// productList:any;
// constructor(private productService: Product) {
// }
// ngOnInit() {
//   this.productService.getProductList().subscribe((data:any) => {
//     console.log(data);
//     this.productList = data.products;
//   }); 
// }
// getUsersList:any;
// constructor(private usersService:Users){
// }
// ngOnInit(){
//   this.usersService.getUsers().subscribe((data:any) => {
//     console.log(data);
//     this.getUsersList = data.users;
//   });
// }
// users:user[]=[];
// getupdateUser:user|undefined;
// constructor(private usersService:Users){
// }
// ngOnInit(){
//   this.getuser();
// }
// getuser(){
// this.usersService.getUsers().subscribe((data:user[]) => {
//     console.log(data);
//     this.users = data;
//   });
// }
// addUser(user:any){ 
//   if(!this.getupdateUser){
//   this.usersService.saveUser(user).subscribe((data:user) => {
//     console.log(data);
//     if(data){
//   this.getuser()
//     }
//   });
//   }else{
//   const userData={...user,id:this.getupdateUser.id}
//     this.usersService.updateUser(userData).subscribe((data:user) => {
//       if(data){
//     this.getuser()
//       }
//     });
//   }

// }
// deleteUser(id:number){
//   this.usersService.deleteUser(id).subscribe((data:user) => {
//     console.log(data);
//     if(data){
//   this.getuser()
//     }
//   });
//   }
// updateUser(id:number,user:user){
//     this.usersService.getupdateUser(id).subscribe((data:user) => {
//       console.log(data);
//     this.getupdateUser=data
//     });
//     }
  }
