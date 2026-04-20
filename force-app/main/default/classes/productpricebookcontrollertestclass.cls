@IsTest
private class ProductPricebookControllerTest {

    @TestSetup
    static void setupTestData() {
        Product2 testProduct = new Product2(Name = 'Test Product', IsActive = true);
        insert testProduct;

        Id standardPricebookId = Test.getStandardPricebookId();

        insert new PricebookEntry(
            Pricebook2Id = standardPricebookId,
            Product2Id = testProduct.Id,
            UnitPrice = 100.00,
            IsActive = true
        );
    }

    @IsTest
    static void testGetPricebookEntries() {
        Test.startTest();
        List<PricebookEntry> entries = ProductPricebookController.getPricebookEntries();
        Test.stopTest();

        Assert.isFalse(entries.isEmpty(), 'Entries should not be empty');
        Assert.areEqual('Test Product', entries[0].Product2.Name, 'Product name should match');
        Assert.areEqual(100.00, entries[0].UnitPrice, 'Unit price should match');
        Assert.isTrue(entries[0].IsActive, 'Entry should be active');
    }
}