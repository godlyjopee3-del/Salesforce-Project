public with sharing class PBEController {

    @AuraEnabled(cacheable=true)
    
    public static List<PricebookEntry> getpricebookEntries() {
        return[select Id, Product2.Name,UnitPrice,IsActive from PricebookEntry WHERE Pricebook2.IsStandard = true order by Product2.Name ASC];


    }

    @AuraEnabled(cacheable = true)
    public static Integer getTotalCount(){

        return [SELECT COUNT() FROM PricebookEntry ];
    }

    @AuraEnabled(cacheable = true)
    public static Integer getActiveCount(){

        return [SELECT COUNT() FROM PricebookEntry WHERE IsActive = TRUE];
    
    
    }
    @AuraEnabled
    public static string savepricebookEntries(List<pricebookEntry> Entries){

        if(entries ==null || entries.isEmpty()){
            return 'No entries to update';
        }
        try{
            update Entries;
            return 'success';
        }catch(Exception e){
            return 'error: ' + e.getMessage();
        }
    }

    @AuraEnabled
    public static void updatePricebookEntries(List<PricebookEntry> entriesToUpdate) {
        try {
            if (entriesToUpdate != null && !entriesToUpdate.isEmpty()) {
                update entriesToUpdate;
            }
        } catch (DmlException e) {
            throw new AuraHandledException('Error updating pricebook entries: ' + e.getMessage());
        }
    }
}
