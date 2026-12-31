(function(){
  var MINUTES=4;
  var old=document.getElementById('_gem_belive');
  if(old){clearInterval(window._gemBeLiveTimer);window._gemBeLiveTimer=null;old.remove();return;}
  if(location.hostname!=='mkp.gem.gov.in'){alert('Be Live: open your GeM dashboard (mkp.gem.gov.in) first.');return;}
  var fails=0,lastOk=null;
  var btn=document.createElement('button');
  btn.id='_gem_belive';
  btn.type='button';
  btn.style.cssText='position:fixed;bottom:15px;left:15px;z-index:99999;background:#37474F;color:#fff;border:2px solid #f0a500;border-radius:6px;padding:8px 12px;font:bold 12px Arial,sans-serif;cursor:pointer;';
  function show(){
    var on=!!window._gemBeLiveTimer;
    btn.innerHTML='<span style="display:inline-block;width:9px;height:9px;border-radius:9px;margin-right:6px;background:'+(on?'#00e676':'#f44336')+'"></span>Be Live';
  }
  function stop(msg){
    clearInterval(window._gemBeLiveTimer);
    window._gemBeLiveTimer=null;
    show();
    if(msg)alert('Be Live stopped: '+msg+'\nLast good check: '+(lastOk?lastOk.toLocaleTimeString():'never'));
  }
  function failed(why){
    fails++;
    if(fails>=3)stop('3 failed checks in a row ('+why+').');
  }
  function ping(){
    fetch(location.pathname,{credentials:'include',cache:'no-store'}).then(function(r){
      if(!window._gemBeLiveTimer)return;
      if(!r.ok){failed('server error '+r.status);return;}
      if(new URL(r.url).pathname!==location.pathname){stop('GeM redirected to another page. Check that you are still logged in.');return;}
      document.body.dispatchEvent(new KeyboardEvent('keypress',{key:'Shift',bubbles:true}));
      fails=0;lastOk=new Date();
    }).catch(function(){if(window._gemBeLiveTimer)failed('network error or login redirect');});
  }
  function start(){
    fails=0;lastOk=null;
    window._gemBeLiveTimer=setInterval(ping,MINUTES*60000);
    show();
    ping();
  }
  btn.addEventListener('click',function(){if(window._gemBeLiveTimer)stop();else start();});
  document.body.appendChild(btn);
  show();
})();
