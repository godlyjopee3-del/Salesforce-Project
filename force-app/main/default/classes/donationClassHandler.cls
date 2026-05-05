public with sharing class donationClassHandler {
    @AuraEnabled(cacheable=true)
    public static Opportunity getOpportunityDetails(Id oppId) {
        return [
            SELECT Id,
                   Name,
                   Account.Name,
                   AccountId,
                   StageName,
                   CloseDate,
                   Donation_Type__c
            FROM Opportunity
            WHERE Id = :oppId
            LIMIT 1
        ];
    }
}