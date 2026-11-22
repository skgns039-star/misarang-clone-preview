
var bugs = bugs||{};

bugs.navigator = {};

bugs.navigator.checkResult = null;

bugs.navigator.leftMenuSelect = "#header";
bugs.navigator.leftMenuBodySelect = "#head_body";
//bugs.navigator.wholeAreaSelect = "#wrap";



bugs.navigator.goStateDefaultParams = {
	goTop:true	
};

//항상 유지되야할 이벤트 목록
bugs.navigator.keepEventHandler = {
	"window":{},
	"document":{}
};

bugs.navigator.keepEvents = ["resize", "scroll", "click", "focus", "blur", "dbclick"];

bugs.navigator._nowLoading = false; //지금 컨텐츠 로딩중인지, 다중 로드 방지용

bugs.navigator.wasGoState = false;


bugs.navigator.check = function(){
//	if(bugs.navigator.checkResult != null)
//		return bugs.navigator.checkResult;
	
	var checkResult = {};
	checkResult.pushStateEnable = (history.pushState)?true:false;
	
	if($.browser.name == "msie" && bugs.utils.getIEVersion() > 0 && bugs.utils.getIEVersion() < 11)
		checkResult.hyrendEnable = false;
	else
		checkResult.hyrendEnable = true;
	
//	if(bugs.navigator.needRefresh())
//		checkResult.hyrendEnable = false;
	
	try{
		ua = navigator.userAgent.toLowerCase();
		if(ua.indexOf("mobile") >= 0)
			checkResult.hyrendEnable = false;
	}
	catch(e){}
	
	bugs.navigator.checkResult = checkResult;
	
	return checkResult;
};

bugs.navigator._pushContent = function(url, param){
	
	param = param || {};

	bugs.navigator._setCommonEventHandler(true);
	
	bugs.navigator._hyrendAjax = $.ajax(url,
		{
			data : {
				decorator:"hyrendContent"
			},
			dataType : 'jsonp',
			jsonp : "callback",
			//complete : function(data){ bugs.navigator._debugShow(data); },
			success : function(data){

				bugs.navigator._nowLoading = false;
				
				//if(!bugs.navigator.isValidContent(data.body)){
				//	bugs.navigator._debugShow("page error\n" + url, 3);
				//}
				
				bugs.navigator.removeLayer();
				
				var target = param.target || bugs.navigator.hyrendTargetSelect;
				var title = data.pageTitle || null;
				
				bugs.navigator.hyrendTargetSelect = target;
				
				$(target).html(data.body);
				
				bugs.navigator._arrangeLayout(true);
				
				if(param.goTop)
					setTimeout(bugs.navigator.scrollTop, 100);
				
				var pushData = {};
				pushData.html = data.body;
				
				bugs.navigator._pushState(pushData, title, url);
				
				bugs.navigator._setHyrendClick();
				
				bugs.navigator.setLeftMenuBtnSelected();
				
				bugs.navigator.runHyrendUrlChangeHandler(url);
				
				bugs.navigator.resizeImage();
				
				bugs.navigator.setPageTitle(data.pageTitle);
				
			},
			error : function(data){
				bugs.navigator._debugShow("hyrend content error\n" + url, 3);
			},
			complete : function(){
				bugs.navigator._nowLoading = false;
			}
		});
	
};

bugs.navigator.scrollTop = function(params){
	params = params || {};
	var _top = 0;
	if(params.target){
		_top = params.target.offset().top;
	}
	_top += (params.top || 0);
	
	var _duration = params.duration || 300;
	var _easing = params.easing || "easeOutCubic";
	
	$("body, html").animate( //크롬에서는 body, ie에서는 html
		{scrollTop:_top}, _duration, _easing, 
		function() {
			if(params.complete)
				params.complete();
		});
};

bugs.navigator.scrollTopSel = function(selector, duration, complete){
	var params = {
		target:$(selector),
		top:-$(bugs.navigator.headerSelect).outerHeight(),
		duration:duration || 1000,
		easing:'easeOutQuart',
		complete:complete
	};
	bugs.navigator.scrollTop(params);
};

bugs.navigator._pushState = function(pushData, title, url){
	var checkResult = bugs.navigator.check();
	pushData.pushData = {
			title:title,
			url:url
	};
	if(checkResult.pushStateEnable){
		if(bugs.navigator.wasGoState)
			history.pushState(pushData, title, url);
		else
			history.replaceState(pushData, title, url);
	}
};

