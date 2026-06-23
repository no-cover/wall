'use strict';
// service

module.exports.onStart = function() {

	var appId = 'VfSDNITC9n.Wall';
	
	// launch app
	(function launch() {
	
	    var appctrl = new tizen.ApplicationControl(
	        'http://tizen.org/appcontrol/operation/view',
	        null, null, null, null
	    );
	
	    tizen.application.launchAppControl(
	        appctrl,
	        appId,
	        function () {
	            console.log("[Notice] Launch success: " + appId);
	            log("[Notice] Launch success: " + appId);
	
	        },
	        function (error) {
	            console.log("[Notice] error : " + error);
	            log("[Notice] error : " + error);
	        }
	    );
	    tizen.application.getCurrentApplication().exit()
	})();

}

module.exports.onRequest = function(){ return undefined; };
module.exports.onExit = function(){ return undefined; };
