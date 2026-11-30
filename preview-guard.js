/* 미리보기 사이트 안전장치: 입력 폼 제출·로그인·회원가입이 원본 서버로 가지 않게 막는다 */
(function(){
  var MSG='미리보기 사이트입니다. 상담 신청·로그인 등은 이 사이트에서 접수되지 않습니다.';
  function stop(e){ if(e){e.preventDefault();e.stopPropagation();} alert(MSG); return false; }
  try{ HTMLFormElement.prototype.submit=function(){ stop(); }; }catch(e){}
  try{ HTMLFormElement.prototype.requestSubmit=function(){ stop(); }; }catch(e){}
  document.addEventListener('submit',function(e){ stop(e); },true);
  var BLOCK=/\/(member|bbs)\/|login|join|logout|write|_ok\.php|proc\.php|action\.php|mail\.php/i;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    // 11/30: 회원·글쓰기 화면은 복제본 안에 화면 모양만 있음(폼은 막힘). 원본 사이트로 가는 회원·글쓰기 링크만 막는다.
    if(a && BLOCK.test(a.getAttribute('href')) && /mymisarang\.com/.test(a.getAttribute('href'))) return stop(e);
  },true);
  var X=window.XMLHttpRequest&&XMLHttpRequest.prototype.open;
  if(X){ XMLHttpRequest.prototype.open=function(m,u){ if(String(m).toUpperCase()==='POST'){ this.send=function(){ alert(MSG); }; } return X.apply(this,arguments); }; }
  if(window.fetch){ var F=window.fetch; window.fetch=function(u,o){ if(o&&o.method&&String(o.method).toUpperCase()==='POST'){ alert(MSG); return Promise.reject(new Error('preview')); } return F.apply(this,arguments); }; }
  function neuter(){ var fs=document.forms; for(var i=0;i<fs.length;i++){ fs[i].setAttribute('action','#'); fs[i].setAttribute('data-preview','blocked'); } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',neuter); else neuter();
})();
