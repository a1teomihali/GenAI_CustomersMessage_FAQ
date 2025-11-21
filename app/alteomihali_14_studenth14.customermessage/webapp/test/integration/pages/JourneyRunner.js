sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"alteomihali14studenth14/customermessage/test/integration/pages/CustomerMessageList",
	"alteomihali14studenth14/customermessage/test/integration/pages/CustomerMessageObjectPage"
], function (JourneyRunner, CustomerMessageList, CustomerMessageObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('alteomihali14studenth14/customermessage') + '/test/flpSandbox.html#alteomihali14studenth14custome-tile',
        pages: {
			onTheCustomerMessageList: CustomerMessageList,
			onTheCustomerMessageObjectPage: CustomerMessageObjectPage
        },
        async: true
    });

    return runner;
});

