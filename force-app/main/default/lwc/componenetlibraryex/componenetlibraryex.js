import { LightningElement } from 'lwc';

export default class Componenetlibraryex extends LightningElement {

    formData = { name:'', age:''};
    submitted = false;

    handleClick(){
        //get the value from name input
        const name = this.template.querySelector('lightning-input[data-id="name"]').value;
        //get the value from age input
        const age = this.template.querySelector('lightning-input[data-id="Age"]').value;
        //validation
        if(!name||!age){
            console.log('Please fill all the fields');
            return;
        }

        //store values
        this.formData = {name,age};
        console.log('formData', JSON.stringify(this.formData));
        this.submitted = true;
        //log the values
        console.log('name', name);
        console.log('Age:',age);
    }
}