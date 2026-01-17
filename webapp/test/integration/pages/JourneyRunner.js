sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"testwf/test/integration/pages/WfTasksList",
	"testwf/test/integration/pages/WfTasksObjectPage"
], function (JourneyRunner, WfTasksList, WfTasksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('testwf') + '/test/flp.html#app-preview',
        pages: {
			onTheWfTasksList: WfTasksList,
			onTheWfTasksObjectPage: WfTasksObjectPage
        },
        async: true
    });

    return runner;
});

