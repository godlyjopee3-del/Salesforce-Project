import { LightningElement, api, wire } from 'lwc';
import getOpportunityDetails from '@salesforce/apex/donationClassHandler.getOpportunityDetails';

export default class DonationClass extends LightningElement {
    @api recordId;
    oppName;
    accName;
    amount;
    stage;
    closeDate;
    donationType;

    @wire(getOpportunityDetails, { oppId: '$recordId' })
    wiredOpportunity({ error, data }) {
        if (data) {
            this.oppName = data.Name;
            this.accName = data.Account?.Name;
            this.amount = data.Amount;
            this.stage = data.StageName;
            this.closeDate = data.CloseDate;
            this.donationType = data.Donation_Type__c;
        } else if (error) {
            console.error('Error fetching Opportunity:', error);
        }
    }

    get donationClass() {
        if (this.donationType === 'Major gifts') {
            return 'majorgift';
        } else if (this.donationType === 'General donation') {
            return 'generaldonation';
        }
        return '';
    }
}