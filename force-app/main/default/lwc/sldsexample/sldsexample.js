import { LightningElement } from 'lwc';

export default class Sldsexample extends LightningElement {
    //properties
    name = '';
    age = '';

    //capture Name
    handleName(event){
        this.name = event.target.value;
    }

    //capture age
    handleAge(event) {
        this.age = event.target.value;
    }

    //submit
    handleSubmit(){
        console.log('Name-->',this.name);
        console.log('Age-->',this.age);
    }
}