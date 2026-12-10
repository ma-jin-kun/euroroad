// 道路のことば集（語学学習用）。標識、休憩所、ガソリンスタンドなどで目にする単語
// 言語の順番は WORD_LANGS と同じ。"—" はその言語ではふつう使わない（その制度がないなど）
// kana: ドイツ語|フランス語|イタリア語|スペイン語の読み方の目安（カタカナは近い音で、正確な発音ではない）
window.WORD_LANGS=[
["de","ドイツ語","German",["de","at","ch"]],["fr","フランス語","French",["fr","be","ch","lu"]],["it","イタリア語","Italian",["it","ch"]],["es","スペイン語","Spanish",["es"]],
["pt","ポルトガル語","Portuguese",["pt"]],["nl","オランダ語","Dutch",["nl","be"]],["pl","ポーランド語","Polish",["pl"]],["cs","チェコ語","Czech",["cz"]],
["sv","スウェーデン語","Swedish",["se"]],["hu","ハンガリー語","Hungarian",["hu"]],["ro","ルーマニア語","Romanian",["ro"]],["el","ギリシャ語","Greek",["gr"]],
["tr","トルコ語","Turkish",["tr"]],["hr","クロアチア語","Croatian",["hr"]]];
window.WORD_GROUPS={road:["道路と案内","Roads & directions"],stop:["休憩所とお店","Stops & shops"],warn:["注意と規制","Warnings & rules"],border:["国境とお金","Borders & money"],place:["方角と場所","Directions & places"]};
// [id, グループ, 日本語, 英語, de, fr, it, es, pt, nl, pl, cs, sv, hu, ro, el, tr, hr, カナ（de|fr|it|es）, メモ]
window.WORDS=[
["exit","road","出口","Exit","Ausfahrt","Sortie","Uscita","Salida","Saída","Afrit","Zjazd","Výjezd","Avfart","Kijárat","Ieșire","Έξοδος (Éxodos)","Çıkış","Izlaz","アウスファールト|ソルティ|ウシータ|サリーダ","ドイツ語の Ausfahrt を街の名前とまちがえる人が多い、有名な単語です。"],
["motorway","road","高速道路","Motorway","Autobahn","Autoroute","Autostrada","Autopista / Autovía","Autoestrada","Snelweg","Autostrada","Dálnice","Motorväg","Autópálya","Autostradă","Αυτοκινητόδρομος (Aftokinitódromos)","Otoyol","Autocesta","アウトバーン|オトルート|アウトストラーダ|アウトピスタ","スペインでは、有料のものをアウトピスタ、無料のものをアウトビアと呼び分けます。"],
["toll","road","料金所・通行料","Toll","Maut","Péage","Pedaggio","Peaje","Portagem","Tol","Punkt poboru opłat","Mýto","Vägtull","Útdíj","Peaj","Διόδια (Diódia)","Gişe","Naplata cestarine","マウト|ペアージュ|ペダッジョ|ペアヘ",""],
["vignette","road","通行券（ビニエット）","Vignette","Vignette","Vignette","—","—","—","—","—","Dálniční známka","—","Matrica","Rovinietă","—","—","—","ヴィニェッテ|ヴィニェット||","期間を決めて買う高速道路の利用証です。オーストリア、スイス、チェコ、ハンガリー、ルーマニアのほか、スロベニア（Vinjeta）、スロバキア、ブルガリアなどでも使われています。"],
["detour","road","迂回路","Diversion","Umleitung","Déviation","Deviazione","Desvío","Desvio","Omleiding","Objazd","Objížďka","Omledning","Terelőút","Ocolire","Παράκαμψη (Parákampsi)","—","Obilazak","ウムライトゥング|デヴィアシオン|デヴィアツィオーネ|デスビオ",""],
["oneway","road","一方通行","One way","Einbahnstraße","Sens unique","Senso unico","Sentido único","Sentido único","Eenrichtingsverkeer","Droga jednokierunkowa","Jednosměrný provoz","Enkelriktat","Egyirányú","Sens unic","Μονόδρομος (Monódromos)","Tek yön","Jednosmjerna ulica","アインバーンシュトラーセ|サンス・ユニック|センソ・ウーニコ|センティード・ウニコ",""],
["closed","road","通行止め","Road closed","Gesperrt","Route barrée","Strada chiusa","Carretera cortada","Estrada cortada","Afgesloten","Droga zamknięta","Uzavřeno","Avstängd","Lezárva","Drum închis","Κλειστός δρόμος (Kleistós drómos)","Yol kapalı","Cesta zatvorena","ゲシュペルト|ルート・バレ|ストラーダ・キューザ|カレテーラ・コルターダ",""],
["rest","stop","休憩所・サービスエリア","Rest area / services","Rastplatz / Raststätte","Aire de repos / Aire de service","Area di servizio","Área de servicio","Área de serviço","Parkeerplaats / Verzorgingsplaats","MOP","Odpočívadlo","Rastplats","Pihenőhely","—","Σταθμός εξυπηρέτησης (Stathmós exypirétisis)","Dinlenme tesisi","Odmorište","ラストプラッツ／ラストシュテッテ|エール・ド・ルポ|アーレア・ディ・セルヴィツィオ|アレア・デ・セルビシオ","ドイツ語の Rastplatz はトイレと駐車場だけ、Raststätte はレストランやガソリンスタンドもある休憩所です。ポーランドの MOP は「旅行者サービス所」の略です。"],
["parking","stop","駐車場","Parking","Parkplatz","Parking","Parcheggio","Aparcamiento","Estacionamento","Parkeerplaats","Parking","Parkoviště","Parkering","Parkoló","Parcare","Στάθμευση (Státhmefsi)","Otopark","Parkiralište","パルクプラッツ|パルキング|パルケッジョ|アパルカミエント",""],
["fuel","stop","ガソリンスタンド","Fuel station","Tankstelle","Station-service","Distributore","Gasolinera","Posto de combustível","Tankstation","Stacja paliw","Čerpací stanice","Bensinstation","Benzinkút","Benzinărie","Πρατήριο καυσίμων (Pratírio kafsímon)","Benzin istasyonu","Benzinska postaja","タンクシュテレ|スタシオン・セルヴィス|ディストリブトーレ|ガソリネーラ",""],
["diesel","stop","軽油（ディーゼル）","Diesel","Diesel","Gazole","Gasolio","Gasóleo","Gasóleo","Diesel","Olej napędowy (ON)","Nafta","Diesel","Gázolaj","Motorină","Πετρέλαιο (Petréleo)","Motorin","Dizel","ディーゼル|ガゾル|ガゾーリオ|ガソレオ","トラックの燃料です。チェコ語の Nafta は石油ではなく軽油のことなので注意。"],
["toilet","stop","トイレ","Toilets","Toiletten / WC","Toilettes","Bagno / Servizi","Aseos","Casa de banho / WC","Toiletten","Toaleta / WC","WC / Toalety","Toalett","Mosdó / WC","Toaletă","Τουαλέτες (Toualétes)","Tuvalet / WC","WC / Zahod","トワレッテン|トワレット|バーニョ|アセオス","どの国でも「WC」と書けば、たいてい通じます。"],
["hotel","stop","ホテル","Hotel","Hotel","Hôtel","Albergo / Hotel","Hotel","Hotel","Hotel","Hotel","Hotel","Hotell","Szálloda","Hotel","Ξενοδοχείο (Xenodochío)","Otel","Hotel","ホテル|オテル|アルベルゴ|オテル","フランス語とスペイン語では、最初の H を発音しません。"],
["open","stop","営業中・閉店","Open / Closed","Geöffnet / Geschlossen","Ouvert / Fermé","Aperto / Chiuso","Abierto / Cerrado","Aberto / Fechado","Open / Gesloten","Otwarte / Zamknięte","Otevřeno / Zavřeno","Öppet / Stängt","Nyitva / Zárva","Deschis / Închis","Ανοιχτό / Κλειστό (Anichtó / Kleistó)","Açık / Kapalı","Otvoreno / Zatvoreno","ゲエフネット／ゲシュロッセン|ウヴェール／フェルメ|アペルト／キューゾ|アビエルト／セラード",""],
["truck","warn","トラック（大型車）","Lorry / truck","Lkw","Poids lourds","Mezzi pesanti","Camiones","Pesados","Vrachtwagen","Ciężarówka","Nákladní vozidla","Lastbil","Tehergépkocsi","Camion","Φορτηγά (Fortigá)","Kamyon / Tır","Kamion","エルカーヴェー|ポワ・ルール|メッツィ・ペザンティ|カミオネス","ドイツ語の Lkw は Lastkraftwagen（貨物自動車）の略です。標識の補助板によく出てきます。"],
["works","warn","工事中","Roadworks","Baustelle","Travaux","Lavori in corso","Obras","Obras","Werk in uitvoering","Roboty drogowe","Práce na silnici","Vägarbete","Útépítés","Lucrări","Έργα (Érga)","Yol çalışması","Radovi na cesti","バウシュテレ|トラヴォー|ラヴォーリ・イン・コルソ|オブラス",""],
["jam","warn","渋滞","Traffic jam","Stau","Bouchon","Coda","Retención / Atasco","Fila","File","Korek","Kolona","Kö","Dugó","Ambuteiaj","Μποτιλιάρισμα (Botiliárisma)","Trafik sıkışıklığı","Gužva / Zastoj","シュタウ|ブション|コーダ|レテンシオン","フランス語の bouchon はもともと「（びんの）栓」という意味です。"],
["accident","warn","事故","Accident","Unfall","Accident","Incidente","Accidente","Acidente","Ongeval","Wypadek","Nehoda","Olycka","Baleset","Accident","Ατύχημα (Atýchima)","Kaza","Nesreća","ウンファル|アクシダン|インチデンテ|アクシデンテ",""],
["danger","warn","危険","Danger","Gefahr","Danger","Pericolo","Peligro","Perigo","Gevaar","Niebezpieczeństwo","Nebezpečí","Fara","Veszély","Pericol","Κίνδυνος (Kíndynos)","Tehlike","Opasnost","ゲファール|ダンジェ|ペリーコロ|ペリグロ",""],
["slow","warn","ゆっくり","Slow","Langsam","Ralentir","Rallentare","Despacio","Devagar","Langzaam","Zwolnij","Pomalu","Sakta","Lassan","Încet","Αργά (Argá)","Yavaş","Polako","ラングザーム|ラランティール|ラレンターレ|デスパシオ",""],
["ice","warn","路面凍結","Ice on road","Glatteis","Verglas","Ghiaccio","Hielo","Gelo","Gladheid","Gołoledź","Náledí","Halka","Síkosság","Polei","Πάγος (Págos)","Buzlanma","Poledica","グラットアイス|ヴェルグラ|ギャッチョ|イエロ",""],
["police","warn","警察","Police","Polizei","Police / Gendarmerie","Polizia","Policía","Polícia","Politie","Policja","Policie","Polis","Rendőrség","Poliția","Αστυνομία (Astynomía)","Polis / Jandarma","Policija","ポリツァイ|ポリス|ポリツィーア|ポリシーア","フランスやトルコでは、郊外の道路は軍に属する警察（ジャンダルムリ）が取り締まります。"],
["border","border","国境","Border","Grenze","Frontière","Confine","Frontera","Fronteira","Grens","Granica","Hranice","Gräns","Határ","Frontieră","Σύνορα (Sýnora)","Sınır","Granica","グレンツェ|フロンティエール|コンフィーネ|フロンテーラ",""],
["customs","border","税関","Customs","Zoll","Douane","Dogana","Aduana","Alfândega","Douane","Urząd celny","Celnice","Tull","Vám","Vamă","Τελωνείο (Telonío)","Gümrük","Carina","ツォル|ドゥアンヌ|ドガーナ|アドゥアナ","EUの外の国（スイス、イギリス、トルコなど）との国境では、トラックは税関で手続きをします。"],
["cash","border","現金・カード","Cash / Card","Bargeld / Karte","Espèces / Carte","Contanti / Carta","Efectivo / Tarjeta","Numerário / Cartão","Contant / Pin","Gotówka / Karta","Hotovost / Karta","Kontanter / Kort","Készpénz / Kártya","Numerar / Card","Μετρητά / Κάρτα (Metritá / Kárta)","Nakit / Kart","Gotovina / Kartica","バーゲルト／カルテ|エスペス／カルト|コンタンティ／カルタ|エフェクティーボ／タルヘタ","料金所の支払いレーンに書いてあります。オランダ語の Pin はカード払いのことです。"],
["left","place","左・右","Left / Right","Links / Rechts","Gauche / Droite","Sinistra / Destra","Izquierda / Derecha","Esquerda / Direita","Links / Rechts","Lewo / Prawo","Vlevo / Vpravo","Vänster / Höger","Bal / Jobb","Stânga / Dreapta","Αριστερά / Δεξιά (Aristerá / Dexiá)","Sol / Sağ","Lijevo / Desno","リンクス／レヒツ|ゴーシュ／ドロワット|シニストラ／デストラ|イスキエルダ／デレチャ",""],
["north","place","北・南","North / South","Nord / Süd","Nord / Sud","Nord / Sud","Norte / Sur","Norte / Sul","Noord / Zuid","Północ / Południe","Sever / Jih","Norr / Söder","Észak / Dél","Nord / Sud","Βορράς / Νότος (Vorrás / Nótos)","Kuzey / Güney","Sjever / Jug","ノルト／ズュート|ノール／シュッド|ノルド／スッド|ノルテ／スール","ドイツの環状道路などでは、方角で行き先を案内することがあります。"],
["centre","place","中心部","City centre","Zentrum","Centre-ville","Centro","Centro","Centro","Centrum","Centrum","Centrum","Centrum","Belváros","Centru","Κέντρο (Kéntro)","Merkez","Centar","ツェントルム|サントル・ヴィル|チェントロ|セントロ",""],
["airport","place","空港","Airport","Flughafen","Aéroport","Aeroporto","Aeropuerto","Aeroporto","Luchthaven","Lotnisko","Letiště","Flygplats","Repülőtér","Aeroport","Αεροδρόμιο (Aerodrómio)","Havalimanı","Zračna luka","フルークハーフェン|アエロポール|アエロポルト|アエロプエルト","クロアチア語の Zračna luka は「空の港」という意味です。"],
["port","place","港","Port","Hafen","Port","Porto","Puerto","Porto","Haven","Port","Přístav","Hamn","Kikötő","Port","Λιμάνι (Limáni)","Liman","Luka","ハーフェン|ポール|ポルト|プエルト",""],
["ferry","place","フェリー","Ferry","Fähre","Ferry / Bac","Traghetto","Ferry","Ferry","Veerboot","Prom","Trajekt","Färja","Komp","Feribot","Πλοίο (Ploío)","Feribot","Trajekt","フェーレ|フェリー|トラゲット|フェリー",""],
["hospital","place","病院","Hospital","Krankenhaus","Hôpital","Ospedale","Hospital","Hospital","Ziekenhuis","Szpital","Nemocnice","Sjukhus","Kórház","Spital","Νοσοκομείο (Nosokomío)","Hastane","Bolnica","クランケンハウス|オピタル|オスペダーレ|オスピタル","ドイツ語は「病人の家」、オランダ語の ziekenhuis も同じ意味の作りです。"]
];

