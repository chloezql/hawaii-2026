# 夏威夷 · 一起去看海

2026/12/23—2027/1/1，欧胡 5 晚 + Hilo 2 晚 + Kona 2 晚的中文旅行手册。

手机优先，纯静态网站，无需安装依赖或构建。行程依据 ChatGPT「制定夏威夷行程」2026/11/16 最新完整排班表整理；往返及 12/28 HNL → ITO 岛间航班的 Alaska Airlines 经济舱机票均已按用户提供的订票信息确认；欧胡 Halepuna Waikiki by Halekulani 的 12/23–12/28 五晚住宿已按预订信息确认，15:00 后入住、12:00 前退房，无度假村费。Hilo Hawaiian Hotel（Trademark Collection by Wyndham）12/28–12/30 两晚住宿也已确认，15:00 入住、12:00 前退房，预订注明免费自行停车及免费 Wi-Fi。观星团接送或集合地点须按新酒店重新确认。Kona Coast Resort 的 12/30–1/1 两晚住宿已确认，房型为 One bedroom Villa Honu（一卧室别墅），16:00 后入住、10:00 前退房，预订注明免费自行停车和免费 Wi-Fi。三段航班与九晚住宿均已确认。12/24 两位成人的 PCC Aliʻi Lūʻau 与 Motor Coach 往返接送已付款：Ross / Seaside Avenue 09:55 前到场、10:05 发车，文化村票面 11:45（并非保证大巴到达时间），Hale Ohana 晚餐 16:30。HĀ 大秀为套餐包含项目，参考时间与 Gold 区说明来自 [PCC 官方套餐页](https://www.polynesia.com/packages/all/alii-luau-package)，具体座号及最终场次待核对完整票券。12/23 银座梅林 13:00 猪排午餐已按用户确认标为已订位，专属 Yelp 预约确认链接不进入公开仓库。欧胡 Enterprise Hyatt Centric 单日租车已预订；大岛租车、其他活动与餐厅仍待确认。地址和酒店电话参考[酒店官网](https://www.shellvacationsclub.com/club/resorts/kona_coast/index.page)。12/23 去程按日期、航线与 07:20 起飞时间匹配 AS811，11:10 HST 计划抵达，来源为 [Alaska 官方 2026 年 12 月时刻表第 10 页](https://public.alaskacargo.com/getmedia/e35baf10-59a4-4cd6-90a0-eda1ce157f62/cargoschedule-202612-all#page=10)（11/10 版本），航班号尚未与完整订单核对。当天据此安排取行李、打车寄存、已订 13:00 银座梅林午餐与 15:00 后入住；交通预算和延误时联系餐厅调整预约的安排写在各站详情。其余未提供的航班号和到达时间继续标为待补充。营业时间、节日班表及开放情况尚需核实。

## 交互

- **总览**：海岛图与首页背景相连，点击图中的欧胡、Hilo、Kona 进入对应行程；下方按地区浏览十天安排。
- **每日行程**：默认只显示时间与安排名称。点一站打开详情面板，在面板内切换前后站点、查看提醒和地图。手机使用底部弹出面板，桌面使用对话框。
- **切换日期**：十个日期直接排在页面上方，当前日期高亮。手机横向滑动选择，日期栏滚动时固定在顶部；桌面一次显示全部日期。每一天都有可分享的 `#day-YYYY-MM-DD` 链接。
- **吃住交通**：当天页首一键查看餐食、酒店地图、用车和待确认事项；不再在每日列表里重复展示。
- **全站导航**：只保留旅程、地图、资料三个入口；网站标志回到总览。
- **地点地图**：地区筛选、名称搜索、地图入口及 CSV 下载。地图只包含有明确名称的地点，不把未确定的集合点当成导航目的地。
- **出行资料**：已预订及候选航班、酒店、租车和按天整理的待确认事项，不含个人身份资料；12/25 观鲸详情按用户明确要求提供电子票入口。

## 本地预览

在项目目录执行 `python3 -m http.server 4173 --bind 127.0.0.1`，然后打开 `http://127.0.0.1:4173`。

## 更新

- `data.js`：每日路线、时间、餐饮、注意事项、航班状态、酒店和租车。
- `app.js`：页面与详情面板的交互。
- `styles.css`：手机和桌面布局，包含安全区、键盘焦点、减少动画及打印样式。
- `assets/`：本站绘制的路线示意图和图标。路线示意不按地理比例绘制，不用于导航。

字体通过 Google Fonts 提供，无法联网时使用设备字体。地图链接打开 Google Maps；全站无需地图 API 密钥，不使用分析追踪。

## GitHub Pages

将本仓库的 `main` 分支根目录设为 GitHub Pages 发布来源即可。所有本地资源使用相对路径，支持 `/hawaii-2026/` 项目路径。仓库中不包含需要提交的构建产物。

## 11/30 欧胡行程调整

12/23 午后 Ala Moana，晚餐 TOTOYA Piikoi，回程前 Foodland 买水、水果和小吃；13:00 银座梅林已订午餐保留。12/24 已订 Island Vintage 早餐，Cafe / Wine Bar 均可，时刻待补；早餐后买两个饭团，09:55 前到 Ross 集合，外食携带按 [PCC 规则](https://www.polynesia.com/faq/park-rules)核对。

12/26 KCC 后直接去钻石山，11:00 入园门票已订、13:30 Han no Waikiki 两位午餐已订，下午 Waikiki 海滩和附近逛街，晚间 ROKC 现场排位。门店及营业信息参考 [Han no 官网](https://hannodaidokoro.com/)、[TOTOYA 门店页](https://www.totoyahawaii.com/locations.html)、[Foodland 官网](https://foodland.com/stores/foodland-farms-ala-moana-honolulu)与 [ROKC 店主采访](https://alohastatedaily.com/2026/01/02/popular-new-york-city-cocktail-bar-is-open-in-honolulu/)，临近出行再复核。12/25 观鲸与 Hau Tree 圣诞晚餐已按 12/6 后续确认完成预订。

12/27 用车已按预订确认页确认为 Enterprise Hyatt Centric，07:30 取、22:00 还；详细更新见下文。北岸按 Sunset Beach → Laniakea → Haleʻiwa / Matsumoto 顺路安排；古兰尼 12:30 Ride-Along 已订，约 14:30 为按两小时时长推算的结束时间。[Matsumoto 官网](https://matsumotoshaveice.com/)常规 18:00 关门，因此 Sunset Beach 不等日落。Shark’s Cove 已按用户要求移除。撤回未经逐段导航核实的全天总车程，驾驶、停车与游玩时间分别记录；古兰尼沿海到 Haleʻiwa 约一小时，Sunset / Laniakea 是沿途停靠，停留和停车另算，避免分段重复叠加交通缓冲。参考 [Hawaii.com 沿海路线介绍](https://hawaii.com/blog/road-trip-drive-around-oahu-in-a-day)。18:00 从 Haleʻiwa 回程，目标 19:00–19:30 回 Waikiki，堵车可能到 20:00。以上为路线规划估算，不是实时导航。12/28 去 HNL 改为酒店打车，不再归还欧胡租车。

## 12/3 钻石山门票确认

依据用户提供的购物车明细及付款收据，12/26 两位成人 Entry 入园票已付款，预约 11:00–12:00（夏威夷时间），不含停车。按[官方预约说明](https://gostateparks.hawaii.gov/diamondhead/about)在 11:00–11:30 内入园；[官方 FAQ](https://gostateparks.hawaii.gov/diamondhead/faq)说明步行或接送访客可游览完毕后离场，12:00 不构成这次入园票的离场期限。约 13:00 结束仍为游玩计划，13:30 Han no Waikiki 两位午餐已按后续确认页完成订位。首页、资料页、当日状态及待预约清单已同步；不保存收据图片、订单编号、授权码或付款明细。

## 12/3 确定 27 日目标时段

用户选定 09:00–10:30 植物园、11:00 Yummy 烤鸡；现已按正式票券确认 12/27 两位成人的 12:30 两小时 UTV Ride-Along 预订，预计约 14:30 结束。票券明确要求 11:45 前到 Ticket Office 签到，出示与预订姓名一致的照片证件，并领取纸质登车票；随后两位参加者须到齐并向导游出示登车票。提前 45 分钟的要求亦与[古兰尼官方 FAQ](https://www.kualoa.jp/faq?lng=ja-JP)一致。停车和步行需在签到时间之前完成，午饭离店时间按当天导航倒推。下午目标为约 15:30–15:50 Sunset Beach、16:00–16:30 Laniakea、16:45–18:00 Haleʻiwa / Matsumoto，18:00 回程，19:30 左右 Waikiki 晚饭，22:00 前还车。所有到访时段均为规划，随实际结束、路况及停车调整；海滩短停，不等日落，优先保留小镇与刨冰时间。

首页、资料页、12/27 当日状态及古兰尼详情均已改为已预订；欧胡租车亦已按后续确认页完成预订。公开仓库仅保留项目、日期、人数、场次和签到流程，不保存原始 PDF、确认编号、预订姓名或付款信息。


## 12/3 Enterprise 单日租车与夜间还车

依据用户提供的 Enterprise Reservation Confirmed 页面，12/27 07:30 在 Enterprise Hyatt Centric（2255 Kuhio Ave）取车，当天 22:00 同店夜间归还，均为夏威夷当地时间。车组为 Midsize SUV，Nissan Rogue 或同级，自动挡、无限里程。租车已确认，首页、出行资料、12/27 当日状态与取还车详情均标为已预订，并从待预订事项中移除。确认号及个人信息不进入公开仓库。

按用户提供的 After-Hours Policy，并与 [Enterprise 门店官方页](https://www.enterprise.com/en/car-rental-locations/us/hi/hyatt-centric-36he.html)核对：从 349 Seaside Ave 进入 Hyatt Centric Parking Garage，取停车票放仪表台，停三楼 Enterprise 专用车位，取走随身物品、锁车，再把钥匙投入专用车位旁的投递箱。关门后自助还车政策列明 12:00 p.m. 至次日 9:00 a.m. 的关门时段；柜台正常营业时间单独记录，不将此范围解释为柜台营业时间。当天还车详情的地图直接搜索车库入口。行程、资料页和路线名称已同步替换 SIXT；其他日期及已订活动保持不变。公开数据不保存截图、付款金额、保险选择或个人预订信息。


## 12/3 Han no Waikiki 午餐确认

依据用户提供的 Reservation confirmed 页面，12/26（周六）13:30 HST，Han no Daidokoro / Waikiki，2 位，已订位。首页、出行资料、当日状态、午餐安排及地点详情已同步，并从待订位清单移除；钻石山下山后的交通须给已订午餐留出时间。公开仓库不保存确认截图、个人邮箱或专属预订链接。


## 12/6 圣诞观鲸、Hau Tree 与 Blue Line

依据用户提供的预订确认，12/25 两位的 Pink Sails Waikiki Whale Watching 已订 09:00，时长 1 小时 30 分；目标 08:30 报到，自行前往 1 Holomoana Street 的码头。按用户明确要求，在观鲸详情加入所提供的电子票链接；这一链接随静态网站公开，其余姓名、二维码截图和订单编号不单独展示。用户截图显示免责书尚未签署，列为出发前待办。

Hau Tree 已订 12/25 16:45、两位、Outdoor · Lanai；目标 16:40 到店，预订页注明 15 分钟到店宽限期。午饭改为约 11:00–12:00 回 Waikiki 吃简餐，蓝线结束后回酒店休息、换衣服，再去晚餐。首页、每日状态、餐食及资料页同步已订状态。

Blue Line 仍为计划、未买票。按 12/6 核对的[官方完整时刻表](https://waikikitrolley.com/full-schedule.pdf)，Shopping Plaza 午间可选出发／返回为 11:50／13:40、12:30／14:20（首选）、13:10／15:00、13:50／15:40（末班）。表格另列建议提前 20 分钟的购票候车时间；该建议不属于运营商保证。全圈约 110 分钟，以不自行下车等下一班为规划。根据[官方 FAQ](https://waikikitrolley.com/frequently-asked-questions/)，可在 Shopping Plaza 一楼柜台现场买票，也可向司机用现金购买单线日票；购票不预留班次或座位。出发前复核临时班表。


## 12/7 欧胡待补清单与 PCC 接送

按用户要求，将欧胡逐日核查结果加入资料页「欧胡：还缺什么」，并同步当天「吃住交通」的待确认事项：12/24 早餐具体门店及时间、PCC 电子票与大秀座位、返程接送信息；12/25 早餐和午餐 cafe；12/26 咖啡水果弹性选择；12/27 早餐和晚餐备选；12/28 离店及行李安排。已有预订与未买票的蓝线保持原状态。

PCC 明确标注「已付款，个人电子票链接待补」，不将官网帮助链接当成实际电子票。09:35 从酒店出发属于规划建议，09:55 Ross / Seaside 人行道集合与 10:05 发车来自接送凭证；返程集合点、发车时间及 Waikiki 下车点须向司机确认。补充[官方手机票说明](https://www.polynesia.com/know-before-you-go)和[报到／接送规则](https://www.polynesia.com/faq/ticket-information)入口。植物园普通游览与需预约钓鱼活动分别说明，开放信息参考[市政府官网](https://www.honolulu.gov/dpr/honolulu-botanical-gardens/hoomaluhia-botanical-garden/)。

## 中英双语与视觉更新（2026/12/21）

顶部「中文 / EN」切换完整界面和行程说明，选择保存在当前浏览器。`data.js` 继续作为行程、时间、预订状态和链接的唯一来源；`translations.en.js` 以完整中文原文为键提供英文内容，`ui.en.js` 提供界面文案，`i18n.js` 负责显示与语言切换。更新中文行程后需同步相应英文键；未翻译的新内容保留中文，不套用其他条目的旧译文。地图搜索支持两种语言。三个地区的 SVG 插画为装饰，不用于导航。已完成本地桌面与移动端预览，并经用户确认发布。
