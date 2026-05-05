import { LightningElement,track } from 'lwc';

export default class LeadInput extends LightningElement {
   @track score = 0;
    
    handleUpdate() {
        // Get the current value directly from the input
        const ScoreInput = this.template.querySelector('lightning-input');
        const value = ScoreInput.value;

        if (value >= 0 && value <= 100) {
            this.score = value;   // Pass to child instantly
        } else {
            this.score = 0; 
        }
    }
}