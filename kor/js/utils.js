
var bugs = bugs||{};

bugs.utils = bugs.utils || {};

bugs.utils.Waiter = function(checkFunc, onReadyFunc, intervalTime){
	this.checkFunc = checkFunc;
	this.onReadyFunc = onReadyFunc;
	this.intervalTime = intervalTime || 100;
};

bugs.utils.Waiter.prototype = {
	wait : function(){
		if(this.checkFunc()){
			console.debug(this);
			if(this.onReadyFunc)
				this.onReadyFunc();
			
			delete this;
		}
		else{
			this.again();
		}
	},
	again : function(){
		this.tid = setTimeout(this.wait.bind(this), this.intervalTime);
	},
	stop : function(){
		clearTimeout(this.tid);
	}
};

bugs.utils.wait = function(checkFunc, onReadyFunc, intervalTime){
	var waiter = new bugs.utils.Waiter(checkFunc, onReadyFunc, intervalTime);
	waiter.wait();
	
	return waiter;
};


bugs.utils.getJsonp = function(url, data, param){
	data.decorator = "jsonp";
	var ajaxParam = {
		data : data,
		dataType : "jsonp",
		jsonp : "callback"
	};
	ajaxParam = bugs.utils.addObjectProp(ajaxParam, param, true);
	return $.ajax(url, ajaxParam);
};

bugs.utils.addObjectProp = function(target, add, overwrite){
	if(typeof(overwrite) == "undefined")
		
	overwrite = overwrite || true;
	for(var prop in add){
		if(overwrite || (typeof(target[prop]) == "undefined") ){
			target[prop] = add[prop];
		}
	}
	return target;
};

bugs.utils.htmlDecode = function(str){
	var e = document.createElement('div');
	e.innerHTML = str;
	return e.childNodes[0].nodeValue;	
};

bugs.utils.getIEVersion = function() {
	var sAgent = window.navigator.userAgent;
	var Idx = sAgent.indexOf("MSIE");

	// If IE, return version number.
	if (Idx > 0) 
		return parseInt(sAgent.substring(Idx+ 5, sAgent.indexOf(".", Idx)));

	// If IE 11 then look for Updated user agent string.
	else if (!!navigator.userAgent.match(/Trident\/7\./))
		return 11;

	else
		return 0; //It is not IE
};

bugs.utils.getTridentVersion = function(){
	var agent = navigator.userAgent.toLowerCase();

	if(agent.indexOf("trident/7")!=-1){
		return 11;
	}else if(agent.indexOf("trident/6")!=-1){
		return 10;
	}else if(agent.indexOf("trident/5")!=-1){
		return 9;
	}else if(agent.indexOf("trident/4")!=-1){
		return 8;
	}else{
		return 0;
	}	
};

bugs.utils.isIECompatibleMode = function(){
	ieVer = bugs.utils.getIEVersion();
	triVer = bugs.utils.getTridentVersion();
	
	bugs.utils._debugShow("ieVer:" + ieVer + " triVer:" + triVer);
	
	if(ieVer > 0 && triVer > 0 && ieVer != triVer){
		return true;
	}
	
	return false;
};

bugs.utils._debugShow = function(msg, level){
	try{
		msg = "[bugs.utils.js]<br>" + msg;
		bugs.debug.show(msg, level);
	}
	catch(e){}
};