bugs.navigator._popContent = function(state){
	if(state == null) return;
	
	var target = bugs.navigator.hyrendTargetSelect;
	$(target).css("height", "auto");
	$(target).removeAttr("height");
	$(target).html(state.html);
	
	bugs.navigator._setHyrendClick();
	
	title = state.pushData.title || state.title || null;
	if(title){
		bugs.navigator.setPageTitle(title);
	}
};

bugs.navigator._isHyrendUrl = function(){
	var matchedUrl = bugs.navigator._getMatchedHyrendUrl();
	if(matchedUrl) return true;
	else return false;
};

bugs.navigator._getMatchedHyrendUrl = function(){
	var hyrendUrls = bugs.navigator.hyrendUrls;
	for(var idx in hyrendUrls){
		if(location.href.indexOf(hyrendUrls[idx]) == 0 ||
				location.href.indexOf(hyrendUrls[idx].replace("#", "")) == 0){
			return hyrendUrls[idx];
		}
	}
	return null;
};

bugs.navigator._usePushState = function(){
	var checkResult = bugs.navigator.check();
	var hasHash = (location.href.indexOf("#") >= 0);
	
	if(checkResult.pushStateEnable && !hasHash){
		return true;
	}
	else
		return false;
};


bugs.navigator._useHashChange = function(){
	var checkResult = bugs.navigator.check();
	var hasHash = (location.href.indexOf("#") >= 0);
	
	if(!checkResult.pushStateEnable && hasHash){
		return true;
	}
	else
		return false;
};


bugs.navigator._setHyrendClick = function(selectorObj){
	
	var checkResult = bugs.navigator.check();
	if(!checkResult.hyrendEnable)
		return;
	
	selector = bugs.navigator.hyrendSelect;
	if(typeof selectorObj != "undefined" && typeof selectorObj == "object"){
		selector = selectorObj;
	}
	
	$(selector).each(function(index){
		if($(this).data("setHyrend")){
			return;
		}
		
		$(this).data("setHyrend", true);
		
		
		$(this).click(function(e){
			url = $(this).attr("href");
			urlInfo = bugs.navigator.getUrlInfo(url);
			if(urlInfo == null)
				return;
			
			e.preventDefault();
			
			loginRequired = ($(this).attr("loginRequired") || "").toUpperCase();
			if(loginRequired){
				
				needLogin = false;
				
				try{
					needLogin = !g_isLogged;
				}catch(e){}
				
				if(needLogin && loginRequired){
					if(loginRequired == "LAYER"){
						bugs.ui.showLoginLayer();
					}
					else if(loginRequired == "PAGE"){
						bugs.navigator.goLoginPage({rUrl:url});
					}
					
					return;
				}
			}
			
			bugs.navigator._debugShow("a.hyrend -- " + url + "\n");
			
			newParams = {};
			newParams.goTop = "false,n".indexOf($(this).attr("goTop")||"true") >= 0 ? false : true; //기본값이 true라서 flase인지만 체크
			
			bugs.navigator.goState(url, newParams);
		});
	});
};





bugs.navigator._setHyrendStateEvent = function(){

	//hyrend 이벤트
	var checkResult = bugs.navigator.check();
	if(!checkResult.hyrendEnable)
		return;
	
	if(checkResult.pushStateEnable){
		$(window).on("popstate", function(event){
			var state = event.originalEvent.state;
			if(state){
				bugs.navigator.arrangeLayout(true);
			}
		});
	}
	else{
		$(window).hashchange(function(){
			//alert(location + " / " + location.hash);
			var url = bugs.navigator.getHyrendUrl_state(location.href);
			bugs.navigator._pushContent(url, bugs.navigator._goStateParams||{});
		});
		var hash = location.hash.replace("#", "");
		//var indexHash = "/, www";
		if(hash != ""){
			$(window).hashchange();	
		}
	}
};





//첫페이지확인
bugs.navigator.checkFirstPage = function(){
	
	var saveState = false;
	
	if(document.referrer == "")
		saveState = true;
	

};

bugs.navigator.arrangeLayout = function(isBodyContentChanged){

	if(window._arrLay_delay_tid){
		//bugs.navigator._debugShow("stop:" + window._arrLay_delay_tid, 3);
		return;
	}
	else{
		window._arrLay_delay_tid = setTimeout(function(){
			//bugs.navigator._debugShow("run:" + window._arrLay_delay_tid);
			window._arrLay_delay_tid = null;
			bugs.navigator._arrangeLayout(true);
		}, 300);
	}
};

