$(window).load(function(){
/*오른쪽 부분 등장 관련*/
	$("#wrap").find("#btn_quick").click(function(){
		$("#btn_quick").hide();
		$("#close_q").show();
		$("#right").show();
	});
	
	$("#wrap").find("#close_q").click(function(){
		$("#btn_quick").show();
		$("#close_q").hide();
		$("#right").hide();
	});
	
	$("#right").find(".sitemap_btn").click(function(){
		$(".sitemap_whole").show();
	});
	$("#right").find(".close_s").click(function(){
		$(".sitemap_whole").hide();
	});

/*퀵메뉴 슬라이드*/
	var isOpen=false;
	var viewIdx;
	var viewedIdx;
	var list=$('#right .quick_list').find('li');
	var cont=$('#right .quick_contents >div');
	
	$('#right').find('.quick_list').find('li').click(function(){ 
		$(".close_q").show();

		viewIdx=$(this).index();
		if(viewIdx==viewedIdx){
			return;
		}
		list.each(function(){
			viewedIdx=$(this).find('a').removeClass('on');
			list.addClass('open');
		});
		cont.each(function(index,item){
			$(this).hide();
		});
		$(this).find('a').addClass('on');
		$(cont[viewIdx]).show();
		if(isOpen==false){
			$('#right').animate({right:0},400);
			isOpen=true;
		}
		return false;
	});

	$('#right').find('.close_q').click(function(){ 
		$(this).hide();

		$('#right').animate({right:'-410px'},400);
		cont.hide();
		list.each(function(){
			viewedIdx=$(this).find('a').removeClass('on');
			list.removeClass('open');
		});
		isOpen=false;
		return false;
	});

/*수술 후 주의사항*/
	$("#contents").find("#btn_caution").click(function(){
		$("#caution").show();
		$("#btn_caution").hide();
	});

});

/*상단배너롤링*/
	$(function() {
		$("#banner").slideshow_buttontitle({
			time_interval: '3000',
			window_background_color: "#FFF",
			window_padding: '0',
			window_width: '',
			window_height: '90',
			border_size: '0',
			border_color: '#9C0',
			title_text_color: '#000',
			title_background_color: '#9C0',
			button_color: '#bfbfbf',
			button_current_color: '#fd7d88',
			button_size: '10'
		});
	});


/*서브메뉴 노출*/
	$(document).ready(function(){
		   $('.mn1 #lnb1').show();
		   $('.mn2 #lnb2').show();
		   $('.mn3 #lnb3').show();
		   $('.mn4 #lnb4').show();
		   $('.mn5 #lnb5').show();
		   $('.mn6 #lnb6').show();
		   $('.mn7 #lnb7').show();
		   $('.mn8 #lnb8').show();
		   $('.mn9 #lnb9').show();
		   $('.mn10 #lnb10').show();
		   $('.mn11 #lnb11').show();
		   $('.mn12 #lnb12').show();
		   $('.mn13 #lnb13').show();
		   $('.mn14 #lnb14').show();
		   $('.mn15 #lnb15').show(); 		
	});

function navi(n) {
	for(var i=1; i<15; i++) {
		lnb = document.getElementById('lnb'+i);
		if(n==i) {
			lnb.style.display = 'block';
		} else {
			lnb.style.display = 'none';
		}
	}
}


