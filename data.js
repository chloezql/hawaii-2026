/* 行程来源：2026/11/16 完整排班表；航班、酒店和 PCC 依据预订截图更新，12/23 午餐、12/25 观鲸与 Hau Tree、12/26 Han no 午餐依据用户订位确认、12/26 钻石山依据购物车明细及付款收据、12/27 古兰尼依据正式票券、欧胡租车依据 Enterprise 预订确认页更新。
   仅 confirmed 标记的项目已预订。补充的公开航班时刻注明来源，与订单确认信息区分。
   公开数据不展示姓名、订单号或原始截图；观鲸电子票链接按用户明确要求提供。 */
window.TRIP = {
  updated: '2026-12-07',
  flights: [
    {date:'2026-12-23',name:'飞往欧胡',airline:'Alaska Airlines',confirmed:true,cabin:'经济舱',from:'SFO',to:'HNL',depart:'07:20',arrive:'11:10',depZone:'旧金山 PST',arrZone:'檀香山 HST',scheduleSource:'https://public.alaskacargo.com/getmedia/e35baf10-59a4-4cd6-90a0-eda1ce157f62/cargoschedule-202612-all#page=10',note:'按 12/23 航线与 07:20 起飞时间匹配 AS811；11:10 计划抵达，飞行 5 小时 50 分。到达时刻来自 Alaska 官方 12 月时刻表（11/10 版本），以航司后续更新为准。航班号尚未与完整订单核对；行李额度按订单确认。'},
    {date:'2026-12-28',name:'欧胡 → 大岛',airline:'Alaska Airlines',confirmed:true,cabin:'经济舱',from:'HNL',to:'ITO',depart:'09:31',arrive:null,depZone:'檀香山 HST',arrZone:'Hilo HST',note:'已预订经济舱，09:31 从 HNL 起飞。航班号、到达时间、航站楼与行李额度待补充。欧胡租车计划于 12/27 晚归还，28 日从酒店打车去 HNL；到 ITO 后另取租车，并与观星团集合安排衔接。'},
    {date:'2027-01-01',name:'回到旧金山',airline:'Alaska Airlines',confirmed:true,cabin:'经济舱',from:'KOA',to:'SFO',depart:'16:53',arrive:null,depZone:'Kona HST',arrZone:'旧金山 PST',note:'已预订经济舱。航班号、到达时间、航站楼与行李额度待补充。暂按 14:00 左右还车，再接驳去航站楼。'}
  ],
  hotels: [
    {id:'halepuna',name:'Halepuna Waikiki by Halekulani',confirmed:true,area:'Waikiki · 欧胡',in:'2026-12-23',out:'2026-12-28',nights:5,checkin:'15:00',checkout:'12:00',address:'2233 Helumoa Road, Honolulu, HI 96815',phone:'+1 808-921-7272',query:'Halepuna Waikiki by Halekulani 2233 Helumoa Road Honolulu HI 96815',note:'本次预订注明无度假村费。若入住当天 21:00 后抵达，须直接联系酒店，以免预订被取消。欧胡租车计划于 27 日晚归还，不安排酒店过夜停车。'},
    {id:'hilo-hawaiian',name:'Hilo Hawaiian Hotel',confirmed:true,area:'Hilo · 大岛东岸',in:'2026-12-28',out:'2026-12-30',nights:2,checkin:'15:00',checkout:'12:00',query:'Hilo Hawaiian Hotel Trademark Collection by Wyndham Hilo Hawaii',note:'预订注明免费自行停车和免费 Wi-Fi。房型、取消条款和行李寄存安排待补充；观星团能否到这家酒店接送、具体集合地点与时间须向团方确认。'},
    {id:'kona',name:'Kona Coast Resort',confirmed:true,area:'Keauhou · 大岛西岸',in:'2026-12-30',out:'2027-01-01',nights:2,checkin:'16:00',checkout:'10:00',room:'One bedroom Villa Honu（一卧室别墅）',address:'78-6842 Alii Drive, Kailua-Kona, HI 96740',phone:'+1 808-324-1721',official:'https://www.shellvacationsclub.com/club/resorts/kona_coast/index.page',query:'Kona Coast Resort 78-6842 Alii Drive Kailua-Kona HI 96740',note:'预订注明免费自行停车和免费 Wi-Fi。1/1 须在 10:00 前退房；取消条款与具体入住手续待补充。酒店地址与电话已按官网核对。'}
  ],
  rentals: [
    {title:'欧胡 · Enterprise Hyatt Centric（已预订）',confirmed:true,start:'12/27 07:30 · Hyatt Centric，2255 Kuhio Ave',end:'12/27 22:00 · 同店夜间自助还车',note:'已按 Enterprise 确认页完成预订。Midsize SUV，Nissan Rogue 或同级，自动挡、无限里程；时间均为夏威夷当地时间。还车从 349 Seaside Ave 进入车库，取停车票放仪表台，停三楼 Enterprise 专用车位，钥匙投入车位旁的投递箱。完整步骤见 12/27 当晚还车详情。'},
    {title:'大岛 · 东进西出',start:'12/28 · ITO 机场取车',end:'1/1 约 14:00 · KOA 机场还车',note:'预订时选异地还车。30 日带行李从 Hilo 向西岸移动，骑马场的具体位置和行车时间待核对。'}
  ],
  days: [
    {
      date:'2026-12-23',area:'欧胡',region:'oahu',title:'落地，切换海岛时间',english:'Hello, island time.',intro:'11:10 计划抵达，13:00 银座梅林已订。入住后去 Ala Moana 逛街、补给，晚餐吃附近的 TOTOYA。',hotel:'halepuna',bookingLabel:'午餐',transport:'HNL → 酒店、Ala Moana 往返打车 · Waikiki 步行；落地后均为夏威夷时间',route:['SFO','HNL','Halepuna 寄存','银座梅林','Halepuna 入住','Ala Moana','TOTOYA','Foodland'],tags:['抵达日','购物补给'],
      meals:{breakfast:'出发前或机上安排',lunch:'已订 13:00 银座梅林 · 炸猪排午餐',dinner:'目标 17:30–18:30 TOTOYA Piikoi 店 · 现场排位'},todo:['将公开时刻表匹配的 AS811 与完整订单核对，确认行李额度','确认 Halepuna 提前寄存行李，补充房型与取消条款'],
      events:[
        {time:'07:20 PST',type:'交通',title:'飞往檀香山 · 11:10 HST 抵达',text:'07:20 旧金山时间出发，11:10 夏威夷时间计划抵达。飞行 5 小时 50 分，夏威夷比旧金山慢 2 小时。',flight:0,notes:['起飞时间来自订单；到达时间来自按日期、航线和起飞时间匹配的 AS811 官方时刻表。','下面按正常抵达安排，交通与等候时间是规划预留。若延误影响 13:00 午餐，及时联系餐厅调整预约，下午散步可以缩短。']},
        {time:'11:10–12:00',type:'交通',title:'下机、取行李，走到乘车点',text:'预留约 50 分钟办理抵达后的事项，目标 12 点左右出发去酒店。',place:'Daniel K Inouye International Airport Honolulu',notes:['这是下机、行李提取和找车的时间预算，实际按当天情况调整。','SFO → HNL 为美国国内航班；当天不取租车。']},
        {time:'12:00–12:45',type:'交通',title:'打车到 Halepuna，先寄存行李',text:'从 HNL 直接去 Halepuna Waikiki by Halekulani，预留约 45 分钟乘车及寄存。',place:'Halepuna Waikiki by Halekulani 2233 Helumoa Road Honolulu HI 96815',notes:['45 分钟是交通与办理寄存的合计预算，车程随路况变化。','提前向酒店确认行李寄存；不要把中午到店当成已获准提前入住。','目标 12:45 左右寄存完毕，再步行去餐厅；若预计赶不上 13:00，提前联系餐厅调整预约。']},
        {time:'13:00',type:'餐饮',title:'银座梅林 · Ginza Bairin 午餐',text:'12/23 13:00（夏威夷时间）猪排午餐座位已订。寄存行李后步行到 255 Beach Walk 用餐。',confirmed:true,place:'Ginza Bairin 255 Beach Walk Honolulu HI 96815',notes:['按目前已订的 13:00 安排，目标提前约 10 分钟到店；抵达时间为我们的预留。','若航班或取行李延误，预计无法准时到店时，使用自己的 Yelp 预约页面或联系餐厅修改、取消。','迟到保留时长与取消条款以预约说明为准，不能把午餐最后入座时间当成可迟到期限。']},
        {time:'约 14:00',type:'散步',title:'Waikiki 海边，轻松走一会儿',text:'午饭后在酒店附近和海边随意走走，15 点回酒店。',place:'Waikiki Beach Honolulu',notes:['这段作为可压缩的缓冲。午饭较晚或累了，就先回酒店休息。']},
        {time:'15:00 后',type:'住宿',title:'Halepuna 入住，洗澡休息',text:'12/23–12/28 五晚已预订。15:00 后办理入住，稍作休息再去 Ala Moana。',hotel:'halepuna',place:'Halepuna Waikiki by Halekulani 2233 Helumoa Road Honolulu HI 96815',notes:['入住时间为夏威夷当地时间，提前入住取决于酒店当天房态。','本次预订注明无度假村费；房型与取消条款待补充。','若行程变化至 21:00 后才抵达，须直接联系酒店。']},
        {time:'约 16:00',type:'购物',title:'Ala Moana，逛街和采购',text:'下午打车去 Ala Moana Center，按体力逛一会儿；晚饭在附近解决，回程前买好水、水果和小吃。',place:'Ala Moana Center Honolulu',notes:['购物时间可随抵达、午餐和入住进度缩短，不用把第一天排满。']},
        {time:'目标 17:30–18:30',type:'餐饮',title:'TOTOYA · Piikoi 店',text:'去 Ala Moana 附近的 Piikoi 店吃晚饭，地址 436 Piikoi St B。此店只接 walk-in，按现场排位。',place:'TOTOYA 436 Piikoi St B Honolulu HI 96814',notes:['官网常规晚餐 17:00–20:30；目标时间不是已订座位，临时调整以店方公告为准。']},
        {time:'回酒店前',type:'购物',title:'Foodland，买水、水果和小吃',text:'在 Ala Moana Ewa Wing 一楼的 Foodland Farms 补给，再打车带回酒店。',place:'Foodland Farms Ala Moana 1450 Ala Moana Blvd Honolulu HI 96814',notes:['采购放在回程前，优先买饮用水、方便吃的水果、零食和随身小点心。','官方常规营业 06:00–22:00，临时调整以店方公告为准。']}
      ]
    },
    {
      date:'2026-12-24',area:'欧胡',region:'oahu',title:'把一整天交给波利尼西亚',english:'Stories of the Pacific.',intro:'先吃已订的 Island Vintage 早餐，再买两个饭团。09:55 前在 Ross 集合，10:05 坐已订大巴去 PCC，16:30 吃晚餐。',hotel:'halepuna',bookingLabel:'早餐、PCC 及接送',transport:'已订 Motor Coach 往返 · Ross / Seaside Avenue · 09:55 前到场，10:05 发车；均为夏威夷时间',route:['Island Vintage 早餐','买两个饭团','Ross 集合','PCC 文化村','Hale Ohana 晚餐','HĀ 大秀','Waikiki'],tags:['文化体验','接送已订'],
      meals:{breakfast:'Island Vintage 早餐已订 · 具体门店与订位时间待补，以订单为准',lunch:'早餐后买两个饭团作轻食，保冷携带、入园前吃；园内按需要另购简餐',dinner:'已订 16:30 Aliʻi Lūʻau · Hale Ohana'},todo:['补充 Island Vintage 订单上的具体门店与订位时刻，预留买饭团和步行到 Ross 的时间','PCC 已付款，但电子票链接尚未提供；从预订确认邮件保存手机票／二维码，并核对 HĀ 场次与座位','上车时向司机确认晚间返程集合点、发车时间和 Waikiki 下车点','如需将饭团留到园内吃，先向 PCC 确认外食温控要求'],
      events:[
        {time:'早餐 · 订位时刻待补',type:'餐饮',title:'Island Vintage 早餐',text:'用户已确认早餐订好；具体是 Cafe 还是 Wine Bar、门店与订位时刻仍待补，以实际订单为准。',confirmed:true,notes:['建议给早餐后买饭团和步行到 Ross 留出余量，目标约 09:00 前吃完；这是规划目标，不是已确认订位时间。','按订单前往对应门店，不默认 Cafe 与 Wine Bar 的预约可以互换。','16:30 已有 PCC 晚餐，午间用两个饭团轻轻垫一下即可。']},
        {time:'早餐后',type:'餐饮',title:'买两个饭团，放进随身包',text:'计划在 Iyasume 的 Waikiki Beach Walk 店买两个饭团，两个人先各吃一个，饿了再补其他简餐。',place:'Musubi Cafe Iyasume 227 Lewers St Honolulu HI 96815',notes:['这是建议购买门店，未下单；按实际早餐地点核对路线，09:55 前必须到 Ross 集合。','饭团用小保冷袋加冰袋装好，优先在 PCC 入园前吃，不在普通背包内放到下午。','PCC 官网允许自带无需加热、冷藏或温控的食物，入园时须告知工作人员；需要温控的食物是否可例外携带，要先向 PCC 确认。','若计划把饭团留到园内当午餐，先致电 PCC (808) 293-3333 核实；未确认时保留园内另购简餐的安排。']},
        {time:'09:55 前',type:'交通',title:'Ross 店旁集合 · Seaside Avenue',text:'在 ROSS Dress for Less Waikiki 附近、Seaside Avenue 一侧的人行道等车，至少提前 10 分钟到场。',place:'ROSS Dress for Less 333 Seaside Avenue Honolulu HI 96815',notes:['集合点与提前到场要求来自已付款的接送凭证。','建议约 09:35 从 Halepuna 出发，留出步行和找站点的余量；这是规划建议，目标 09:55 前就位，10:05 发车。','不是在 Halepuna 酒店门口接客；按 Seaside Avenue 一侧的人行道找车。','准备好电子票，上车时确认当晚返程集合点、发车时间和 Waikiki 下车点。']},
        {time:'10:05',type:'交通',title:'乘 PCC Motor Coach 出发',text:'两位成人的 Motor Coach 往返接送已付款，Ross 站 10:05 发车。',confirmed:true,notes:['已订标准往返接送，不含 Circle Island 环岛观光。','10:05 为凭证列明的发车时间，全部使用夏威夷当地时间。','下车后按司机指示报到；大巴实际到达时间随路况变化。']},
        {time:'票面 11:45',type:'体验',title:'PCC 文化村 · 抵达后报到',text:'12/24 两位成人的 Islands of Polynesia 已订，票面列明 11:45 HST。抵达后先报到，再按现场班表逛文化村。',confirmed:true,place:'Polynesian Cultural Center Laie Hawaii',links:[{label:'查看官方手机票与入场说明',url:'https://www.polynesia.com/know-before-you-go'},{label:'查看官方接送及报到说明',url:'https://www.polynesia.com/faq/ticket-information'}],notes:['PCC 已付款；网站目前只有预订记录，没有个人电子票链接。手机票／二维码在预订确认邮件中，链接待补。','11:45 是票面列出的时间，不是大巴保证抵达的时刻；按接送安排前往，不自行倒推更早出发。','Aliʻi Lūʻau 套餐官网包含六个文化村的团体导览；报到后确认导览集合点和当天活动安排。','两个饭团优先在入园前吃；园内饿了再另购简餐。16:30 到 Hale Ohana，不把下午活动排到晚餐时段。','准备电子确认函、有效照片证件及购票所用信用卡，按官方报到要求携带；这些资料不上传网站。']},
        {time:'16:30',type:'餐饮',title:'Aliʻi Lūʻau 晚餐 · Hale Ohana',text:'12/24 两位成人已付款。票面场地为 Hale Ohana，16:30 到场入座，享用套餐自助晚餐与现场表演。',confirmed:true,place:'Hale Ohana Polynesian Cultural Center Laie Hawaii',notes:['日期、场地与 16:30 时间以预订截图为依据，均为夏威夷当地时间。','16:30 为入座时间；晚餐及节目按现场流程进行，不将它理解为另一个晚间大秀的开演时间。']},
        {time:'19:15 · 官网参考',type:'体验',title:'HĀ: Breath of Life 大秀',text:'Aliʻi Lūʻau 套餐官网包含 HĀ 大秀及 Gold 区座位。官方参考场次为 19:15–20:35，具体以电子票与当天通知为准。',confirmed:true,place:'Pacific Theater Polynesian Cultural Center Laie Hawaii',notes:['套餐内容及参考时间已按 PCC 官方套餐页核对；截图没有展示大秀票券与具体排次座号，保存完整电子票后再核对。','按现场指示提前进场，散场后去司机确认的地点集合。']},
        {time:'大秀结束后',type:'交通',title:'乘已订大巴回 Waikiki',text:'看完大秀后乘常规返程接送；官方预计约 22:30 回到 Waikiki，实际随散场和路况变化。',confirmed:true,notes:['凭证已确认往返接送，晚间具体发车时刻、集合点和 Waikiki 下车点向司机核对。','不要乘 18:30 的 Early Return Shuttle，那班会早于晚间大秀离开。','回到 Waikiki 后步行回 Halepuna，不再安排其他项目。']}
      ]
    },
    {
      date:'2026-12-25',area:'欧胡',region:'oahu',title:'海上观鲸，沿岸兜风',english:'A Christmas by the sea.',intro:'09:00 观鲸与 16:45 Hau Tree 户外晚餐已订。下船后吃午饭，下午暂定坐蓝线看海岸，再回酒店休息。',hotel:'halepuna',bookingLabel:'观鲸、Hau Tree 晚餐',transport:'观鲸码头自行步行／打车前往 · Blue Line · 晚餐打车',route:['Halepuna','Pink Sails 码头','Waikiki 午餐','蓝线环线','酒店休息','Hau Tree','Hilton'],tags:['海岛圣诞','观鲸','蓝线环游'],
      meals:{breakfast:'酒店或附近 · 鸡蛋、吐司／三明治，出发前吃好',lunch:'约 11:00–12:00 回 Waikiki 吃午饭 · 餐厅待选',dinner:'已订 16:45 Hau Tree · 2 位 · Outdoor / Lanai 户外露台'},todo:['选择出发前早餐店及约 11:00–12:00 的午餐／cafe，确认圣诞营业时间','出发前完成两位参加者的观鲸电子免责书，并保存电子票','当天确认 Blue Line 班表、现场买票及候车位置','核对 12/25 Hilton 是否燃放烟花'],
      events:[
        {time:'早餐',type:'餐饮',title:'先吃好早餐，再去码头',text:'在酒店或附近吃鸡蛋、吐司或三明治，给前往码头留好时间。',notes:['若步行，建议约 08:00 从酒店出发；若打车，建议约 08:10 叫车。','交通时间为规划预留，目标 08:30 报到，以票券最新要求为准。']},
        {time:'09:00–10:30 · 08:30 报到',type:'体验',confirmed:true,title:'Pink Sails · 出海寻找鲸鱼',text:'已订 12/25 09:00 Waikiki Whale Watching，2 位，时长 1 小时 30 分钟。自行到 Ala Wai Boat Harbor 集合，不含酒店接送。',place:'Pink Sails Waikiki 1 Holomoana Street Honolulu HI 96815',links:[{label:'查看观鲸电子票',url:'https://book.peek.com/bp/90d1916f-d0d2-493c-af15-2cbc6147f628/b_k9498nm;s=8ef67989386cc272?utm_source=widget'}],notes:['集合地址：1 Holomoana Street，Ala Wai Boat Harbor，靠近 Prince Waikiki。','从 Halepuna 步行粗估 25–30 分钟，打车粗估 10–15 分钟，等车另计；按当天导航调整。','提前 30 分钟、目标 08:30 报到；最终以票券或运营商通知为准。','预订截图显示电子免责书尚未签署；两位参加者出发前自行完成。','预计 10:30 返回码头，实际返航时间取决于海况。']},
        {time:'约 11:00–12:00',type:'餐饮',title:'回 Waikiki，坐下来吃午饭',text:'看完鲸鱼后吃点东西，午餐餐厅待选。留出买蓝线票和排队时间。',notes:['饭团、简餐或咖啡厅都可以，按当天胃口选择；不再只安排两只饭团。','16:45 已订 Hau Tree 圣诞晚餐，午餐适量，食物在上 Trolley 前吃完。','午饭结束早就搭 11:50；常规目标为 12:30，想多休息可选 13:10。']},
        {time:'首选 12:30–14:20',type:'体验',title:'Ocean View 蓝线，坐一圈',text:'暂定当天买票，沿东南海岸坐完整圈。下表列出午间前后班次，方便吃完午饭后选择。',place:'Waikiki Trolley Stop 307 Royal Hawaiian Ave Honolulu HI 96815',departures:[{buy:'11:30',depart:'11:50',back:'13:40'},{buy:'12:10',depart:'12:30',back:'14:20',recommended:true},{buy:'12:50',depart:'13:10',back:'15:00'},{buy:'13:30',depart:'13:50',back:'15:40'}],links:[{label:'查看官方完整时刻表',url:'https://waikikitrolley.com/full-schedule.pdf'},{label:'官方购票与现金说明',url:'https://waikikitrolley.com/frequently-asked-questions/'}],notes:['购票柜台：Waikiki Shopping Plaza 一楼，2250 Kalakaua Ave，常规 08:00–17:00。始发站候车在 307 Royal Hawaiian Ave，按现场指示排队。','可以现场买票，也可向司机用现金买 Blue Line 单线一日票；目前成人票价 $35/人，最终价格以现场为准。','下表购票／候车时间为建议提前 20 分钟的规划；出发和返回时间来自 12/6 核对的官方班表，路况或临时调整可能影响运行。','购票不预留某一班或座位，先到先上；优先从始发站排队，首选 12:30，13:10 为后备。','全程约 1 小时 50 分，以坐完整圈为主。Halona 按司机安排短停拍照，其他站先不自行下车等下一班，不专门进 Sea Life Park。','13:50 是当前班表最后一班，预计 15:40 回来，回酒店休息的时间较少。当天先查临时运营公告。']},
        {time:'蓝线结束后–约 16:00',type:'休息',title:'回酒店，休息和换衣服',text:'按所搭蓝线的返回时间回 Halepuna 稍作休息，再打车去 Hau Tree。',notes:['首选班次预计 14:20 返回 Shopping Plaza；留足晚餐前休息与交通时间。','目标 16:40 到餐厅，叫车时间按当天导航倒推；带件薄外套应对日落后的海风。']},
        {time:'16:45 · 16:40 到店',type:'餐饮',confirmed:true,title:'Hau Tree · 海边圣诞晚餐',text:'已订 12/25 16:45，2 位，Outdoor · Lanai 户外露台用餐区。圣诞当天为四道菜固定菜单。',place:'Hau Tree 2863 Kalakaua Ave Honolulu HI 96815',notes:['目标 16:40 到店；餐厅提供 15 分钟到店宽限期，预计晚于 17:00 应提前联系，不能默认继续保留座位。','户外露台区域已确认，具体靠海桌位及无遮挡视野不保证。','饭后按当晚烟花公告和用餐结束时间，安排前往 Hilton 海边。']},
        {time:'19:45 · 待核实',type:'散步',title:'如果有烟花，就去海边',text:'Hilton 烟花作为可选安排，须先确认当天是否燃放。',place:'Hilton Hawaiian Village Waikiki',optional:true,notes:['不把常规周五烟花时间视为圣诞当天的保证。','未燃放或太累时，直接在附近散步、回酒店。']}
      ]
    },
    {
      date:'2026-12-26',area:'欧胡',region:'oahu',title:'市集早餐，山顶看海',english:'A little climb, a big blue.',intro:'KCC 边逛边吃，直接去钻石山，11 点入园已订。13:30 Han no 午餐已订，下山后打车前往，下午留在 Waikiki 看海、逛街，晚上去 ROKC。',hotel:'halepuna',bookingLabel:'钻石山门票、Han no 午餐',transport:'打车为主',route:['KCC','钻石山','Han no Waikiki','Waikiki 海滩','附近逛街','ROKC'],tags:['市集早餐','钻石山','Waikiki 休闲'],
      meals:{breakfast:'KCC 市集 · 熟食、水果、咖啡',lunch:'已订 13:30 Han no Daidokoro Waikiki · 2 位',dinner:'目标 20:00 ROKC Hawaii · 现场排位'},todo:['下午咖啡、水果和小吃门店留作弹性选择，无需固定时段','确认 KCC 圣诞周末开放安排','临近出行复核 ROKC 营业及 walk-in 政策'],
      events:[
        {time:'08:00–09:30',type:'餐饮',title:'KCC Farmers’ Market',text:'边逛边吃早餐，尝熟食、水果和咖啡。逛完直接去钻石山，不回酒店放东西。',place:'KCC Farmers Market Honolulu',notes:['官网常规周六 07:30–11:00，圣诞周末临时安排再核对。','水果和点心现场吃为主，随身只带爬山用的小包、水和防晒。','市集后在附近歇一会儿，按预约时间前往钻石山入口。']},
        {time:'11:00 入园',type:'徒步',title:'钻石山 · Diamond Head',text:'12/26 两位成人的 Entry 入园票已付款，预约入园时段 11:00–12:00（夏威夷时间），不含停车。按计划 11 点到场，慢慢爬山、看海和下山。',confirmed:true,place:'Diamond Head State Monument Hawaii',notes:['按官方要求在预约开始后的前 30 分钟内入园，即 11:00–11:30；目标 11:00 到门口核验电子票。','11:00–12:00 为预约入园时段，不是只能停留一小时。我们没有停车预约，不要求 12:00 离场。','爬山和下山预留约两小时，目标约 13:00 结束；这是游玩安排，不是票券规定的离场时刻。','下山后直接打车去 Han no Waikiki，13:30 两位午餐已订；预留叫车及乘车时间。']},
        {time:'13:30',type:'餐饮',confirmed:true,title:'Han no Daidokoro · Waikiki 午餐',text:'12/26 13:30（HST）两位午餐已订。下山后直接打车去 Waikiki 店吃日式烤肉，地址 2380 Kuhio Ave #104。',place:'Han no Daidokoro Waikiki 2380 Kuhio Ave #104 Honolulu HI 96815',notes:['预订确认页注明 Saturday, December 26，1:30 PM HST，Party of 2。','午餐前预留叫车和乘车时间；若预计迟到，及时通过自己的预约确认页或联系餐厅处理。']},
        {time:'下午',type:'休闲',title:'Waikiki 海滩休闲 + 附近逛街',text:'下午留在 Waikiki：海滩坐坐、沿海散步，逛附近商店，想喝咖啡就停下来。',place:'Waikiki Beach Honolulu',notes:['不再往返 Ala Moana；按爬山后的体力调整。','需要洗澡或换衣服时可顺路回酒店，不设固定酒店休息时段。']},
        {time:'目标 20:00',type:'餐饮',title:'ROKC Hawaii，晚饭和一杯酒',text:'晚上在 Beach Walk 吃拉面、小食，喝一杯鸡尾酒。按目前公开资料为 walk-in only，现场排位。',place:'ROKC Hawaii 280 Beach Walk Suite 106 Honolulu HI 96815',notes:['2026 年店主采访与后续到店介绍均写不接受预约；临近出行再看店方最新政策。','公开常规营业资料列 17:00–23:00；20:00 是目标到店时间，留出排队余量。']}
      ]
    },
    {
      date:'2026-12-27',area:'欧胡',region:'oahu',title:'开进山谷，再沿海向北',english:'The scenic way around.',intro:'07:30 取车，09:00–10:30 植物园，11:00 烤鸡，11:45 前签到，12:30 UTV Ride-Along 已订，预计 14:30 结束。下午沿海去北岸，晚餐回 Waikiki，22:00 夜间还车。',hotel:'halepuna',bookingLabel:'古兰尼 Ride-Along、租车',transport:'全天自驾 · Enterprise Hyatt Centric 已预订 · 07:30 取 / 22:00 还',route:['Enterprise 取车','植物园','Yummy 烤鸡','古兰尼','Sunset Beach','Laniakea Beach','Haleʻiwa','Waikiki 晚饭','Hyatt Centric 还车'],tags:['自驾日','古兰尼','北岸'],
      meals:{breakfast:'取车前简单吃',lunch:'11:00 Yummy Huli Huli Chicken · 半鸡 + 蒜香虾饭',dinner:'约 19:30–20:30 回 Waikiki 简餐，22:00 前完成还车'},todo:['选择取车前早餐和回 Waikiki 后的晚餐备选；晚餐暂不锁定订位时间','保存古兰尼电子票，带与预订姓名一致的照片证件，11:45 前到 Ticket Office 签到','按当天路况调整海滩停留，目标 16:45 左右到 Haleʻiwa，先吃 Matsumoto 再逛街'],
      events:[
        {time:'07:30',type:'交通',confirmed:true,title:'Enterprise Hyatt Centric 取车',text:'已预订：12/27 07:30 在 Hyatt Centric 取车，当天 22:00 同店归还，均为夏威夷时间。门店地址 2255 Kuhio Ave。',place:'Enterprise Rent-A-Car Hyatt Centric 2255 Kuhio Ave Honolulu HI 96815',notes:['选定车组为 Midsize SUV，Nissan Rogue 或同级，自动挡、无限里程；具体车型以交车为准。','门店常规 07:30 开门；取车后前往植物园，09:00 开始游览。','门店电话 +1 808-973-7200；取车时核对夜间还车位置、投钥匙箱和燃油要求。','古兰尼沿海到 Haleʻiwa，路况正常约一小时；Sunset Beach、Laniakea 为沿途停靠，游玩与停车时间另计。当天交通按导航调整。','上述为规划估算，不是实时导航；目标约 19:00–19:30 回到 Waikiki，遇堵车可能到 20:00。']},
        {time:'09:00–10:30',type:'自然',title:'Hoʻomaluhia 植物园',text:'开园后看山景、散步和拍照，留一个半小时。目标 10:30 离开，接着去吃烤鸡。',place:'Hoomaluhia Botanical Garden Kaneohe',links:[{label:'植物园官方开放信息',url:'https://www.honolulu.gov/dpr/honolulu-botanical-gardens/hoomaluhia-botanical-garden/'}],notes:['普通入园游览免费，无需另外预约；我们不参加另需预约的钓鱼活动。','官方常规 09:00–16:00，周四、圣诞和元旦关闭；12/27 为周日，出发前仍看临时公告。','此为计划停留时段，按当天开放和实际游览进度调整。','园内在指定停车区停车后下车散步，不沿道路临停。']},
        {time:'11:00',type:'餐饮',title:'Yummy Huli Huli Chicken',text:'11 点吃烤鸡午餐，半鸡套餐加蒜香虾饭，两个人分着吃。餐后直接前往古兰尼签到。',place:'Yummy Huli Huli Chicken 49-132 Kamehameha Hwy Kaneohe HI 96744',notes:['官网常规每日 10:00–17:00；临时安排以店方公告为准。','按排队和导航掌握离店时间，11:45 前到 Ticket Office 签到；遇等餐较久可外带。']},
        {time:'11:45 前',type:'交通',title:'古兰尼 Ticket Office 签到',text:'已订票券明确要求：12/27 最迟 11:45 到 Ticket Office 签到，提前 45 分钟。出示与预订姓名一致的照片证件，领取纸质登车票。',confirmed:true,place:'Kualoa Ranch Ticket Office 49-560 Kamehameha Hwy Kaneohe HI 96744',notes:['11:45 是到售票处办理签到的时间；停车、步行需在此前完成，按当天导航倒推午饭离店时间。','签到后前往指定乘车区，两位参加者都须到齐，并向导游出示纸质登车票。']},
        {time:'12:30 开始 · 约 14:30 结束',type:'体验',title:'古兰尼 · 2 小时 UTV Ride-Along',text:'12/27 两位成人的 2-Hour UTV Raptor Ride-Along Tour 已预订，12:30 开始，导游驾驶 UTV。预计约 14:30 结束；时间均为夏威夷当地时间。',confirmed:true,place:'Kualoa Ranch Oahu Hawaii',notes:['约 14:30 结束后上洗手间、取车，沿海去北岸。','下午各站时间为目标到访时段，不是实时导航结果；按离场与实际路况调整。','如果结束较晚，缩短海滩停留，给 Haleʻiwa 和刨冰留时间。']},
        {time:'约 15:30–15:50',type:'自然',title:'Sunset Beach，下午看海',text:'沿东岸向北，第一站到 Sunset Beach 看海、看浪，计划停约 20 分钟。',place:'Sunset Beach Oahu Hawaii',notes:['到访时间为规划目标，按路况和停车情况调整。','这次不等日落，把后面的时间留给 Laniakea 和 Haleʻiwa 小镇。']},
        {time:'约 16:00–16:30',type:'自然',title:'Laniakea Beach，看海、留意海龟',text:'沿海继续到 Laniakea Beach，计划停约 20–30 分钟，看海、留意海龟；是否出现随缘。',place:'Laniakea Beach Oahu Hawaii',notes:['按现场围绳与志愿者指示留出距离。','停留按停车和路况调整，优先争取 17:00 前后到小镇。']},
        {time:'目标 16:45–18:00',type:'散步',title:'Haleʻiwa 小镇 + Matsumoto 刨冰',text:'目标 16:45 左右到小镇，先吃 Matsumoto Shave Ice，再逛喜欢的商店，约 18:00 回程。',place:'Matsumoto Shave Ice Haleiwa Oahu Hawaii',notes:['官网常规 10:00–18:00，12/27 是周日；目标 17:00 前后到店，给排队留余量。','各商店关门时间不同；若古兰尼场次较晚，减少前面的海滩停留。','约 18:00 从 Haleʻiwa 出发，经岛中部公路和 H-2 / H-1 回 Waikiki；回程预留 60–90 分钟，堵车可能更久。']},
        {time:'约 19:30–20:30',type:'餐饮',title:'回 Waikiki，轻松吃晚饭',text:'返程后在 Waikiki 吃附近简餐，晚饭后加油、还车。',notes:['时间为回程预算，按北岸路况调整，先不订卡得很紧的固定时间晚餐。']},
        {time:'22:00 前',type:'交通',confirmed:true,title:'Enterprise 夜间还车 · 车库三楼',text:'已确认当天 22:00 还车，为 after-hours return。晚餐后按租约要求加油，再到 Hyatt Centric 车库完成自助还车。',place:'Hyatt Centric Waikiki Parking Garage 349 Seaside Ave Honolulu HI 96815',notes:['1. 从 349 Seaside Ave 进入 Hyatt Centric Parking Garage；这是还车车库入口。','2. 入库时取停车票，放在车内仪表台上。','3. 开到三楼（3rd floor），只停 Enterprise 标记的专用车位。','4. 取走全部随身物品，检查车内并锁车。','5. 将钥匙投入 Enterprise 专用车位旁的 drop box（钥匙投递箱）。','关门后可自助还车；官方 After-Hours Policy 列明 12:00 p.m. 至次日 9:00 a.m. 的关门时段，22:00 可按此流程归还。','还车时拍照保留车辆、油量、里程、停车位置及投钥匙记录。夜间还车由门店次日正式验车，责任按租约约定。','还车后回 Halepuna；次日退房后打车去 HNL，不再安排机场还欧胡租车。']}
      ]
    },
    {
      date:'2026-12-28',area:'Hilo',region:'hilo',title:'换一座岛，去云海上等日落',english:'From ocean blue to starlight.',intro:'上午飞到大岛东岸，下午交给观星团。接送或集合地点待团方确认。',hotel:'hilo-hawaiian',checkout:'halepuna',transport:'打车去 HNL · ITO 取车 · 团车',route:['HNL','ITO','Hilo Hawaiian Hotel','Suisan','观星团'],tags:['岛间飞行','日落观星'],
      meals:{breakfast:'退房前或机场简餐',lunch:'Suisan · poke',dinner:'视观星团是否含餐安排'},todo:['补充岛间航班号、到达时间与行李额度，核对酒店到机场的交通','确定 ITO 取车、KOA 异地还车订单','补充 Hilo Hawaiian Hotel 房型、取消条款与行李寄存安排','向观星团确认 Hilo Hawaiian Hotel 的接送或集合地点、时间、含餐及结束时间'],
      events:[
        {time:'早上',type:'交通',title:'退房，打车去 HNL',text:'欧胡租车计划在 27 日晚归还。带齐行李，从 Halepuna 打车去机场。',place:'Daniel K Inouye International Airport Honolulu',notes:['按 09:31 起飞、航空公司办理手续要求与早间路况倒推酒店出发时间。']},
        {time:'09:31 起飞',type:'交通',title:'欧胡 → Hilo',text:'Alaska Airlines 经济舱已预订。09:31 从 HNL 起飞，两端均使用夏威夷当地时间。',flight:1,notes:['航班号、到达时间、航站楼与行李额度待补充。','按 09:31 起飞时间核对酒店退房、打车到 HNL 的安排，并向观星团确认集合衔接。']},
        {time:'抵达后',type:'住宿',title:'ITO 取车，前往酒店',text:'Hilo Hawaiian Hotel 已预订，12/28–12/30，共 2 晚。提前抵达时的行李寄存安排待向酒店确认。',hotel:'hilo-hawaiian',place:'Hilo Hawaiian Hotel Trademark Collection by Wyndham Hilo Hawaii',notes:['岛上用车从 ITO 取、KOA 还，预订时选择异地还车。','入住及退房时间均为夏威夷当地时间。预订注明免费自行停车和免费 Wi-Fi。','酒店房型、取消条款和观星团接送或集合地点待补充或确认。']},
        {time:'午餐',type:'餐饮',title:'Suisan，来一碗 poke',text:'先吃午饭，再按团方确认的地点和时间集合。',place:'Suisan Fish Market Hilo',notes:['核对当天营业和团方集合时间，若冲突就改简餐。']},
        {time:'下午 → 晚间 · 接送时间待定',type:'体验',title:'云海、日落，然后满天星星',text:'计划参加观星团。能否到 Hilo Hawaiian Hotel 接送、具体集合地点与时间须由团方确认。路线与观景地点以所选团为准。',notes:['具体运营商、接送或集合时间、结束时间与是否含晚餐都未确定。','按团方确认的地点集合，不自行开租车追赶团车。','装备、海拔与参加要求按团方说明核对。']}
      ]
    },
    {
      date:'2026-12-29',area:'Hilo',region:'hilo',title:'走进火山留下的风景',english:'A day on another planet.',intro:'火山口、熔岩隧道、一路开向海岸。给火山国家公园留出完整一天。',hotel:'hilo-hawaiian',transport:'全天自驾 · Hilo 往返',route:['Hilo','火山口','Nāhuku','Chain of Craters','Hilo'],tags:['火山国家公园','熔岩海岸'],
      meals:{breakfast:'酒店或 Hilo 简餐',lunch:'简餐／野餐，提前准备',dinner:'Pineapples · Hilo'},todo:['出发前核对国家公园道路与步道开放状态','核对 Nāhuku 开放情况并准备午餐','核对 Pineapples 营业与用餐安排'],
      events:[
        {time:'约 08:00',type:'交通',title:'吃完早餐，从 Hilo 出发',text:'带上午餐、水和当天用品，今天以火山国家公园为主。',notes:['路况、天气与园区公告决定当天的实际路线。']},
        {time:'上午',type:'自然',title:'Hawaiʻi Volcanoes National Park',text:'先看火山口景观，具体观景点按当日开放情况选择。',place:'Hawaii Volcanoes National Park',notes:['行程不承诺看到熔岩喷发。','在出发前核对官方道路与步道状态，不进入关闭区域。']},
        {time:'中午',type:'餐饮',title:'简餐或野餐，歇一歇',text:'午餐提前准备，按当天路线找合适的休息点。',notes:['不用为了午饭来回赶路。']},
        {time:'下午',type:'自然',title:'Nāhuku 熔岩隧道',text:'如果当天开放，步行看熔岩流留下的隧道。',place:'Nahuku Thurston Lava Tube Hawaii',notes:['开放情况和现场指引优先。']},
        {time:'下午',type:'自然',title:'Chain of Craters Road，一路到海岸',text:'沿途看熔岩地貌，在开放的海岸观景区域停留。',place:'Chain of Craters Road Hawaii Volcanoes National Park',notes:['折返时间按路况、体力和光照安排。','不把海岸步行或某一具体点位设成必须完成的任务。']},
        {time:'晚餐',type:'餐饮',title:'回 Hilo，吃 Pineapples',text:'结束火山日，回到小镇吃晚饭。',place:'Pineapples Island Fresh Cuisine Hilo',notes:['营业与用餐时间待确认。']}
      ]
    },
    {
      date:'2026-12-30',area:'Hilo → Kona',region:'kona',title:'骑过牧场，慢慢去西岸',english:'Through the green highlands.',intro:'带上行李离开 Hilo。骑马之后经过 Honokaʻa 和 Waimea，傍晚在 Kona Coast Resort 安顿。',hotel:'kona',checkout:'hilo-hawaiian',transport:'自驾换酒店 · 行李随车',route:['Hilo','骑马','Honokaʻa','Waipiʻo 观景台','Waimea','Kona Coast Resort'],tags:['骑马','高地牧场','换酒店'],
      meals:{breakfast:'出发前简单吃',lunch:'Honokaʻa 午餐',dinner:'Kona Coast Resort 附近简餐'},todo:['确定骑马运营商、地址、场次与参加要求','按骑马场实际地址核对早上车程','补充 Kona Coast Resort 取消条款与具体入住手续','核对 Waipiʻo 观景台开放及停车安排'],
      events:[
        {time:'07:30',type:'交通',title:'退房，带全部行李出发',text:'今天不再回 Hilo，朝大岛西岸移动。',notes:['行李全部随车；停车时将物品收好，避免外露。','7:30 是目前的出发目标，须按骑马场地址重新核对。']},
        {time:'09:00 报到 · 目标 09:30',type:'体验',title:'在牧场骑马',text:'骑马运营商和具体位置待定，目标上午场，约中午结束。',notes:['项目时长、报到地点、着装与参加限制待所选运营商确认。','不能仅按“骑马”搜索结果导航，预订后补准确集合点。']},
        {time:'午餐',type:'餐饮',title:'Honokaʻa 小镇午饭',text:'骑马后在小镇吃午饭，具体餐厅待选。',place:'Honokaa Hawaii',notes:['按实际结束时间挑营业的餐厅。']},
        {time:'下午',type:'自然',title:'Waipiʻo 观景台',text:'只按观景台短停安排，开放与停车须提前核对。',place:'Waipio Valley Lookout Hawaii',notes:['本行程不包含开车或徒步下谷。','若观景台关闭或时间不合适，直接继续去 Waimea。']},
        {time:'下午',type:'散步',title:'Waimea 高地，咖啡点心短停',text:'经过高地牧场风景，找个地方坐坐，慢慢去西岸。',place:'Waimea Hawaii Island',notes:['停车点和咖啡店待选，不预设不可变的到访时间。']},
        {time:'约 17:00',type:'住宿',title:'抵达 Kona Coast Resort',text:'12/30–1/1 两晚已预订。傍晚抵达后入住，晚饭在附近简单解决；到达时间随当天行程与路况调整。',hotel:'kona',place:'Kona Coast Resort 78-6842 Alii Drive Kailua-Kona HI 96740',notes:['16:00 后入住；One bedroom Villa Honu（一卧室别墅）。','预订注明免费自行停车和免费 Wi-Fi。','入住手续与取消条款待补充，1/1 须在 10:00 前退房。']}
      ]
    },
    {
      date:'2026-12-31',area:'Kona',region:'kona',title:'咖啡香里，等新的一年',english:'One last sunset of the year.',intro:'从 Kona Coast Resort 出发，走南 Kona 的咖啡农场与海岸历史，晚上留给一顿跨年晚饭。',hotel:'kona',transport:'自驾 · 南 Kona 往返',route:['Kona Coast Resort','Greenwell Farms','Hōnaunau','酒店','Huggo’s'],tags:['咖啡农场','海岸历史','跨年'],
      meals:{breakfast:'酒店或 Kona 附近',lunch:'南 Kona 午饭，餐厅待选',dinner:'Huggo’s · 跨年晚饭暂定'},todo:['核对 Greenwell Farms 节日导览安排','核对历史公园开放信息','确认 Huggo’s 跨年营业、菜单与订位','留意当地公布的跨年活动'],
      events:[
        {time:'上午',type:'体验',title:'Greenwell Farms 咖啡农场',text:'导览、试喝，挑一些咖啡豆带回家。',place:'Greenwell Farms Kona Hawaii',notes:['导览时间、是否预约与节日营业安排待核对。']},
        {time:'中午',type:'餐饮',title:'在南 Kona 吃午饭',text:'按农场参观结束时间选附近简餐。',notes:['具体餐厅待选，不安排需要折返的固定午餐。']},
        {time:'下午',type:'文化',title:'Puʻuhonua o Hōnaunau',text:'在国家历史公园看海岸与历史景观，之后回酒店休息。',place:'Puuhonua o Honaunau National Historical Park Hawaii',notes:['参观时间、开放信息与现场要求出发前确认。']},
        {time:'晚餐',type:'餐饮',title:'Huggo’s，跨年晚饭',text:'暂定在海边吃最后一顿年度晚餐，时间和菜单待确认。',place:'Huggos Kailua Kona Hawaii',notes:['尚未订位，跨年菜单和取消政策要单独核对。']},
        {time:'晚间',type:'散步',title:'用海岛的节奏迎接新年',text:'按当地届时公布的活动决定如何跨年，也可以海边散步。',optional:true,notes:['目前没有确认具体倒数活动或烟花安排。']}
      ]
    },
    {
      date:'2027-01-01',area:'Kona',region:'kona',title:'新年第一天，把海风带回家',english:'Until the next island.',intro:'10:00 前从 Kona Coast Resort 退房，再去海滨散步、吃 Umekes 午饭，之后还车回家。',hotel:null,checkout:'kona',transport:'自驾 · KOA 还车 · 飞 SFO',route:['Kona Coast Resort','Kona 海滨','Umekes','KOA','SFO'],tags:['新年','返程日'],
      meals:{breakfast:'酒店内或附近自行安排，10:00 前退房',lunch:'11:00 Umekes',dinner:'机场或机上安排'},todo:['补充回程航班号、到达时间与行李额度，确认还车时间','核对 Umekes 元旦营业','按路况核对退房后前往海滨、午餐与机场的衔接'],
      events:[
        {time:'10:00 前',type:'住宿',title:'Kona Coast Resort 退房',text:'早餐后整理全部行李，10:00 前办好退房，再继续当天行程。',hotel:'kona',place:'Kona Coast Resort 78-6842 Alii Drive Kailua-Kona HI 96740',notes:['退房时间按已确认的预订执行，均为夏威夷当地时间。','退房后带齐行李，不再安排返回酒店取行李。']},
        {time:'退房后',type:'散步',title:'Kona 海滨，再看一会儿海',text:'从酒店出发去 Kona 海滨走走，之后吃午饭，再去机场；停留长短按路况与体力安排。',place:'Kailua Kona Waterfront Hawaii',notes:['路线按 Kona Coast Resort → Kona 海滨 → Umekes → KOA 的顺序衔接，预留还车、接驳和机场办理手续的时间。']},
        {time:'11:00',type:'餐饮',title:'Umekes，新年第一顿午饭',text:'候选午餐，元旦营业和到店时间待确认。',place:'Umekes Fish Market Bar and Grill Kailua Kona',notes:['午饭后继续去机场方向，不安排返回酒店；若营业时间或路况不合适，就改简餐。']},
        {time:'午后',type:'交通',title:'短停、加油，往机场走',text:'不再安排新的大项目，给还车和接驳留出余量。',notes:['加油要求、还车位置与接驳方式按租车订单确认。']},
        {time:'约 14:00',type:'交通',title:'KOA 还车，前往航站楼',text:'目标 14 点左右还车，再接驳去机场办理值机。',place:'Kona International Airport Hawaii',notes:['按最终航班、租车还车及航空公司要求核对时间。']},
        {time:'16:53 起飞',type:'交通',title:'Kona → 旧金山',text:'Alaska Airlines 经济舱已预订。16:53 从 KOA 起飞，使用夏威夷当地时间。',flight:2,notes:['航班号、到达时间、航站楼与行李额度待补充。']}
      ]
    }
  ]
};
