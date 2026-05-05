public with sharing class OpportunityController {
    @AuraEnabled(cacheable=true)
    public static List<Opportunity> getMyOpportunities() {
        return OpportunityHandler.fetchMyOpportunities();
    }
}