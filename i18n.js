(() => {
  'use strict';
  const dictionary = new Map([...Object.entries(window.TRIP_EN_UI || {}),...Object.entries(window.TRIP_EN_TEXT || {})]);
  let language='zh';
  try { language=localStorage.getItem('hawaii-language')==='en'?'en':'zh'; } catch {}
  const originals=new WeakMap(), attributes=new WeakMap();
  function text(value,forceEnglish=false) {
    const raw=String(value ?? '');
    if(language!=='en'&&!forceEnglish)return raw;
    if(dictionary.has(raw))return dictionary.get(raw);
    const trimmed=raw.trim();
    if(dictionary.has(trimmed))return raw.replace(trimmed,dictionary.get(trimmed));
    return raw
      .replace(/(\d+) 站 · (\d+) 站已有预订/g,'$1 stops · $2 with reservations')
      .replace(/(\d+) 个地点/g,'$1 places')
      .replace(/场次与接送 · (\d+) 项/g,'Times & transfers · $1')
      .replace(/(\d+) 项/g,'$1 items')
      .replace(/(\d+) 晚/g,'$1 nights')
      .replace(/← (\d+\/\d+) · 前一天/g,'← $1 · Previous day')
      .replace(/后一天 · (\d+\/\d+) →/g,'Next day · $1 →')
      .replace(/(\d+\/\d+) 入住/g,'$1 check-in')
      .replace(/(\d+\/\d+) 退房/g,'$1 check-out')
      .replace(/入住 (\d+:\d+) 后/g,'Check-in after $1')
      .replace(/退房 (\d+:\d+) 前/g,'Check-out by $1')
      .replace(/今日退房：/g,'Checking out today: ')
      .replace(/房型：/g,'Room: ')
      .replace(/致电酒店 /g,'Call hotel ')
      .replace(/(\d+\/\d+) 行程安排/g,'$1 itinerary')
      .replace(/从12月23日开始/g,'from Dec 23')
      .replace(/从12月28日开始/g,'from Dec 28')
      .replace(/从12月30日开始/g,'from Dec 30');
  }
  function translate(root=document.body) {
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:node=>node.parentElement?.closest('script,style,noscript,[data-no-translate]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    while(walker.nextNode()) {
      const node=walker.currentNode;if(!originals.has(node))originals.set(node,node.nodeValue);
      const value=text(originals.get(node));if(node.nodeValue!==value)node.nodeValue=value;
    }
    root.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(el=>{
      let saved=attributes.get(el);if(!saved){saved={};attributes.set(el,saved);}
      ['aria-label','placeholder','title','alt'].forEach(key=>{if(!el.hasAttribute(key))return;if(!(key in saved))saved[key]=el.getAttribute(key);const value=text(saved[key]);if(el.getAttribute(key)!==value)el.setAttribute(key,value);});
    });
    document.documentElement.lang=language==='en'?'en':'zh-CN';
    document.body.dataset.language=language;
    document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
  }
  function setLanguage(next) {
    if(!['zh','en'].includes(next)||next===language)return;
    language=next;try{localStorage.setItem('hawaii-language',next);}catch{}
    document.dispatchEvent(new CustomEvent('trip-language-change'));
    translate();
  }
  window.TRIP_I18N={text,english:value=>text(value,true),translate,setLanguage,get language(){return language;}};
  translate();
  let queued=false;
  new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;translate();});}).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('click',event=>{const button=event.target.closest('[data-language]');if(button)setLanguage(button.dataset.language);});
})();