bugs.navigator._arrangeLayout = function(isBodyContentChanged){
	
	bugs.navigator._debugShow("bugs.navigator.arrangeLayout");
	
	//왼쪽메뉴
	var lmH = $(window).height() - $(bugs.navigator.headerSelect).outerHeight();
	if($(bugs.navigator.leftMenuSelect).height() != lmH){
		$([bugs.navigator.leftMenuSelect, bugs.navigator.leftMenuBodySelect].join(",")).height(lmH);
		bugs.scroll.reinit();
	}

};





bugs.navigator._setCommonEventHandler = function(offOthers){
	
	offOthers = offOthers || false;
	
	/*
	 * hyrend 방식에서는 페이지 갱신이 안되서, 
	 * 각 페이지에 있는 $(window).scroll 등의 window 이벤트 핸들러들이 계속 쌓이는 현상이 생김
	 * 그래서 window,document 이벤트를 off 하고 다시 세팅해줌.
	 * 
	 */

	bugs.navigator.scrollEvent = function(){
		if(bugs.navigator._tid_scrollEvent)
			return;
		else{
			bugs.navigator._tid_scrollEvent = setTimeout(function(){
				bugs.navigator._tid_scrollEvent = null;
				bugs.navigator._scrollEvent();
			}, 50);
		}	
	};
	
	bugs.navigator._scrollEvent = function(){
		bugs.navigator.arrangeLayout();
	};

	bugs.navigator.resizeEvent = function(){
		if(bugs.navigator._tid_resizeEvent)
			return;
		else{
			bugs.navigator._tid_resizeEvent = setTimeout(function(){
				bugs.navigator._tid_resizeEvent = null;
				bugs.navigator._resizeEvent();
			}, 100);
		}	
	};
	
	bugs.navigator._resizeEvent = function(){
		bugs.navigator.arrangeLayout(true);
	};
	
	bugs.navigator.addEventHandler("window", "scroll", bugs.navigator.scrollEvent);
	bugs.navigator.addEventHandler("window", "resize", bugs.navigator.resizeEvent);

	var _keh = bugs.navigator.keepEventHandler;
	for(var _p1 in _keh){
		for(var _p2 in bugs.navigator.keepEvents){
			var _evt = bugs.navigator.keepEvents[_p2];
			
			//bugs.navigator._debugShow("off - " + _p1 + "." + _evt);
			if(offOthers)
				$(eval(_p1)).off(_evt);
		
			if(_keh[_p1][_evt]){
				//bugs.navigator._debugShow("on - " + _p1 + "." + _evt);
				$(eval(_p1)).on(_evt, function(event){
					var target = ""; 
					if(event.currentTarget == window)
						target = "window";
					else if(event.currentTarget == document)
						target = "document";
					bugs.navigator.runEventHandler(target, event.type);
				});
			}
		}
	}
};

bugs.navigator.runEventHandler = function(targetStr, eventStr){
	var _keh = bugs.navigator.keepEventHandler;
	for(var _f in _keh[targetStr][eventStr]){
		_keh[targetStr][eventStr][_f]();
	}
};

bugs.navigator.addEventHandler = function(targetStr, eventStr, func){
	var _keh = bugs.navigator.keepEventHandler;
	_keh[targetStr] = _keh[targetStr] || {};
	_keh[targetStr][eventStr] = _keh[targetStr][eventStr] || [];
	
	_keh[targetStr][eventStr].push(func);
};


bugs.navigator._debugShow = function(msg, level){
	try{
		msg = "[bugs.navigator.js]\n" + msg;
		bugs.debug.show(msg, level);
	}
	catch(e){}
};

$(document).ready(function(){
	
	bugs.navigator._setCommonEventHandler();
	
	bugs.navigator._setHyrendStateEvent();
	
	bugs.navigator.checkFirstPage();
	//ajax 성공 시 dataType이 html인 경우만 레이아웃 컨텐츠 영역 다시 계산
	$(document).ajaxSuccess(function(e, xhr, settings){
		if(settings.dataType == "html" || settings.dataType == "HTML"){
			bugs.navigator.arrangeLayout(true);
		}
	});
	
	setTimeout(function(){
		bugs.navigator._arrangeLayout(true);
	}, 100);

	setTimeout(function(){
		bugs.navigator._setHyrendClick();
	}, 300);
	
	
});


