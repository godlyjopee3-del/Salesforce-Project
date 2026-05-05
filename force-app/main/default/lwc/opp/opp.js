import { LightningElement } from 'lwc';

export default class OpportunityTable extends LightningElement {
    // Define one opportunity record
    opportunity = {
        Id: '1',
        Name: 'ABC Corp Deal',
        StageName: 'Prospecting',
        Amount: '₹1,00,000',
        CloseDate: '2026-03-30'
    };
}