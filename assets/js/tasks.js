/* Интерактив уроков: сортировка, случай с выбором, конструктор. Ничего не отправляется на сервер и не сохраняется. */
var T_=function(r,e){return document.documentElement.lang==='en'?e:r};
(function(){
  function $(s,r){return (r||document).querySelector(s)}
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('[data-sort]').forEach(function(box){
      var btn=$('.sort__check',box), out=$('.sort__out',box);
      btn.addEventListener('click',function(){
        var fs=box.querySelectorAll('fieldset[data-right]'), right=0, empty=0;
        fs.forEach(function(f){ if(!f.querySelector('input:checked')) empty++; });
        out.hidden=false;
        if(empty){ out.className='sort__out fb'; out.textContent=T_('Выберите ответ для каждой строки: осталось '+empty+'.','Choose an answer for each row: '+empty+' left.'); return; }
        fs.forEach(function(f){
          var ch=f.querySelector('input:checked'), ok=ch.value===f.getAttribute('data-right');
          if(ok) right++;
          var note=f.querySelector('.fb'); if(!note){note=document.createElement('div');f.appendChild(note);}
          note.className='fb fb--'+(ok?'yes':'no'); note.setAttribute('role','status');
          note.innerHTML='<b>'+(ok?T_('Верно','Correct'):T_('Не совсем','Not quite'))+'</b>'+(ok?'':T_('Правильный ответ: ','Correct answer: ')+f.getAttribute('data-name')+'.');
        });
        out.className='sort__out fb fb--yes'; out.textContent=T_('Верно '+right+' из '+fs.length+'. Здесь важно не число, а то, чем отличаются группы.','Correct: '+right+' of '+fs.length+'. What matters here is not the number but how the groups differ.');
      });
    });
    document.querySelectorAll('[data-case]').forEach(function(box){
      var fb=$('.case__fb',box);
      box.querySelectorAll('.caseopt').forEach(function(b){
        b.addEventListener('click',function(){
          box.querySelectorAll('.caseopt').forEach(function(x){x.setAttribute('aria-expanded','false')});
          b.setAttribute('aria-expanded','true');
          var v=b.getAttribute('data-fit');
          var lbl=(document.documentElement.lang==='en'?{yes:'A good move',partly:'Possibly, but…',no:'Better not this way'}:{yes:'Хороший ход',partly:'Возможно, но…',no:'Лучше не так'})[v];
          fb.className='case__fb fb fb--'+v; fb.hidden=false; fb.innerHTML='<b>'+lbl+'</b>'+b.getAttribute('data-fb');
        });
      });
    });
    document.querySelectorAll('[data-build]').forEach(function(box){
      var btn=$('.build__check',box), out=$('.build__out',box);
      btn.addEventListener('click',function(){ out.hidden=false; });
    });
  });
})();