// 英語（イギリス・アイルランドの標識で使われる言い方）。id → [単語, 読み方（カタカナ）, メモ]
// アメリカ英語との違いもメモに書く。"—" はその制度がないもの
window.WORD_EN={
exit:["Exit / Junction","エグジット／ジャンクション","イギリスの高速道路では、出口を Junction（ジャンクション）と呼び、J5 のように番号で案内します。日本語の「ジャンクション（高速道路どうしの分かれ道）」とは意味が違うので注意。"],
motorway:["Motorway","モーターウェイ","アメリカ英語では freeway や highway。イギリスの高速道路は青地の標識で、番号は M1、M6 のように M がつきます。"],
toll:["Toll","トール","イギリスの高速道路はほとんど無料ですが、M6 Toll などの有料区間や、有料の橋・トンネルがあります。"],
vignette:["—","","イギリスとアイルランドには、乗用車のビニエットの制度はありません。イギリスでは、大型トラック（12t以上）だけが HGV Levy（大型貨物車の道路利用税）を払います。"],
detour:["Diversion","ダイヴァージョン","アメリカ英語では detour（ディートゥア）。迂回路は黄色の地に黒の記号の標識で案内されます。"],
oneway:["One way","ワン・ウェイ",""],
closed:["Road closed","ロード・クローズド",""],
rest:["Services / Lay-by","サーヴィスィズ／レイバイ","Services は食堂やガソリンスタンドのある休憩所、Lay-by は道路わきの小さな駐車スペースです。アメリカ英語では rest area や rest stop。"],
parking:["Car park / Parking","カー・パーク／パーキング","アメリカ英語では parking lot。"],
fuel:["Petrol station / Filling station","ペトロル・ステーション／フィリング・ステーション","ガソリンは、イギリスでは petrol、アメリカでは gas（gasoline）。「ガソリンスタンド」は日本でできた言い方で、英語ではふつう使いません。"],
diesel:["Diesel","ディーゼル","イギリスのガソリンスタンドでは、軽油のノズルは黒、ガソリンのノズルは緑のことが多いです。"],
toilet:["Toilets","トイレッツ","アメリカ英語では restroom。"],
hotel:["Hotel","ホテル","英語では「テ」を強く読みます（ho-TEL）。"],
open:["Open / Closed","オープン／クローズド",""],
truck:["Lorry / HGV","ローリー／エイチ・ジー・ヴィー","イギリス英語では lorry、アメリカ英語では truck。標識や法律では HGV（heavy goods vehicle＝大型貨物車）とよく書かれます。"],
works:["Roadworks","ロードワークス","アメリカ英語では road work や construction。"],
jam:["Queue / Congestion","キュー／コンジェスチョン","高速道路の電光掲示板には Queue ahead（この先渋滞）と出ます。話し言葉では traffic jam も使います。"],
accident:["Accident","アクシデント","電光掲示板では Incident（事故などのできごと）と出ることも多いです。"],
danger:["Danger","デインジャー",""],
slow:["Slow","スロウ","路面に大きく SLOW と書かれていることがあります。"],
ice:["Ice / Risk of ice","アイス／リスク・オヴ・アイス","警告標識の下の補助板に Risk of ice（凍結のおそれ）と書かれます。"],
police:["Police","ポリース",""],
border:["Border","ボーダー","北アイルランド（イギリス）とアイルランドの国境には検問所がありません。速度の標識の単位がマイルからkmに変わることで、国境を越えたとわかります。"],
customs:["Customs","カスタムズ","ブレグジットのあと、イギリスとEUの間を行き来するトラックは、税関の手続きが必要になりました。"],
cash:["Cash / Card","キャッシュ／カード",""],
left:["Left / Right","レフト／ライト","イギリスとアイルランドは左側通行です。"],
north:["North / South","ノース／サウス","イギリスの案内標識では、M25 (N) のように、方角の頭文字をかっこに入れて書くことがあります。"],
centre:["City centre / Town centre","シティ・センター／タウン・センター","アメリカ英語では downtown。つづりも、イギリスは centre、アメリカは center です。"],
airport:["Airport","エアポート",""],
port:["Port / Docks","ポート／ドックス",""],
ferry:["Ferry","フェリー",""],
hospital:["Hospital","ホスピタル","病院の案内標識には、青い地に白い H の記号が使われます。"]
};
window.WORD_LANGS.unshift(["en","英語（イギリス）","English (UK)",["gb","ie"]]);
