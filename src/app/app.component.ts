import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  count=0
  // handleIncreament(){
  //    this.count=this.count+1;
  // }
  // handleDecreament(){
  //   this.count=this.count-1;
  // }
  // handleReset(){
  //   this.count=0;
  //   }
  handleCount(val:string){
    if(val=="minus"){
      if(this.count<=1){
        this.count=1;
      }
      this.count=this.count-1;
    }else if(val=="plus"){
      this.count=this.count+1;
    }else{
      this.count=0;
    }

  }
}
