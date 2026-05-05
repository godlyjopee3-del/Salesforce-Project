import { LightningElement,wire,track } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import IncrescoLogo from '@salesforce/resourceUrl/IncrescoLogo';
import getTotalCount from '@salesforce/apex/PBEController.getTotalCount';
import getActiveCount from '@salesforce/apex/PBEController.getActiveCount';
import getpricebookEntries from '@salesforce/apex/PBEController.getpricebookEntries';
import updatePricebookEntries from '@salesforce/apex/PBEController.updatePricebookEntries';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class PbeManagement extends LightningElement {
    logoUrl = IncrescoLogo;
    @track totalCount = 0;
    @track activeCount = 0;
    @track score = 0; //percentage for progress bar.
    @track entries = {data : []};
    @track draftValues = [];
    wiredTotal;
    wiredActive;
    wiredEntriesResult;
    
get logoStyle() {
    // Example: show logo at 30% opacity
    return 'opacity:0.3;';
}
    @wire(getTotalCount)
    wiredTotalCount(result){
        this.wiredTotal = result;
        if(result.data){
            this.totalCount = result.data;
            this.calculatescore();
        }
    }

    @wire(getActiveCount)
    wiredActiveCount(result){
        this.wiredActive = result;
        if(result.data){
            this.activeCount = result.data;
            this.calculatescore();
        }
    }

    @wire(getpricebookEntries)
    wiredEntries(result){
        this.wiredEntriesResult = result;
        const {data, error} = result;
        
        if(data){
            this.entries = {
                data: data.map(entry => ({
                    ...entry, // spread operator: copies all fields from the original record
                    Id: entry.Id, // explicitly include Id for inline editing
                    IsActive: entry.IsActive, // explicitly include IsActive for inline editing
                    productName: entry.Product2.Name // flatten the nested field for easier access
                }))
            };
        } else if (error){
            console.error(error);
        }
    }
    calculatescore() {
        if(this.totalCount>0){
            this.score = Math.round((this.activeCount/this.totalCount)*100)

            }
        }

    //data table columns
    columns = [
        { label: 'Product Name', fieldName: 'productName', type: 'text' },
        { label: 'Std Price', fieldName: 'UnitPrice', type: 'currency' },
        { label: 'Active', fieldName: 'IsActive', type: 'boolean', editable: true }
    ];

    

    async handleSave(event) {
        const updatedFields = event.detail.draftValues;
        console.log('Updated Fields to Save:', JSON.stringify(updatedFields));

        try {
            await updatePricebookEntries({ entriesToUpdate: updatedFields });
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Success',
                    message: 'Records updated successfully',
                    variant: 'success'
                })
            );
            this.draftValues = [];
            
            // Refresh wire adapters to get updated data
            return Promise.all([
                refreshApex(this.wiredTotal),
                refreshApex(this.wiredActive),
                refreshApex(this.wiredEntriesResult)
            ]);
        } catch (error) {
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error updating records',
                    message: error.body?.message || error.message,
                    variant: 'error'
                })
            );
        }
    }

}