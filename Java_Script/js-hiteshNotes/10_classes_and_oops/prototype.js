let myName="kaishav     "

String.prototype.truelength=function(){
    console.log(`${this.trim().length}`);
}

myName.truelength();
