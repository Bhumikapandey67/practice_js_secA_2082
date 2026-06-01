//class: blue print of real object
class car{
    //constructor
    constructor(name ,color ,engine, brand){
        //property
        this.color=color;
        this.name=name;
        this.engine=engine;
        this.brand=brand;
    }
    //method to represent the functionality of the object
    move(){
        console.log ('${this.name}car is moving')
    }
    start(){
        console.log('${this.name}has started')

    }
    stop(){
        console.log('${this.name}has stopped')

    }

}
//creating object of car 
let mynewcar=new car("BMW","Black","Engine45","my own brand")
mynewcar.start()
mynewcar.move()
mynewcar.stop()
console.log("color of my new car:",mynewcar.color)