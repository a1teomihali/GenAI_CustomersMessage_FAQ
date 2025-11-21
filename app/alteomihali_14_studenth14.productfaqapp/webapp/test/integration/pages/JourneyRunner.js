sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"alteomihali14studenth14/productfaqapp/test/integration/pages/ProductFAQList",
	"alteomihali14studenth14/productfaqapp/test/integration/pages/ProductFAQObjectPage"
], function (JourneyRunner, ProductFAQList, ProductFAQObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('alteomihali14studenth14/productfaqapp') + '/test/flpSandbox.html#alteomihali14studenth14product-tile',
        pages: {
			onTheProductFAQList: ProductFAQList,
			onTheProductFAQObjectPage: ProductFAQObjectPage
        },
        async: true
    });

    return runner;
});

