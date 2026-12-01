/* Визуалы уроков: этапы, профиль позиций, спираль, внутри/вокруг. Ничего не отправляется и не сохраняется. */
var T_=function(r,e){return document.documentElement.lang==='en'?e:r};
(function(){
 function $(s,r){return (r||document).querySelector(s)}
 function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
 document.addEventListener('DOMContentLoaded',function(){
  $$('[data-timeline]').forEach(function(f){
   $$('.vtl__c',f).forEach(function(c){c.addEventListener('click',function(){
    $$('.vtl__c',f).forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
    $$('.vtl__e',f).forEach(function(e){e.hidden=!(c.dataset.t==='all'||e.dataset.t===c.dataset.t)})
   })})
  });
  $$('[data-tri]').forEach(function(f){
   $('.vtri__go',f).addEventListener('click',function(){
    var rs=$$('.vtri__r',f),c={ok:0,slogan:0,no:0},todo=[],n=0;
    rs.forEach(function(r){var x=$('input:checked',r);if(!x)return;n++;c[x.value]++;if(x.value!=='ok')todo.push(r.dataset.q)});
    $('.vtri__out',f).hidden=false;var t=$('.vtri__txt',f),l=$('.vtri__list',f);l.innerHTML='';
    if(!n){t.textContent=T_('Отметьте хотя бы один вопрос.','Mark at least one question.');return}
    t.textContent=T_('Конкретно: '+c.ok+', лозунгом: '+c.slogan+', пока не знаю: '+c.no+'. ','Concretely: '+c.ok+', with a slogan: '+c.slogan+', don\'t know yet: '+c.no+'. ')+(todo.length?T_('Над этими вопросами стоит поработать вместе с супервизоркой:','These questions are worth working on together with a supervisor:'):T_('Вы ответили конкретно на все отмеченные вопросы.','You answered all the marked questions concretely.'));
    todo.forEach(function(q){var li=document.createElement('li');li.textContent=q;l.appendChild(li)})
   })
  });
  $$('[data-stages]').forEach(function(f){
   $$('.vstage__b',f).forEach(function(b){b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    $$('.vstage__b',f).forEach(function(x){x.setAttribute('aria-expanded','false')});
    $$('.vstage__p',f).forEach(function(p){p.hidden=true});
    if(!open){b.setAttribute('aria-expanded','true');$('.vstage__p[data-i="'+b.dataset.i+'"]',f).hidden=false}
   })})
  });
  $$('[data-profile]').forEach(function(f){
   $('.vprof__go',f).addEventListener('click',function(){
    var rs=$$('.vprof__r',f),chart=$('.vprof__chart',f),n=0,pos=0,neg=0,html='';
    rs.forEach(function(r){var c=$('input:checked',r);var v=c?+c.value:null;if(v===null)return;n++;if(v>0)pos++;if(v<0)neg++;
     var w=Math.abs(v)*50;var bar=v===0?'':'<div class="vprof__bar vprof__bar--'+(v>0?'pos':'neg')+'" style="width:'+w+'%"></div>';
     html+='<div class="vprof__row"><span>'+r.dataset.axis+'</span><div class="vprof__track">'+bar+'</div></div>'});
    var out=$('.vprof__out',f),t=$('.vprof__txt',f);out.hidden=false;
    if(!n){chart.innerHTML='';t.textContent=T_('Отметьте хотя бы одну ось.','Mark at least one axis.');return}
    chart.innerHTML='<div class="vprof__ax"><span>'+T_('← чаще барьеры','← more often barriers')+'</span><span>'+T_('чаще преимущества →','more often advantages →')+'</span></div>'+html;
    t.textContent=T_('Отмечено осей: '+n+'. Чаще преимущества: '+pos+', чаще барьеры: '+neg+', по-разному: '+(n-pos-neg)+'. Это ваш рабочий набросок, а не оценка.','Axes marked: '+n+'. More often advantages: '+pos+', more often barriers: '+neg+', mixed: '+(n-pos-neg)+'. This is your working sketch, not an assessment.');
   })
  });
  $$('[data-spiral]').forEach(function(f){
   $('.vsp__go',f).addEventListener('click',function(){
    var N=+f.dataset.n,svg=$('.vsp__svg',f),pts=[],i,a,r,cx=160,cy=160,d='';
    for(i=0;i<=120;i++){a=i/120*Math.PI*2*2;r=20+i/120*120;pts.push([cx+r*Math.cos(a-Math.PI/2),cy+r*Math.sin(a-Math.PI/2)]);d+=(i?'L':'M')+pts[i][0].toFixed(1)+' '+pts[i][1].toFixed(1)}
    var h='<path d="'+d+'" fill="none" stroke="#7A3FE0" stroke-width="3" opacity=".35"/>',txt=[];
    $$('.vsp__r',f).forEach(function(r0,j){var c=$('input:checked',r0);if(!c)return;var s=+c.value,k=Math.round((s-0.5)/N*120),p=pts[Math.min(120,k)];
     h+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="11" fill="'+(j?'#1FB574':'#5A2BA8')+'"/><text x="'+p[0].toFixed(1)+'" y="'+(p[1]+4).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">'+(j+1)+'</text>';
     txt.push($('legend',r0).textContent+T_(': стадия ',': stage ')+s)});
    svg.innerHTML=h;$('.vsp__out',f).hidden=false;$('.vsp__txt',f).textContent=txt.length?txt.join('; ')+T_('. Если сферы на разных стадиях, это нормально: схема описывает спираль, а не лестницу.','. If the areas are at different stages, that is normal: the scheme describes a spiral, not a ladder.'):T_('Выберите стадию хотя бы для одной сферы.','Choose a stage for at least one area.')
   })
  });
  $$('[data-selfcheck]').forEach(function(f){
   $('.vsc__go',f).addEventListener('click',function(){
    var a=$$('input[data-s=in]:checked',f).length,b=$$('input[data-s=out]:checked',f).length,t=a+b;
    $('.vsc__out',f).hidden=false;var txt=$('.vsc__txt',f);
    if(!t){$('.vsc__in',f).style.width='0';$('.vsc__ou',f).style.width='0';txt.textContent=T_('Отметьте хотя бы один пункт.','Mark at least one item.');return}
    $('.vsc__in',f).style.width=(a/t*100)+'%';$('.vsc__ou',f).style.width=(b/t*100)+'%';
    txt.textContent=T_('Внутри: '+a+', вокруг: '+b+'. ','Inside: '+a+', around: '+b+'. ')+(b===0?T_('Попробуйте спросить: что происходило вокруг, помимо моих мыслей?','Try asking: what was going on around me, besides my thoughts?'):a===0?T_('Попробуйте спросить: что я чувствовала в этих условиях?','Try asking: what did I feel in these conditions?'):T_('Оба списка непустые: можно держать вместе то, что чувствуешь, и то, что происходит.','Both lists are non-empty: you can hold together what you feel and what is happening.'))
   })
  });
 })
})();
