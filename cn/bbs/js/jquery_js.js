$.datepicker.setDefaults({
	monthNames: ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
	dayNamesMin: ['<font color=red>日</font>', '月', '火', '水', '木', '金', '<font color=blue>土</font>'],
	showMonthAfterYear:false,
	showButtonPanel:true,
	currentText: '今天',
	closeText: '关闭',
	changeYear: true,
	autoSize: true,
	showOn: 'focus',
	regional: 'ko',
	dateFormat: 'yy-mm-dd',
	buttonText: "挂历"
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