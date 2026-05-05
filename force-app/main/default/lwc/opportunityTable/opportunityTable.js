import { LightningElement, wire } from 'lwc';
import getMyOpportunities from '@salesforce/apex/OpportunityController.getMyOpportunities';

export default class OpportunityTable extends LightningElement {
    @wire(getMyOpportunities)
    opportunityList;
}