
var bugs = bugs||{};

bugs.scroll = {};

bugs.scroll.scrollSelector = "#head_body, .innerScroll, .jScroll";

//스크롤바 세팅
bugs.scroll.setScrollBar = function(selector, force){
	
	var select = selector || bugs.scroll.scrollSelector;
	var isForce = force || false;
	var autoScrollVar;
	$(select).each(function(){
		if(!isForce){
			autoScrollVar = $(this).attr("autoScroll") || null;
			if(autoScrollVar && autoScrollVar == "N")
				return true; //continue
		}
		

		$(this).jScrollPane(
			{
				//autoReinitialise: true,
				//autoReinitialiseDelay:100,
				animateScroll: true,
				animateDuration:100,
				mouseWheelPreventDefault: true,
				isVerticalScrollBarHide : true,
				contentWidth : '0px',
				verticalGutter : 0
			}
		).on("mouseover", function(){
			$(this).find("div.jspVerticalBar").show();
		}).on("mouseout",function(){
			$(this).find("div.jspVerticalBar").hide();
		});
		
	});
	
};

/*
 * autoReinitialise: true 하면 window의 scroll 이벤트가 계~속 발생함(마우스로 스크롤 안해도 발생)
 * $(window).scroll 이벤트에 걸린 다른 코드들이 합창을 해버리는 바람에 cpu 먹통
 * 가능한 쓰지말고 필요할때만 bugs.scroll.reinit 를 사용하자.
 */

bugs.scroll.reinit = function(selector, moveTarget, force){

	var selector = selector || bugs.scroll.scrollSelector;
	var isForce = force || false;
	var autoScrollVar;
	
	$(selector).each(function(index){

		if(!isForce){
			autoScrollVar = $(this).attr("autoScroll") || null;
			if(autoScrollVar && autoScrollVar == "N")
				return true; //continue
		}
		
		try{
			var isVerticalScrollBarHide = true;
			if(moveTarget)
				isVerticalScrollBarHide = false;
			
			$(this).data("jsp").reinitialise({isVerticalScrollBarHide:isVerticalScrollBarHide});
		}
		catch(e){}
		
		if(moveTarget){
			bugs.scroll.moveScroll($(this), moveTarget);
		}
		
	});
};

bugs.scroll.moveScroll = function(selector, target){
	var selector = selector || bugs.scroll.scrollSelector;
	
	try{
		//bugs.debug.show("bugs.scroll.reinit\n");
		if(typeof target =="object"){
			$(selector).data("jsp").scrollToElement(target);
		}else{
			$(selector).data("jsp").scrollToY(target);
		}
	}
	catch(e){}
};

$(document).ready(function(){
	setTimeout(function(){
		bugs.scroll.setScrollBar();
	}, 10);
});