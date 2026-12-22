(() => {
  'use strict';
  const trip = window.TRIP;
  const locale = window.TRIP_I18N;
  const T = value => locale.text(value);
  const main = document.querySelector('#content');
  const dayNav = document.querySelector('#day-nav');
  const sheet = document.querySelector('#detail-sheet');
  const icons = {
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    calendar:'<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M8 3v4m8-4v4M4 11h16m-11 4h1m4 0h1m-6 3h1"/>',
    pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    folder:'<path d="M3 8V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Z"/><path d="M8 12h8m-8 4h5"/>',
    arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    car:'<path d="m5 8 2-5h10l2 5M3 9h18v9H3zM5 18v3m14-3v3M6 13h2m8 0h2"/>',
    bed:'<path d="M3 21V7m18 14v-9H3m3 0V7h5v5m0-5h7a3 3 0 0 1 3 3v2M3 18h18"/>',
    food:'<path d="M5 3v7m3-7v7M3 3v7a3 3 0 0 0 6 0V3M6 13v8M17 3c-3 4-3 8 0 9h3V3m0 9v9"/>',
    plane:'<path d="m3 10 7 2 5-8c1-2 4-2 3 1l-3 8 6 4-1 2-7-2-3 4-2-1 1-5-7-3Z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1m-1 6h1m-1 6h1"/>',
    mountain:'<path d="m2 20 8-15 5 9 3-5 5 11H2ZM7 11l3 2 3-2"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
  };
  const icon = (name,cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sun}</svg>`;
  const escape = value => T(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const short = date => `${Number(date.slice(5,7))}/${Number(date.slice(8,10))}`;
  const week = date => new Intl.DateTimeFormat(locale.language==='en'?'en-US':'zh-CN',{weekday:'short',timeZone:'Pacific/Honolulu'}).format(new Date(`${date}T12:00:00-10:00`));
  const dayIndex = date => trip.days.findIndex(day=>day.date===date);
  const mapURL = query => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  const external = (url,label,cls='text-link') => `<a class="${cls}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only">（新窗口）</span></a>`;
  const mapLink = (query,label='打开地点地图',cls='button primary') => external(mapURL(query),`${icon('pin')}${escape(label)}`,cls);
  const badge = (text,confirmed=false) => `<span class="badge${confirmed?' confirmed':''}">${escape(text)}</span>`;
  let lastDay = trip.days[0];
  let currentView = 'overview';
  let activeStop = null;
  let sheetOrigin = null;
  let mapFilter = 'all';
  let mapQuery = '';
  const eventIcons = {'交通':'car','住宿':'bed','餐饮':'food','徒步':'mountain','自然':'mountain','散步':'sun','购物':'folder','文化':'sun','体验':'sun','休息':'sun'};
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));

  function hotelInfo(h,checkoutOnly=false) {
    if(!h.checkin&&!h.checkout&&!h.room&&!h.address&&!h.phone&&!h.official)return '';
    const times=h.checkin&&h.checkout?`<p class="hotel-times">${checkoutOnly?'':`<span>入住 ${escape(h.checkin)} 后</span>`}<span>退房 ${escape(h.checkout)} 前</span></p>`:'';
    return `<div class="hotel-info">${times}${h.room?`<p class="hotel-room">房型：${escape(h.room)}</p>`:''}${h.address?`<p class="hotel-address">${escape(h.address)}</p>`:''}${h.phone?`<a class="text-link" href="tel:${escape(h.phone.replace(/[^+0-9]/g,''))}">致电酒店 ${escape(h.phone)}</a>`:''}${h.official?external(h.official,'酒店官网'):''}</div>`;
  }
  function hotelCard(h,checkout=false) {
    return `<article class="stay-card"><div class="card-kicker">${icon('bed')} ${checkout?'今日退房':'今晚住这里'} ${badge(h.confirmed?'已预订':h.query?'暂定':'待选择',h.confirmed)}</div><h3>${escape(h.name)}</h3><p>${escape(h.area)} · ${short(h.in)}–${short(h.out)} · ${h.nights} 晚</p>${hotelInfo(h)}<p class="muted">${escape(h.note)}</p>${h.query?mapLink(h.query,'酒店地图','text-link'):''}</article>`;
  }
  const eventConfirmed = e => Boolean(e.confirmed || (e.flight!==undefined?trip.flights[e.flight]?.confirmed:e.hotel?trip.hotels.find(h=>h.id===e.hotel)?.confirmed:false));
  const platformText = text => {
    const match = String(text || '').match(/(?:预订(?:／电子票)?平台|订位入口)[：:]\s*([^；。]+)/);
    return match ? match[1].replace(/（.*$/, '').trim() : '';
  };
  const platformNote = e => (e.notes || []).find(n => /预订.*平台|订位入口/.test(n)) || '';
  const ticketLinks = e => (e.links || []).filter(l => /电子票|票券|凭证/.test(l.label) && !/说明|规则|帮助|官网/.test(l.label));
  function stopStatus(e) {
    if (eventConfirmed(e)) return {label:'已预订', tone:'booked'};
    const copy = [e.title,e.time,e.text,...(e.notes || [])].join(' ');
    const uncertainHours = /营业待确认|节日营业待确认|元旦专项营业待确认|营业尚未确认|是否营业|节日营业待复核|营业仍要复核|节日营业待核实/.test(copy);
    if (uncertainHours) return {label:e.optional?'可选 · 营业待核实':'营业待核实', tone:'check'};
    if (e.optional) return {label:'可选', tone:'optional'};
    if (e.type === '餐饮' && /现场排位|现场候位|walk-in|walk in|不接受预约|不接受预订|不接受订位/i.test(copy)) return {label:'现场候位', tone:'walkin'};
    if (/待订|待预约/.test(e.title)) return {label:'待订位', tone:'check'};
    return {label:'计划', tone:'plan'};
  }
  const statusTag = e => { const s=stopStatus(e); return `<span class="status-tag ${s.tone}">${s.tone==='booked'?icon('check'):''}${escape(s.label)}</span>`; };
  const shortTitle = e => T(e.title).split(' · ')[0];
  function importantStops(day) {
    const focus = {
      '2026-12-23': [/飞往檀香山/, /银座梅林/, /Halepuna 入住/],
      '2026-12-24': [/Ross 店旁集合/, /Aliʻi Lūʻau 晚餐/, /HĀ:/],
      '2026-12-25': [/Pink Sails/, /Ocean View 蓝线/, /Hau Tree/],
      '2026-12-26': [/钻石山/, /Han no/, /ROKC/],
      '2026-12-27': [/Enterprise.*取车/, /Ticket Office 签到/, /Enterprise 夜间还车/],
      '2026-12-28': [/AS1032/, /Hertz ITO 取车/, /自驾到 Maunakea VIS/],
      '2026-12-29': [/Nāhuku＋Iki/, /The Rim/, /Punaluʻu 黑沙滩/],
      '2026-12-30': [/热带植物园/, /Naʻalapa Stables/, /抵达 Kona Coast Resort/],
      '2026-12-31': [/Greenwell Farms ·/, /Teshima’s/, /Huggo’s ·/],
      '2027-01-01': [/Kona Coast Resort 退房/, /^Hertz KOA 还车/, /^Kona →/]
    };
    const selected=(focus[day.date] || []).map(pattern=>day.events.findIndex(e=>pattern.test(e.title))).filter(index=>index>=0);
    return selected.map(index=>({e:day.events[index],index}));
  }
  function essentialCard(e,index) {
    const parts=T(e.time).split(' · '),s=stopStatus(e);
    const label=e.hotel && /退房/.test(e.title)?'计划提前退房':s.label==='计划'?'计划时间':s.label;
    return `<button data-stop="${index}" class="essential-card" aria-haspopup="dialog"><span>${icon(e.flight!==undefined?'plane':eventIcons[e.type])}${escape(shortTitle(e))}</span><strong>${escape(parts[0])}</strong>${parts.length>1?`<em>${escape(parts.slice(1).join(' · '))}</em>`:''}<small>${escape(label)}${icon('arrow')}</small></button>`;
  }
  function stopActions(e,cls='stop-actions') {
    const tickets=ticketLinks(e);
    return `<div class="${cls}">${e.place?mapLink(e.place,'导航到这里','action-link'):''}${tickets.map(l=>external(l.url,`${icon('folder')}打开电子票`,'action-link ticket-action')).join('')}</div>`;
  }
  function dailyAside(day) {
    const hotel=trip.hotels.find(h=>h.id===day.hotel);
    return `<aside class="day-aside" aria-label="当天吃住与提醒"><section class="aside-card"><p class="aside-kicker">${icon('food')}今天吃什么</p><div class="aside-meals">${Object.entries(day.meals).map(([key,value])=>`<div><span>${{breakfast:'早',lunch:'午',dinner:'晚'}[key]}</span><p>${escape(value)}</p></div>`).join('')}</div></section>
      <section class="aside-card stay-compact"><p class="aside-kicker">${icon(hotel?'bed':'plane')}${hotel?'今晚住这里':'今天回家'}</p><h3>${escape(hotel?.name || 'Kona → 旧金山')}</h3><p>${hotel?escape(platformText(hotel.note))+' · '+short(hotel.in)+'–'+short(hotel.out):'16:53 从 KOA 起飞 · HST'}</p>${hotel?.query?mapLink(hotel.query,'酒店导航','text-link'):''}<button class="text-button" data-pocket>${icon('folder')}吃住交通详情${icon('chevron')}</button></section>
      <section class="aside-card"><details class="day-checks"><summary>出发前检查<span>${day.todo.length} 项${icon('chevron')}</span></summary><ul>${day.todo.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></details></section></aside>`;
  }
  function activityGroups() {
    const groups=[];
    trip.days.forEach(day=>day.events.forEach((e,index)=>{
      if(!e.confirmed || e.hotel || e.flight!==undefined || /Enterprise|Hertz/.test(e.title)) return;
      const kind=/PCC|Aliʻi Lūʻau|HĀ:|已订大巴/.test(e.title)?'PCC · Aliʻi Lūʻau 与往返接送':/古兰尼/.test(e.title)?'古兰尼 · UTV Ride-Along':/Naʻalapa|Kahua Ranch/.test(e.title)?'Naʻalapa Stables · Kahua Ranch 骑马':e.title;
      let group=groups.find(g=>g.day===day && g.title===kind);
      if(!group) {group={day,title:kind,stops:[]};groups.push(group);}
      group.stops.push({e,index});
    }));
    return groups;
  }

  function departureTable(rows) {
    if(!rows)return '';
    return `<section class="departure-options"><h3>午间前后班次</h3><p>同从 Shopping Plaza 出发并返回；不自行下车游玩的整圈时间。</p><table><caption class="sr-only">Blue Line 购票候车建议、出发与预计返回时间，均为夏威夷时间</caption><thead><tr><th scope="col">建议购票候车</th><th scope="col">出发</th><th scope="col">预计返回</th></tr></thead><tbody>${rows.map(r=>`<tr${r.recommended?' class="recommended"':''}><td>${escape(r.buy)}</td><th scope="row">${escape(r.depart)}${r.recommended?'<small>首选</small>':''}</th><td>${escape(r.back)}</td></tr>`).join('')}</tbody></table><p>提前 20 分钟为我们的建议；购票不锁定班次或座位，实际以现场运行情况为准。</p></section>`;
  }
  function overview() {
    main.innerHTML = `<section class="hero"><div class="hero-copy"><p class="trip-dates">2026.12.23 — 2027.01.01</p><p class="aloha">Aloha,</p><h1>我们去夏威夷。</h1><p class="hero-intro">海风、火山，和慢一点的年末。</p><a class="button primary" href="#day-${lastDay.date}">查看每日行程</a></div><figure class="hero-art"><img src="assets/island-route.svg?v=20261119" alt="海岛路线示意图，欧胡飞往 Hilo，再到 Kona。非导航地图。" width="700" height="540"><a class="island-link island-oahu" href="#day-2026-12-23" aria-label="查看欧胡行程，从12月23日开始"><span class="island-pin"></span><span>欧胡</span></a><a class="island-link island-hilo" href="#day-2026-12-28" aria-label="查看大岛东岸 Hilo 行程，从12月28日开始"><span class="island-pin"></span><span>Hilo</span></a><a class="island-link island-kona" href="#day-2026-12-30" aria-label="查看大岛西岸 Kona 行程，从12月30日开始"><span class="island-pin"></span><span>Kona</span></a></figure></section>
      <section class="journey-section"><div class="section-heading"><h2>这一路，慢慢走</h2><a class="text-link" href="#day-${lastDay.date}">打开行程</a></div><div class="chapters">${[
        {name:'欧胡',en:'Oʻahu',region:'oahu',days:trip.days.slice(0,5)},
        {name:'大岛东岸',en:'Hilo',region:'hilo',days:trip.days.slice(5,7)},
        {name:'大岛西岸',en:'Kona',region:'kona',days:trip.days.slice(7)}
      ].map(c=>`<section class="chapter ${c.region}"><h3>${c.en}<span>${c.name}</span></h3><div class="chapter-days">${c.days.map(day=>`<a class="journey-day" href="#day-${day.date}"><time>${short(day.date)}<small>${week(day.date)}</small></time><strong>${escape(day.title)}</strong></a>`).join('')}</div></section>`).join('')}</div></section>
      <section class="overview-note"><p>三段机票、九晚住宿、12/23 午餐、12/24 早餐与 PCC 往返行程、12/25 观鲸与 Hau Tree 晚餐、12/26 钻石山门票与 Han no Waikiki 午餐、 12/27 古兰尼 Ride-Along、欧胡 Enterprise 租车与大岛 Hertz 租车已订，接下来核对剩余行程细节。</p><a class="text-link" href="#bookings">查看出行资料</a></section>`;
  }
  function navigation(day) {
    dayNav.innerHTML = `<div class="date-rail">${trip.days.map(d=>`<a href="#day-${d.date}" ${d===day?'aria-current="date"':''} aria-label="${short(d.date)} ${week(d.date)}，${escape(d.area)}"><b>${short(d.date)}</b><span>${escape(d.area.includes('→')?'转场':d.area)} · ${week(d.date)}</span></a>`).join('')}</div>`;
    requestAnimationFrame(()=>{
      const rail=dayNav.querySelector('.date-rail'),active=rail?.querySelector('[aria-current]');
      if(active)rail.scrollLeft=Math.max(0,active.offsetLeft-rail.offsetLeft-(rail.clientWidth-active.offsetWidth)/2);
    });
  }
  function dayView(day) {
    const i=dayIndex(day.date),highlights=importantStops(day);
    const booked=day.events.filter(eventConfirmed).length;
    main.innerHTML = `<header class="day-heading"><figure class="day-art" aria-hidden="true"><img src="assets/${day.region}-landscape.svg" alt="" width="640" height="440"><figcaption>${{oahu:'OʻAHU · COAST & VALLEY',hilo:'HILO · RAINFOREST & STARS',kona:'KONA · COFFEE & SUNSETS'}[day.region]}</figcaption></figure><div class="day-heading-top"><p><span class="region-marker ${escape(day.region)}"></span>${escape(day.area)}<span class="day-count">DAY ${String(i+1).padStart(2,'0')} / ${trip.days.length}</span></p><button class="pocket-trigger" data-pocket aria-haspopup="dialog">${icon('folder')}吃住交通</button></div><div class="day-title-row"><div><p class="day-english">${escape(day.english)}</p><h1>${escape(day.title)}</h1></div><span class="day-date-stamp">${short(day.date)}<small>${week(day.date)}</small></span></div><div class="route-ribbon" aria-label="当天路线">${day.route.map((r,n)=>`${n?icon('chevron'):''}<span>${escape(r)}</span>`).join('')}</div></header>
      <section class="day-essentials" aria-label="当天重点时间">${highlights.map(({e,index})=>essentialCard(e,index)).join('')}</section>
      <div class="day-columns"><section class="timeline-section"><div class="timeline-heading"><h2>这一天，慢慢走</h2><span>${day.events.length} 站 · ${booked} 站已有预订</span></div><ol class="stop-list" aria-label="${short(day.date)} 行程安排">${day.events.map((e,index)=>`<li class="stop-item${e.optional?' optional':''}${e.type==='交通'?' travel-stop':''}"><div class="timeline-mark">${icon(e.flight!==undefined?'plane':eventIcons[e.type])}</div><button class="stop-button" data-stop="${index}" aria-haspopup="dialog"><time>${escape(T(e.time).replace(' → ','–').split(' · ')[0])}</time><span class="stop-content"><span class="stop-title">${escape(e.title)}</span><span class="stop-preview">${escape(locale.language==='en'?T(e.text).split(/(?<=\.) /)[0]:e.text.split('。')[0]+'。')}</span><span class="stop-meta">${statusTag(e)}<span>${escape(e.type)}</span></span></span>${icon('chevron','stop-chevron')}</button>${e.place || ticketLinks(e).length?stopActions(e):''}</li>`).join('')}</ol><nav class="day-pagination" aria-label="前后日期">${i>0?`<a href="#day-${trip.days[i-1].date}">← ${short(trip.days[i-1].date)} · 前一天</a>`:'<a href="#overview">← 旅程总览</a>'}${i<trip.days.length-1?`<a href="#day-${trip.days[i+1].date}">后一天 · ${short(trip.days[i+1].date)} →</a>`:'<a href="#overview">旅程总览 →</a>'}</nav><details class="day-full-summary"><summary>当天路线与完整说明${icon('chevron')}</summary><p>${escape(day.intro)}</p><p>${escape(day.transport)}</p></details></section>${dailyAside(day)}</div>`;
  }
  function flightCard(f) {
    return `<article class="flight-card"><div class="card-kicker">${icon('plane')} ${short(f.date)} · ${escape(f.name)} ${badge(f.confirmed?'已预订':'候选',f.confirmed)}</div><p class="flight-airline">${escape(f.airline)}${f.cabin?' · '+escape(f.cabin):''}</p><div class="flight-route"><div><strong>${f.depart}</strong><b>${f.from}</b><small>${escape(f.depZone)}</small></div><span class="flight-path">${icon('plane')}</span><div><strong${f.arrive?'':' class="pending-time"'}>${escape(f.arrive || '待补充')}</strong><b>${f.to}</b><small>${escape(f.arrZone)}</small></div></div><p class="platform-label">${icon('folder')}${escape(platformText(f.note))}</p><details class="booking-notes"><summary>订单查找与航班说明${icon('chevron')}</summary><p>${escape(f.note)}</p></details>${f.scheduleSource?external(f.scheduleSource,'查看 Alaska 官方时刻表'):''}</article>`;
  }
  function bookingsView() {
    const groups=activityGroups();
    main.innerHTML=`<header class="page-heading bookings-heading"><p class="eyebrow">THE TRAVEL FOLDER</p><h1>出行资料，随手就能找到。</h1><p>机票、酒店、活动与租车，按预订平台整理。</p></header><nav class="booking-shortcuts" aria-label="资料分类">${[['flights','plane','航班',trip.flights.length],['hotels','bed','酒店',trip.hotels.length],['activities','folder','活动与餐厅',groups.length],['rentals','car','租车',trip.rentals.length]].map(([id,symbol,label,count])=>`<button data-jump="booked-${id}">${icon(symbol)}<span>${label}</span><b>${count}</b></button>`).join('')}</nav>
      <section id="booked-activities" class="booking-section"><div class="section-heading"><div><p class="eyebrow">EXPERIENCES & TABLES</p><h2>已订活动与餐厅</h2></div><span class="section-note">时间均为 HST</span></div><div class="activity-grid">${groups.map(g=>{const first=g.stops[0],platform=platformText(platformNote(first.e));const tickets=g.stops.flatMap(({e})=>ticketLinks(e));return `<article class="activity-card"><div class="activity-top"><time>${short(g.day.date)}<small>${week(g.day.date)}</small></time>${statusTag(first.e)}</div><h3>${escape(g.title)}</h3><p class="platform-label">${icon('folder')}${escape(platform==='待确认'||!platform?'预订平台待补充':platform)}</p><p class="booking-find">${escape(platformNote(first.e) || '凭证保存在预订确认邮件中，平台信息待补充。')}</p>${g.stops.length>1?`<details class="activity-stops"><summary>场次与接送 · ${g.stops.length} 项${icon('chevron')}</summary>${g.stops.map(({e,index})=>`<button data-stop="${index}" data-day="${g.day.date}"><span>${escape(e.time)}</span>${escape(e.title)}${icon('chevron')}</button>`).join('')}</details>`:`<p class="activity-time">${icon('clock')}${escape(first.e.time)}</p>`}<div class="activity-actions">${tickets.map(l=>external(l.url,`${icon('folder')}打开电子票`,'button primary')).join('')}<button class="text-button" data-stop="${first.index}" data-day="${g.day.date}">查看安排与提醒${icon('arrow')}</button></div></article>`;}).join('')}</div></section>
      <section id="booked-flights" class="booking-section"><div class="section-heading"><div><p class="eyebrow">FLIGHTS</p><h2>三段航班</h2></div><span class="section-note">两端各用当地时间</span></div><div class="flights-grid">${trip.flights.map(flightCard).join('')}</div></section>
      <section id="booked-hotels" class="booking-section"><div class="section-heading"><div><p class="eyebrow">STAYS</p><h2>这一路，住这里</h2></div><span class="section-note">九晚住宿已订</span></div><div class="hotels-grid">${trip.hotels.map(h=>`<article class="booking-hotel"><div class="card-kicker">${escape(h.area)} ${badge(h.confirmed?'已预订':'待选择',h.confirmed)}</div><h3>${escape(h.name)}</h3><p class="platform-label">${icon('folder')}${escape(platformText(h.note))}</p><p class="stay-dates">${short(h.in)} 入住 <span>—</span> ${short(h.out)} 退房 <b>${h.nights} 晚</b></p>${hotelInfo(h)}<details class="booking-notes"><summary>凭证查找与入住提醒${icon('chevron')}</summary><p>${escape(h.note)}</p></details>${h.query?mapLink(h.query,'酒店导航','text-link'):''}</article>`).join('')}</div></section>
      <section id="booked-rentals" class="booking-section"><div class="section-heading"><div><p class="eyebrow">ON THE ROAD</p><h2>取车与还车</h2></div></div><div class="rentals-grid">${trip.rentals.map(r=>`<article class="rental-card"><div class="card-kicker">${icon('car')}${badge(r.confirmed?'已预订':'待订',r.confirmed)}</div><h3>${escape(T(r.title).replace('（已预订）','').replace(' (confirmed)',''))}</h3><p class="platform-label">${icon('folder')}${escape(platformText(r.note))}</p><p><b>取</b>${escape(r.start)}</p><p><b>还</b>${escape(r.end)}</p><details class="booking-notes"><summary>凭证、车型与还车说明${icon('chevron')}</summary><p>${escape(r.note)}</p></details></article>`).join('')}</div></section>
      <section class="confirmation-section"><div class="section-heading"><div><p class="eyebrow">BEFORE YOU GO</p><h2>还有这些要核对</h2></div><button class="text-button" id="expand-pending">展开全部</button></div><p class="section-description">已订项目与未确定的餐厅、营业时间分别记录；实际凭证未提供时，前往自己的确认邮件查找。</p>${trip.days.map(d=>`<details class="confirmation-day"><summary><span><b>${short(d.date)}</b>${escape(d.title)}</span><small>${d.todo.length} 项</small></summary><ul>${d.todo.map(t=>`<li>${escape(t)}</li>`).join('')}</ul><a class="text-link" href="#day-${d.date}">回到这天行程 ${icon('arrow')}</a></details>`).join('')}</section>`;
  }
  function placesView() {
    main.innerHTML=`<header class="page-heading"><h1>行程地图</h1><p>找一个地点，或按地区浏览。</p></header><div class="place-tools"><label class="search-label">${icon('pin')}<input type="search" id="place-search" placeholder="搜餐厅、酒店、景点…" aria-label="搜索行程地点" value="${escape(mapQuery)}"></label><div class="filter-group" aria-label="筛选地区">${[['all','全部'],['oahu','欧胡'],['hilo','Hilo'],['kona','Kona']].map(([v,n])=>`<button data-region="${v}" aria-pressed="${mapFilter===v}">${n}</button>`).join('')}</div></div><div id="place-results" aria-live="polite"></div><p class="map-disclaimer">地图入口使用地点名称搜索；实际集合位置、停车入口以当天详情及预订凭证为准。路线示意图不用于导航。</p>`;
    placeResults();
  }
  function placeResults() {
    const places=[];
    for(const d of trip.days) for(const e of d.events) if(e.place) {
      const found=places.find(p=>p.query===e.place);
      if(found) {if(!found.dates.includes(d.date))found.dates.push(d.date);}
      else places.push({query:e.place,title:e.title,region:d.region,type:e.type,dates:[d.date]});
    }
    const filtered=places.filter(p=>(mapFilter==='all'||p.region===mapFilter)&&`${p.title} ${locale.english(p.title)} ${p.query} ${p.type} ${locale.english(p.type)}`.toLowerCase().includes(mapQuery.toLowerCase().trim()));
    document.querySelector('#place-results').innerHTML=`<div class="results-count">${filtered.length} 个地点 <button class="text-button" id="download-places">下载地图清单 </button></div>${filtered.length?`<div class="place-grid">${filtered.map(p=>`<article class="place-card"><div class="card-kicker"><span class="region-dot ${p.region}"></span>${escape({oahu:'欧胡',hilo:'Hilo',kona:'Kona'}[p.region])} · ${escape(p.type)}</div><h2>${escape(p.title)}</h2><p class="place-query">${escape(p.query)}</p><div class="place-bottom"><span>${p.dates.map(d=>`<a href="#day-${d}">${short(d)}</a>`).join(' · ')}</span>${mapLink(p.query,'地图','text-link')}</div></article>`).join('')}</div>`:`<div class="empty-state">${icon('pin')}<h2>还没找到这个地点</h2><p>试试英文名称，或换一个地区。</p><button class="button secondary" id="reset-search">清除筛选</button></div>`}`;
  }
  function showStop(index,opening=false) {
    const e=lastDay.events[index];
    if(!e)return;
    activeStop=index;
    if(opening)sheetOrigin=document.activeElement;
    document.querySelector('.sheet-content').innerHTML=`<div class="sheet-handle" aria-hidden="true"></div><div class="dialog-top"><p class="eyebrow">${short(lastDay.date)} ${week(lastDay.date)}</p><button class="icon-button" data-close="sheet" aria-label="关闭地点详情">${icon('close')}</button></div><div class="sheet-body"><div class="sheet-meta">${icon(e.flight!==undefined?'plane':eventIcons[e.type])}<span>${escape(e.type)}</span>${statusTag(e)}</div><h2 id="sheet-title">${escape(e.title)}</h2><p class="sheet-time">${icon('clock')}${escape(e.time)}</p>${e.place || ticketLinks(e).length?stopActions(e,'detail-quick-actions'):''}${e.place?`<button class="copy-address" data-copy-address>${icon('folder')}复制地点／地址</button>`:''}<p class="sheet-description">${escape(e.text)}</p>${platformNote(e)?`<p class="detail-platform">${icon('folder')}${escape(platformNote(e))}</p>`:''}${departureTable(e.departures)}${e.links?`<div class="event-links">${e.links.filter(l=>!ticketLinks(e).includes(l)).map(l=>external(l.url,escape(l.label),"button secondary")).join("")}</div>`:""}${e.flight!==undefined?flightCard(trip.flights[e.flight]):''}${e.hotel?hotelInfo(trip.hotels.find(h=>h.id===e.hotel),lastDay.checkout===e.hotel&&lastDay.hotel!==e.hotel):''}<section class="sheet-notes"><h3>安排细节</h3><ul>${e.notes.filter(n=>n!==platformNote(e)).map(n=>`<li>${escape(n)}</li>`).join('')}</ul></section>${e.place?`<div class="sheet-map"><p>${escape(e.place)}</p></div>`:e.flight!==undefined?'':'<p class="unmapped-note">'+(e.type==='交通'||e.type==='体验'?'这站未单独设置地图入口，请查看当天前后站点的集合或抵达说明。':'这站暂不需要固定地图入口。')+'</p>'}</div><nav class="sheet-pagination" aria-label="前后站点"><button data-step="-1" ${index===0?'disabled':''}>上一站</button><span>${index+1} / ${lastDay.events.length}</span><button data-step="1" ${index===lastDay.events.length-1?'disabled':''}>下一站</button></nav>`;
    if(opening)sheet.showModal();
    else sheet.querySelector('[data-close="sheet"]').focus({preventScroll:true});
    sheet.scrollTop=0;
  }
  function showPocket() {
    sheetOrigin=document.activeElement;
    activeStop=null;
    const d=lastDay,h=trip.hotels.find(h=>h.id===d.hotel),out=trip.hotels.find(h=>h.id===d.checkout);
    const flight=trip.flights.find(f=>f.date===d.date&&f.to==='SFO');
    const homeCard=flight?`<div class="stay-card"><h3>今晚回家</h3><p>${escape(flight.airline)} · ${escape(flight.depart)} 从 KOA 起飞（HST）。到达时间待补充。</p></div>`:'';
    document.querySelector('.sheet-content').innerHTML=`<div class="sheet-handle" aria-hidden="true"></div><div class="dialog-top"><p class="eyebrow">${short(d.date)} ${week(d.date)}</p><button class="icon-button" data-close="sheet" aria-label="关闭今日随手查">${icon('close')}</button></div><div class="sheet-body pocket-body"><h2 id="sheet-title">今天的吃、住、行</h2><div class="transport-line">${icon('car')}<p>${escape(d.transport)}</p></div><div class="meal-list">${Object.entries(d.meals).map(([k,v])=>`<div><span>${{breakfast:'早',lunch:'午',dinner:'晚'}[k]}</span><p>${escape(v)}</p></div>`).join('')}</div>${h?hotelCard(h):homeCard}${out?`<p class="checkout-note">${icon('bed')} 今日退房：${escape(out.name)}${out.checkout?' · '+escape(out.checkout)+' 前':''}</p>`:''}<section class="sheet-notes"><h3>这一天，待确认</h3><ul>${d.todo.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></section><p class="unmapped-note">预订状态以各项标记为准，其余安排待确认。</p></div>`;
    sheet.showModal();sheet.scrollTop=0;
  }
  async function copyAddress(button) {
    const address=lastDay.events[activeStop]?.place;
    if(!address)return;
    try {
      await navigator.clipboard.writeText(address);
      button.innerHTML=icon('check')+'地址已复制';
      document.querySelector('#announcement').textContent='地点与地址已复制';
    } catch {
      button.textContent='请长按下方地址复制';
      sheet.querySelector('.sheet-map')?.scrollIntoView({block:'nearest'});
    }
  }
  function downloadPlaces() {
    const rows=[['名称','地点搜索','日期','地区','状态']];
    trip.days.forEach(d=>d.events.filter(e=>e.place).forEach(e=>rows.push([e.title,e.place,d.date,d.area,stopStatus(e).label])));
    const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+T(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='hawaii-2026-places.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    document.querySelector('#announcement').textContent='地图清单已生成，包含地点、日期与候选状态。';
  }
  function render(fromNavigation=false) {
    const hash=location.hash.slice(1);
    const day=trip.days.find(d=>hash===`day-${d.date}`);
    currentView=day?'days':['places','bookings'].includes(hash)?hash:'overview';
    if(day)lastDay=day;
    if(sheet.open)sheet.close();
    document.body.dataset.view=currentView;
    dayNav.hidden=currentView!=='days';
    document.querySelectorAll('.view-nav [data-view]').forEach(a=>{
      const journey=currentView==='overview'||currentView==='days';
      if(a.dataset.view==='journey')a.href=journey?'#overview':`#day-${lastDay.date}`;
      if(a.dataset.view===(journey?'journey':currentView))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    if(currentView==='days'){navigation(lastDay);dayView(lastDay);}else if(currentView==='places')placesView();else if(currentView==='bookings')bookingsView();else overview();
    document.title=`${currentView==='days'?short(lastDay.date)+' '+T(lastDay.title):T({overview:'一起去看海',places:'地点地图',bookings:'出行资料'}[currentView])} · ${T('夏威夷 2026')}`;
    locale.translate();
    if(fromNavigation){window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true});}
  }
  document.addEventListener('click',event=>{
    const t=event.target;
    if(t.closest('.skip-link')){event.preventDefault();main.focus();main.scrollIntoView({block:'start'});return;}
    if(t.closest('[data-pocket]'))showPocket();
    const stop=t.closest('[data-stop]');if(stop){if(stop.dataset.day)lastDay=trip.days.find(d=>d.date===stop.dataset.day)||lastDay;showStop(Number(stop.dataset.stop),true);}
    const jump=t.closest('[data-jump]');if(jump)document.getElementById(jump.dataset.jump)?.scrollIntoView({behavior:'smooth',block:'start'});
    const copy=t.closest('[data-copy-address]');if(copy)copyAddress(copy);
    const close=t.closest('[data-close]');if(close)sheet.close();
    const step=t.closest('[data-step]');if(step)showStop(activeStop+Number(step.dataset.step));
    const region=t.closest('[data-region]');if(region){mapFilter=region.dataset.region;document.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-pressed',String(b===region)));placeResults();}
    if(t.closest('#reset-search')){mapFilter='all';mapQuery='';placesView();document.querySelector('#place-search').focus();}
    if(t.closest('#download-places'))downloadPlaces();
    if(t.closest('#expand-pending')){const days=[...document.querySelectorAll('.confirmation-day')];const expand=days.some(d=>!d.open);days.forEach(d=>d.open=expand);t.closest('button').textContent=expand?'收起全部':'展开全部';}
  });
  document.addEventListener('input',event=>{if(event.target.id==='place-search'){mapQuery=event.target.value;placeResults();}});
  sheet.addEventListener('close',()=>{if(sheet.open)return;if(sheetOrigin?.isConnected)sheetOrigin.focus({preventScroll:true});activeStop=null;});
  for(const dialog of [sheet])dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  document.addEventListener('trip-language-change',()=>{
    const scrollY=window.scrollY,opened=sheet.open,index=activeStop,day=lastDay;
    render();
    if(opened){lastDay=day;if(index!==null)showStop(index,true);else showPocket();}
    window.scrollTo({top:scrollY,behavior:'instant'});locale.translate();
  });
  window.addEventListener('hashchange',()=>render(true));
  render();
})();
