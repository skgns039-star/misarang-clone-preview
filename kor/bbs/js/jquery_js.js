$.datepicker.setDefaults({
	monthNames: ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'],
	dayNamesMin: ['<font color=red>일</font>', '월', '화', '수', '목', '금', '<font color=blue>토</font>'],
	showMonthAfterYear:false,
	showButtonPanel:true,
	currentText: '오늘',
	closeText: '닫기',
	changeYear: true,
	autoSize: true,
	showOn: 'focus',
	regional: 'ko',
	dateFormat: 'yy-mm-dd',
	buttonText: "달력"
});

function drawOption(id, l_code, all_yn, match_code){
	$.getJSON("/common/codeJsonList.jsp"
			,{
					l_code : l_code
					, all_yn : all_yn
			}
			,function(data){
				$("#" + id).empty();
				var html = "";
				$.each(data, function(index, entry){
						html += "<option value='" + entry["code"] + "' ";
						if(match_code == entry["code"]){
							html += "selected='selected' ";
						}
							html += ">" + entry["code_nm"];
						html += "</option>";
					});
				$("#" + id).append(html);
			});
}

function drawCheckbox(id, name, l_code, all_yn, class_nm, match_code){
	$.getJSON("/common/codeJsonList.jsp"
			,{
					l_code : l_code
					, all_yn : all_yn
			}
			,function(data){
				$("#" + id).empty();
				var html = "";
				$.each(data, function(index, entry){
						html += "<label for='" + name + "_" + entry["code"] +  "'>"
							+ "<input type='checkbox' name='" + name + "' "
							+ "id='" + name + "_" + entry["code"] +  "' value='" + entry["code"] + "' ";
						if(match_code != "" && match_code.indexOf(entry["code"]) > -1){
							html += "checked='checked' ";
						}

						if(class_nm != ""){
							html += "class='" + class_nm + "' ";
						}

						
						html += "/>&nbsp;"
							+ entry["code_nm"] + "</label>&nbsp;";
					});
				$("#" + id).append(html);
			});
}

function drawRadio(id, name, l_code, all_yn, class_nm, match_code){
	$.getJSON("/common/codeJsonList.jsp"
			,{
					l_code : l_code
					, all_yn : all_yn
			}
			,function(data){
				$("#" + id).empty();
				var html = "";
				$.each(data, function(index, entry){
						html += "<label for='" + name + "_" + entry["code"] +  "'>"
							+ "<input type='radio' name='" + name + "' "
							+ "id='" + name + "_" + entry["code"] +  "' value='" + entry["code"] + "' ";
						if(match_code == ""){
							html += (index == 0?"checked='checked' ":"");
						}else{
							html += (match_code == entry["code"]?"checked='checked' ":"");
						}

						if(class_nm != ""){
							html += "class='" + class_nm + "' ";
						}

						
						html += "/>&nbsp;"
							+ entry["code_nm"] + "</label>&nbsp;";
					});
				$("#" + id).append(html);
			});
}