// 道路標識図鑑。絵はすべて自作のSVG（ゲームの画像は使わない）。現実のヨーロッパが中心で、game に「ゲームでは」を書く（確かなものだけ）
// cat: warn=警告, reg=規制, man=指示, guide=案内, cmp=国ごとの比較
(function(){
const RED='#c8102e',BLUE='#1d5fa8',GREEN='#0f7a3e',YEL='#f6c400',BK='#1a1a1a';
const S=(inner,vb='0 0 100 100')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const tri=(g,bg='#fff')=>S(`<path d="M50 7 L95 87 H5 Z" fill="${bg}" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/><g transform="translate(50 62)">${g}</g>`);
const circ=(g)=>S(`<circle cx="50" cy="50" r="42" fill="#fff" stroke="${RED}" stroke-width="10"/><g transform="translate(50 50)">${g}</g>`);
const blue=(g)=>S(`<circle cx="50" cy="50" r="45" fill="${BLUE}"/><g transform="translate(50 50)">${g}</g>`);
const txt=(t,size,fill=BK,y=0,w=900)=>`<text x="0" y="${y}" text-anchor="middle" dominant-baseline="central" font-family="Arial,Helvetica,sans-serif" font-weight="${w}" font-size="${size}" fill="${fill}">${t}</text>`;
// 絵文字ではなく、単純な図形で描く記号
const carRear=(c=BK)=>`<path fill="${c}" d="M-9-11h18l3 8h3v12h-5v4h-5v-4h-12v4h-5v-4h-5v-12h3z"/><rect x="-7" y="-9" width="14" height="5" fill="#fff"/>`;
const truckRear=(c=BK)=>`<path fill="${c}" d="M-12-15h24v26h-4v4h-5v-4h-6v4h-5v-4h-4z"/>`;
const G={
 bang:`<rect x="-4" y="-22" width="8" height="24" rx="2" fill="${BK}"/><circle cx="0" cy="11" r="4.5" fill="${BK}"/>`,
 moose:`<g fill="${BK}"><path d="M-22 4c0-9 6-13 16-13h12l6-5 4 2-2 5 4 4-3 3-5-2-2 4v14h-4v-12h-14v12h-4v-12c-4 2-6 1-8-2z"/><path d="M8-14l-3-8 3 1 2 5 2-6 3 1-2 7 5-3 2 2-7 5z"/></g>`,
 snow:`<g stroke="${BK}" stroke-width="3.5" stroke-linecap="round"><path d="M0-20V20M-17-10L17 10M-17 10L17-10"/><path d="M-5-16l5 5 5-5M-5 16l5-5 5 5M-17-3l5-2-2-6M17 3l-5 2 2 6M17-3l-5-2 2-6M-17 3l5 2-2 6" fill="none"/></g>`,
 wind:`<g fill="${BK}"><rect x="-20" y="-18" width="3.5" height="38"/><path d="M-16.5-17L20-12V-2L-16.5 3Z"/></g><path d="M-6-15v16M4-13.5v13" stroke="#fff" stroke-width="3"/>`,
 rock:`<g fill="${BK}"><path d="M-24 20L-24-20 L20 20Z"/><circle cx="4" cy="-8" r="4"/><circle cx="10" cy="2" r="3"/><circle cx="15" cy="-12" r="3.5"/></g>`,
 slope:`<path d="M-24 20L24 20 24-4Z" fill="${BK}"/>${txt('10%',15,BK,-12)}`,
 cross:`<path d="M-3-20h6v40h-6zM-20-3h40v6h-40z" fill="${BK}"/>`,
};
const round=(dir)=>{const a=[0,120,240].map(r=>`<g transform="rotate(${r})"><path d="M0-26A26 26 0 0 ${dir>0?1:0} ${dir>0?22.5:-22.5}-13" fill="none" stroke="#fff" stroke-width="7"/><path d="${dir>0?'M30-17L17-6L14-22Z':'M-30-17L-17-6L-14-22Z'}" fill="#fff"/></g>`).join('');return a;};
const mway=(bg)=>S(`<rect x="6" y="6" width="88" height="88" rx="10" fill="${bg}"/><g fill="#fff"><rect x="18" y="30" width="64" height="7"/><rect x="24" y="37" width="6" height="12"/><rect x="70" y="37" width="6" height="12"/><path d="M26 88L44 49H48L40 88ZM74 88L56 49H52L60 88Z"/></g>`);
const plate=(t,bg,fg,w=64)=>`<g><rect x="${-w/2}" y="-13" width="${w}" height="26" rx="5" fill="${bg}" stroke="${bg==='#fff'?BK:bg}" stroke-width="2"/>${txt(t,17,fg,1,700)}</g>`;
const ROW=(items,h=40)=>S(items.map((it,i)=>`<g transform="translate(${50} ${22+i*h})">${it}</g>`).join(''),`0 0 100 ${items.length*h+4}`);
const panel=(lines,bg,fg='#fff')=>`<g><rect x="-46" y="-15" width="92" height="30" rx="4" fill="${bg}"/>${txt(lines,14,fg,1,700)}</g>`;
window.SIGNS=[
{id:"danger",cat:"warn",ja:"その他の危険",en:"Other danger",svg:tri(G.bang),
 tx:"赤い縁の三角形は「警告」の標識です。ヨーロッパの多くの国で同じ形が使われていて、言葉がわからなくても意味が伝わるように工夫されています。下に補助の板がついて、何に注意するかを書くこともあります。",
 te:"Red-bordered triangles are warning signs across most of Europe.",cc:["de","fr","it","es"]},
{id:"moose",cat:"warn",ja:"ヘラジカに注意",en:"Moose crossing",svg:tri(G.moose,YEL),
 tx:"スウェーデンやフィンランドでは、警告の標識の地が黄色です。ヘラジカは体重が500kgにもなり、ぶつかると大事故になります。観光客に人気で、持ち去られることもある有名な標識です。ドイツなど中央ヨーロッパではシカの標識がよく使われます。",
 te:"In Sweden and Finland warning signs have a yellow background. Moose can weigh 500 kg.",cc:["se","fi","no"]},
{id:"snow",cat:"warn",ja:"雪・路面凍結",en:"Snow or ice",svg:tri(G.snow),
 tx:"冬のアルプスや北欧の峠では欠かせない標識です。橋の上は地面より先に凍るため、橋の手前によく立っています。",
 te:"Common on Alpine and Nordic passes; bridges freeze first.",cc:["at","ch","no","se"]},
{id:"wind",cat:"warn",ja:"横風",en:"Crosswind",svg:tri(G.wind),
 tx:"吹き流しの形で横風を表します。背の高いトラックは風で倒れやすく、強風の日はクロアチアの海沿い（強風ボラ）や長い橋で通行止めになることがあります。",
 te:"High-sided trucks are vulnerable; bridges may close to trucks in strong wind (e.g. the bora in Croatia).",cc:["hr","dk","nl","de"]},
{id:"rock",cat:"warn",ja:"落石",en:"Falling rocks",svg:tri(G.rock),
 tx:"山の斜面から石が落ちてくるおそれがある区間です。石灰岩の多いアルプスやバルカン半島の山道でよく見かけます。",
 te:"Mountain roads in the Alps and Balkans.",cc:["ch","at","it","hr"]},
{id:"slope",cat:"warn",ja:"急な下り坂",en:"Steep descent",svg:tri(G.slope),
 tx:"10%は「100m進むと10m下がる」という意味です。重いトラックはフットブレーキを使い続けると効かなくなるため、エンジンブレーキなどを使って下ります。峠越えの道で必ず目にする標識です。",
 te:"10% = 10 m drop per 100 m. Trucks use engine brakes on long descents.",cc:["at","ch","no","fr"],
 game:"ゲームでもエンジンブレーキやリターダーを使って長い下り坂を下ります。"},
{id:"crossing",cat:"warn",ja:"交差点（右から来る車が優先）",en:"Crossroads, priority to the right",svg:tri(G.cross),
 tx:"ヨーロッパ大陸では、標識のない交差点では「右から来る車が優先」が基本です。優先道路の標識がない住宅地などで大切なルールです。",
 te:"On the continent, traffic from the right has priority at unmarked junctions.",cc:["de","fr","be","nl"]},
{id:"priority",cat:"reg",ja:"優先道路",en:"Priority road",svg:S(`<g transform="rotate(45 50 50)"><rect x="18" y="18" width="64" height="64" fill="#fff" stroke="${BK}" stroke-width="2"/><rect x="27" y="27" width="46" height="46" fill="${YEL}"/></g>`),
 tx:"黄色いひし形は「この道路が優先道路」という意味で、日本にはない標識です。この標識がある道を走っている間は、交差点で横から来る車より優先されます。イギリスとアイルランドでは使われていません。",
 te:"Yellow diamond: you are on a priority road. Not used in the UK or Ireland.",cc:["de","fr","nl","se"]},
{id:"priority-end",cat:"reg",ja:"優先道路の終わり",en:"End of priority road",svg:S(`<g transform="rotate(45 50 50)"><rect x="18" y="18" width="64" height="64" fill="#fff" stroke="${BK}" stroke-width="2"/><rect x="27" y="27" width="46" height="46" fill="${YEL}"/></g><path d="M24 66L66 24l10 10-42 42z" fill="${BK}" opacity=".85"/>`),
 tx:"黒い斜めの帯が入ると、優先道路はここで終わりです。この先の交差点では、ほかの標識か「右から来る車が優先」のルールに従います。",
 te:"Priority ends here.",cc:["de","fr","nl","se"]},
{id:"giveway",cat:"reg",ja:"前方優先道路（ゆずれ）",en:"Give way",svg:S(`<path d="M6 12H94L50 90Z" fill="#fff" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/>`),
 tx:"逆三角形は「前の道路を走る車に道をゆずれ」という意味です。止まる必要はありませんが、車が来ていたら待ちます。北欧などでは中が黄色になります。",
 te:"Give way to traffic on the road ahead.",cc:["de","fr","it","gb"]},
{id:"stop",cat:"reg",ja:"一時停止（STOP）",en:"Stop",svg:S(`<path d="M31 6H69L94 31V69L69 94H31L6 69V31Z" fill="${RED}"/><path d="M33 11H67L89 33V67L67 89H33L11 67V33Z" fill="none" stroke="#fff" stroke-width="3"/>${'<g transform="translate(50 51)">'+txt('STOP',25,'#fff',0,900)+'</g>'}`),
 tx:"赤い八角形で「STOP」と書かれた一時停止の標識は、ヨーロッパのほぼどこでも同じ形です。日本の「止まれ」は赤い逆三角形ですが、ヨーロッパで逆三角形は「ゆずれ」の意味なので、取り違えないよう注意が必要です。",
 te:"The red octagon reading STOP is used almost everywhere in Europe.",cc:["de","fr","es","gr"]},
{id:"noentry",cat:"reg",ja:"進入禁止",en:"No entry",svg:S(`<circle cx="50" cy="50" r="45" fill="${RED}"/><rect x="18" y="42" width="64" height="16" fill="#fff"/>`),
 tx:"赤い丸に白い横棒は、この先は一方通行の出口などで、入ってはいけないという意味です。日本の「車両進入禁止」とほぼ同じ形です。",
 te:"No entry for vehicles.",cc:["de","fr","it","gb"]},
{id:"speed80",cat:"reg",ja:"最高速度80km/h",en:"Speed limit 80 km/h",svg:circ(txt('80',38,BK,2)),
 tx:"赤い丸に数字は最高速度です。多くの国で、大型トラックの高速道路での制限速度は80〜90km/hほどで、乗用車より低く決められています。国境の近くには、その国の制限速度をまとめた看板が立っていることもあります。",
 te:"Many countries limit heavy trucks to 80–90 km/h on motorways.",cc:["de","fr","it","pl"],
 game:"ゲームにはスピードカメラがあり、制限速度を超えて撮られると罰金になります。トラックの速度も初期設定では90km/hで頭打ちになるようになっています。"},
{id:"nolimit",cat:"reg",ja:"すべての規制の終わり",en:"End of all restrictions",svg:S(`<circle cx="50" cy="50" r="44" fill="#fff" stroke="#888" stroke-width="2"/><g stroke="${BK}" stroke-width="4"><path d="M24 70L70 24M30 76L76 30M20 62L62 20M38 80L80 38"/></g>`),
 tx:"白い丸に斜めの線は、それまでの速度制限や追い越し禁止がここで終わるという意味です。ドイツのアウトバーンでは、この標識のあとは速度の上限がない区間もあります（推奨速度は130km/h）。ただし大型トラックには、もともと80km/hの上限があります。",
 te:"On some German Autobahn sections there is then no general speed limit (130 km/h advised). Heavy trucks remain limited to 80 km/h.",cc:["de","at"]},
{id:"nopass",cat:"reg",ja:"追い越し禁止",en:"No overtaking",svg:circ(`<g transform="translate(-13 0)">${carRear(RED)}</g><g transform="translate(13 0)">${carRear(BK)}</g>`),
 tx:"赤い車と黒い車が並ぶのが追い越し禁止の標識です。右側通行の国では赤い車が左側に描かれています（追い越す側）。",
 te:"No overtaking. The red car is on the overtaking side.",cc:["de","fr","it","pl"]},
{id:"nopass-truck",cat:"reg",ja:"トラックの追い越し禁止",en:"No overtaking by trucks",svg:circ(`<g transform="translate(-13 1)">${truckRear(RED)}</g><g transform="translate(13 0)">${carRear(BK)}</g>`),
 tx:"赤いトラックが描かれたものは、大型トラックだけ追い越しが禁止です。ドイツのアウトバーンの上り坂などでよく見かけます。遅いトラックどうしが並んで走り、渋滞を起こすのを防ぐためです。",
 te:"Trucks may not overtake: common on German Autobahn climbs.",cc:["de","at","nl","cz"]},
{id:"weight",cat:"reg",ja:"重量制限",en:"Weight limit",svg:circ(txt('5,5t',28,BK,2)),
 tx:"書かれた重さ（この図では5.5t）を超える車は通れません。数字の小数点がピリオドではなくコンマ（5,5）なのは、ドイツなど多くのヨーロッパの国の書き方です。古い橋の手前や村の中によく立っています。",
 te:"Vehicles heavier than the number may not pass. Many European countries write decimals with a comma: 5,5 t.",cc:["de","at","cz","pl"]},
{id:"height",cat:"reg",ja:"高さ制限",en:"Height limit",svg:circ(`<path d="M-8-26h16l-8 8zM-8 26h16l-8-8z" fill="${BK}"/>${txt('4m',26,BK,1)}`),
 tx:"上下の三角形で高さを表し、数字（この図では3.8m）より高い車は通れません。トラックの高さはおよそ4mなので、古い町の門やトンネル、鉄道の高架下では特に注意が必要です。",
 te:"Vehicles taller than the number may not pass. Trucks are about 4 m tall.",cc:["de","gb","fr","it"]},
{id:"roundabout",cat:"man",ja:"環状交差点（ラウンドアバウト）",en:"Roundabout",svg:blue(round(-1)),
 tx:"青い丸に矢印が輪になっているのは、ラウンドアバウトです。信号のない円形の交差点で、すでに輪の中にいる車が優先です。右側通行の国では反時計回り、左側通行のイギリスでは時計回りに回ります。",
 te:"Counter-clockwise in right-hand traffic countries; clockwise in the UK.",cc:["fr","gb","es","nl"],
 game:"ゲームのイギリスも左側通行なので、ラウンドアバウトは時計回りです。"},
{id:"chains",cat:"man",ja:"タイヤチェーン装着",en:"Snow chains required",svg:blue(`<circle r="22" fill="none" stroke="#fff" stroke-width="7"/><g stroke="#fff" stroke-width="3">${[0,30,60,90,120,150].map(a=>`<path transform="rotate(${a})" d="M0-26V26"/>`).join('')}</g><circle r="10" fill="${BLUE}"/>`),
 tx:"青い丸にチェーンを巻いたタイヤは、この先はタイヤチェーンをつけないと通れないという意味です。アルプスの峠の手前に立っていて、チェーンを付けるための待避所が用意されています。",
 te:"Snow chains are compulsory beyond this sign.",cc:["at","ch","it","fr"]},
{id:"motorway",cat:"guide",ja:"高速道路の始まり",en:"Motorway",svg:mway(BLUE),
 tx:"橋と道路を図にしたこの標識が、高速道路の始まりを表します。多くの国では青地ですが、スイスやイタリアなどでは緑地です。",
 te:"Blue in most countries, green in Switzerland, Italy and others.",cc:["de","fr","nl","at"]},
{id:"motorway-green",cat:"guide",ja:"高速道路の始まり（緑地の国）",en:"Motorway (green countries)",svg:mway(GREEN),
 tx:"スイス、イタリア、スロベニア、クロアチア、ギリシャなどでは、高速道路の標識や案内が緑色です。国境を越えると高速道路の案内の色が変わるので、どの国に入ったかが運転席からわかります。",
 te:"Switzerland, Italy, Slovenia, Croatia, Greece and others use green for motorways.",cc:["ch","it","si","hr","gr"]},
{id:"countdown",cat:"guide",ja:"出口までの距離の板（300・200・100m）",en:"Exit countdown markers",svg:S(`${[0,1,2].map(i=>`<g transform="translate(${20+i*30} 18)"><rect x="-10" y="0" width="20" height="64" fill="${BLUE}"/>${Array.from({length:3-i},(_,k)=>`<path d="M-10 ${10+k*18}L10 ${2+k*18}V${10+k*18}L-10 ${18+k*18}Z" fill="#fff"/>`).join('')}</g>`).join('')}`),
 tx:"ドイツの高速道路では、出口の手前に、斜めの帯の数で残りの距離を示す青い板が並びます。帯3本が300m（板に「300 m」と書かれることもあります）、2本が200m、1本が100mです。数字を読まなくても、走りながらひと目でわかるように作られています。",
 te:"On German motorways: 3, 2, 1 diagonal stripes = 300, 200, 100 m before the exit.",cc:["de"]},
{id:"peage",cat:"guide",ja:"料金所（Péage）",en:"Toll (Péage)",svg:S(`<rect x="4" y="24" width="92" height="52" rx="6" fill="${BLUE}"/>${'<g transform="translate(50 50)">'+txt('PÉAGE',22,'#fff',0,700)+'</g>'}`),
 tx:"フランスやイタリア、スペイン、ポルトガルなどの高速道路は、多くが料金所で距離に応じて払うしくみです。フランス語ではPéage（ペアージュ）、イタリア語ではPedaggio、スペイン語ではPeajeと書きます。",
 te:"Distance-based tolls in France, Italy, Spain and Portugal.",cc:["fr","it","es","pt"],
 game:"ゲームにも料金所があり、通ると料金が引かれます。"},
{id:"border",cat:"guide",ja:"国境（EUの国）",en:"Border sign (EU)",svg:S(`<rect x="4" y="18" width="92" height="64" rx="6" fill="${BLUE}"/>${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(50+16*Math.sin(a)).toFixed(1)}" cy="${(42-16*Math.cos(a)).toFixed(1)}" r="2.6" fill="${YEL}"/>`}).join('')}${'<g transform="translate(50 65)">'+txt('BUNDESREPUBLIK',8,'#fff',0,700)+'</g><g transform="translate(50 75)">'+txt('DEUTSCHLAND',11,'#fff',0,700)+'</g>'}`),
 tx:"EUの国どうしの国境には、青地に12の星の輪とその国の名前（その国の言葉）を書いた看板が立ちます。シェンゲン協定の国どうしでは、ふだんは検問がなく、この看板が国境の目印になります。",
 te:"EU stars and the country's name in its own language. No routine checks within Schengen.",cc:["de","fr","at","pl"]},
{id:"plates",cat:"cmp",ja:"道路番号の札（国ごとの比較）",en:"Road number plates compared",svg:ROW([plate('E 40',GREEN,'#fff'),plate('A 7',BLUE,'#fff'),plate('B 1',YEL,BK),plate('A 6',RED,'#fff'),plate('M 1',BLUE,'#fff'),plate('A 1',GREEN,YEL)],36),
 tx:"上から、欧州自動車道E40（緑）、ドイツのアウトバーンA7（青）と連邦道路B1（黄）、フランスのオートルートA6（赤）、イギリスの高速道路M1（青）と主要道路A1（緑地に黄色の数字）です。同じ「A1」でも国によって色も道路の種類も違います。イギリスではE番号は表示されません。",
 te:"E-road (green), German A (blue) and B (yellow), French A (red), British M (blue) and primary A (green with yellow). The UK does not sign E-roads.",cc:["de","fr","gb"]},
{id:"dircolor",cat:"cmp",ja:"案内標識の色（国ごとの比較）",en:"Direction sign colours compared",svg:ROW([panel('Hamburg',BLUE),panel('Bern',GREEN),panel('Lyon',BLUE),panel('Dijon',GREEN),panel('Leeds',BLUE)],36),
 tx:"高速道路の案内標識は、ドイツは青（1段目）、スイスは緑（2段目）。フランスは高速道路が青（3段目）で、一般の主要道路が緑（4段目）と、スイスとは逆です。イギリスは高速道路が青（5段目）で、主要道路は緑です。",
 te:"Germany blue, Switzerland green; France: motorways blue, main roads green; UK: motorways blue, primary routes green.",cc:["de","ch","fr","gb"]}
];
})();
