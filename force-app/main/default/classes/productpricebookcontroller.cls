public with sharing class productpricebookcontroller {

    @AuraEnabled(cacheable=true)


    public  static List<PricebookEntry> getpricebookEntries(){
      return [SELECT Id, Product2.Name, UnitPrice,IsActive FROM PricebookEntry WHERE Pricebook2.IsStandard = true ORDER BY Product2.Name ASC];
    }
}
        