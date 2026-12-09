// 交通ルールの国別比較（2026年12月調べ）。現実のヨーロッパが中心。トラック＝大型トラック（12t超など）
// sp: 高速道路のトラックの制限速度km/h（null=表にしない）、ban: 日曜・祝日などの走行禁止、lt: 昼間のライト、wt: 冬の装備、side: 通行
// 値の末尾の ※ は、出典の表で直接確かめられなかったもの（一般に知られた規則。公式資料での再確認が必要）
// 出典は src の番号（下の RULE_SRC）
window.RULES=[
{cc:"de",sp:80,ban:"日曜・祝日 0〜22時（7.5t超）。夏は土曜も",lt:"推奨",wt:"冬の路面では冬タイヤが義務※",side:"右",src:[1,2,4,9]},
{cc:"at",sp:80,ban:"土曜15〜24時と日曜・祝日0〜22時（7.5t超）。毎晩22〜5時も（7.5t超）",lt:"—",wt:"11月〜4月中旬、冬の路面では義務※",side:"右",src:[1,3,12]},
{cc:"ch",sp:80,ban:"日曜・祝日は終日（3.5t超）。毎晩22〜5時も",lt:"—",wt:"—",side:"右",src:[1,4,15]},
{cc:"fr",sp:90,ban:"土曜22時〜日曜22時（7.5t超）",lt:"—",wt:"山地の県では冬に装備が義務※",side:"右",src:[1,4]},
{cc:"it",sp:80,ban:"日曜 9〜22時（夏は7〜22時、7.5t超）",lt:"市街地の外（高速道路を含む）では昼も常時",wt:"—",side:"右",src:[1,4,19]},
{cc:"es",sp:90,ban:"道路・日によって規制（毎年発表）",lt:"—",wt:"—",side:"右",src:[1]},
{cc:"nl",sp:80,ban:"全国的な規制はなし",lt:"—",wt:"—",side:"右",src:[1,5]},
{cc:"lu",sp:90,ban:"日曜 0〜21時45分（向かう国の方向で違う）",lt:"—",wt:"—",side:"右",src:[1,4]},
{cc:"gb",sp:96,ban:"全国的な規制はなし",lt:"—",wt:"—",side:"左",src:[5,14],note:"96km/h＝60マイル。速度制限装置は56マイル（約90km/h）"},
{cc:"ie",sp:80,ban:"全国的な規制はなし",lt:"—",wt:"—",side:"左",src:[1,5,8]},
{cc:"dk",sp:80,ban:"全国的な規制はなし",lt:"常時",wt:"—",side:"右",src:[1,6,7]},
{cc:"se",sp:80,ban:"全国的な規制はなし",lt:"常時",wt:"3.5t超は11月10日〜4月10日、路面にかかわらず冬タイヤが義務（2025年11月から）",side:"右",src:[1,5,7,18]},
{cc:"no",sp:80,ban:"—",lt:"常時",wt:"—",side:"右",src:[1,7]},
{cc:"fi",sp:80,ban:"全国的な規制はなし",lt:"常時",wt:"11〜3月、天候や路面に応じて冬タイヤが義務（3.5t超には別の細かい決まり）※",side:"右",src:[1,6,7,20]},
{cc:"lt",sp:90,ban:"全国的な規制はなし",lt:"常時",wt:"—",side:"右",src:[1,6,7]},
{cc:"lv",sp:null,ban:"全国的な規制はなし",lt:"常時",wt:"—",side:"右",src:[6,7],note:"高速道路がない（郊外の道路は70km/h）"},
{cc:"ee",sp:null,ban:"—",lt:"常時",wt:"—",side:"右",src:[7]},
{cc:"pl",sp:80,ban:"一年中の日曜の禁止はなし。祝日と、その前日の18〜22時（12t超）。夏休みの時期は金曜夜・土曜・日曜も",lt:"—",wt:"—",side:"右",src:[1,4,17]},
{cc:"cz",sp:80,ban:"日曜・祝日 13〜22時（7.5t超、高速道路と国道1級）。夏は金曜夜と土曜も",lt:"—",wt:"—",side:"右",src:[1,13]},
{cc:"sk",sp:80,ban:"日曜・祝日 6〜22時（7.5t超。2026年9月の改正で、0時からが6時からに変わった）",lt:"—",wt:"—",side:"右",src:[1,4,16]},
{cc:"hu",sp:80,ban:"日曜・祝日 0〜22時（7.5t超、前日22時から）",lt:"郊外では常時",wt:"—",side:"右",src:[1,6,9]},
{cc:"si",sp:80,ban:"日曜 8〜22時（7.5t超）、夏は土曜も",lt:"—",wt:"—",side:"右",src:[1,4]},
{cc:"hr",sp:80,ban:"夏の週末など",lt:"—",wt:"—",side:"右",src:[1,4]},
{cc:"rs",sp:80,ban:"—",lt:"—",wt:"11月〜4月1日、雪や氷の路面では冬タイヤとチェーン",side:"右",src:[1,10]},
{cc:"is",sp:null,ban:"—",lt:"常時",wt:"11〜4月、一部の地域で冬タイヤ",side:"右",src:[1,7,11],note:"高速道路がない（郊外の道路は80km/h）"}
];
window.RULE_SRC={
1:["DHL Freight「Truck Speed Limits in Europe」","https://dhl-freight-connections.com/en/business/truck-speed-"],
2:["ドイツ連邦政府 行政サービス案内（日曜・祝日の走行禁止）","https://verwaltung.bund.de/leistungsverzeichnis/en/leistung/HE/8964464"],
3:["オーストリア企業サービスポータル「HGV driving bans」","https://usp.gv.at/en/umwelt-verkehr/verkehr/lkw-fahrverbote.html"],
4:["trans.info、nakordoni.eu（各国のトラック走行禁止の一覧）","https://trans.info/en/truck-bans-in-europe-412793"],
5:["HGV Ireland（ヨーロッパの週末の走行禁止）","https://www.hgvireland.com/?p=30338"],
6:["DHL Freight「Truck Driving Bans in Europe」","https://dhl-freight-connections.com/en/business/truck-driving-bans-in-europe-in-the-summer-holidays-2023"],
7:["Travel Information Europe「European driving rules summary」","https://travelinformation.eu/journal/europe-driving-rules-summary/"],
8:["EU「Your Europe：Road rules and safety」","https://europa.eu/youreurope/citizens/travel/driving-abroad/road-rules-and-safety"],
9:["autotraveler.ru「Requirements for using dipped headlights」","https://autotraveler.ru/en/spravka/compulsory-headlights-in-europe.html"],
10:["Halfords「Driving abroad: unusual rules」","https://blog.halfords.com/driving-abroad-unusual-rules-and-laws/"],
11:["Gazette「Strange European driving laws」","https://www.gazette-news.co.uk/news/23680221.strange-european-driving-laws-brits-know-risk-fines/"],
12:["オーストリア企業サービスポータル（週末・祝日・夜間の走行禁止）","https://www.usp.gv.at/umwelt-verkehr/verkehr/lkw-fahrverbote/allgemeines-nacht-wochenend-und-feiertagsfahrverbot.html"],
13:["nakordoni.eu「Truck Driving Bans in the Czech Republic 2026」","https://nakordoni.eu/en/for_truck_drivers/traffic_bans/czech-republic"],
15:["nakordoni.eu「Truck Driving Bans in Switzerland」","https://nakordoni.eu/en/for_truck_drivers/traffic_bans/switzerland"],
16:["nakordoni.eu「Truck Driving Bans in Slovakia 2026」（各言語版）","https://nakordoni.eu/en/for_truck_drivers/traffic_bans/slovakia"],
17:["TIMOCOM「Truck driving ban Poland」","https://www.timocom.co.uk/truck-driving-bans/poland"],
18:["スウェーデン運輸庁（Transportstyrelsen）「Winter tyres」","https://www.transportstyrelsen.se/en/road/vehicles/winter-tyres/"],
19:["The AA「Driving in Italy」","https://www.theaa.com/breakdown-cover/european/driving-in-europe/country-by-country/italy"],
20:["フィンランド運輸通信庁（Traficom）「Winter tyres」","https://www.traficom.fi/en/transport/road/winter-tyres"],
14:["イギリス運輸省 影響評価（HGVの制限速度）、GOV.UK「HGV speed limit changes」","https://movingon.blog.gov.uk/2015/03/18/reminder-hgv-speed-limit-changes-in-england-and-wales/"]
};
