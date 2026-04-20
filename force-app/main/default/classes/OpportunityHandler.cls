public with sharing class OpportunityHandler {
    public static List<Opportunity> fetchMyOpportunities() {
        return [
            SELECT Id, Name, StageName, Amount, CloseDate, Owner.Name
            FROM Opportunity
            WHERE OwnerId = :UserInfo.getUserId()
            ORDER BY CloseDate ASC
        ];
    }
}