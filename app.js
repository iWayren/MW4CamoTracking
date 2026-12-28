/* MW4 Arsenal directory and in-page navigation. Data is intentionally source-linked. */
const directoryTabs=['Silahlar','Operatörler','Haritalar','Meta','Perkler'];
let directorySection='Silahlar';
const directoryRows=[];
const addRow=(section,row)=>directoryRows.push({section,...row});
const artKey=name=>String(name).toLowerCase().replace(/[^a-z0-9]/g,'');
const weaponArtByKey={
 csg35:'https://api.mw4.gg/api/v2/media/v2/weapon/21f65ee7-e0e4-475b-9718-37f808dc856d/image.webp',
 ppsh41:'https://api.mw4.gg/api/v2/media/v2/weapon/92f45fc1-6068-435f-98ea-dd295bc4fb08/image.webp?v=20261023',
 vel46:'https://api.mw4.gg/api/v2/media/v2/weapon/0f56c8f5-16c8-4a04-90b8-8b2396b67399/image.webp?v=20261023',
 isonightshade:'https://api.mw4.gg/api/v2/media/v2/weapon/1afe405f-ae2b-4895-a85a-020d6debce7d/image.webp?v=20261023',
 type73:'https://api.mw4.gg/api/v2/media/v2/weapon/3effe622-b95c-4001-9cbb-c0f2e32840ac/image.webp?v=20261023',
 m4:'https://api.mw4.gg/api/v2/media/v2/weapon/w-m4/image.webp?v=20261023',
 cronenosprey:'https://api.mw4.gg/api/v2/media/v2/weapon/11aa369a-70df-4c62-bed1-44316ff70f25/image.webp',
 x58nyx:'https://api.mw4.gg/api/v2/media/v2/weapon/10641f69-b39d-4e01-85da-517b14f8bdc9/image.webp?v=20261023',
 han86:'https://api.mw4.gg/api/v2/media/v2/weapon/7eb61b16-06bf-4470-9a48-bb9c9e91665d/image.webp?v=20261023',
 axion:'https://api.mw4.gg/api/v2/media/v2/weapon/39b4d75e-aa84-4971-a7ba-6da7671c3942/image.webp?v=20261023',
 cronensquall:'https://api.mw4.gg/api/v2/media/v2/weapon/de4c3884-d98d-4713-b43b-98eae172c892/image.webp?v=20261023',
 wz55striga:'https://api.mw4.gg/api/v2/media/v2/weapon/24781b00-15f7-44a2-bb00-4c32d6e92b3d/image.webp?v=20261023',
 patriotxmr:'https://api.mw4.gg/api/v2/media/v2/weapon/30ce4cee-89d6-4e0a-aaef-0a5b93e69893/image.webp?v=20261023',
 kastov762:'https://api.mw4.gg/api/v2/media/v2/weapon/ed779646-6980-4849-af04-f6c0f5e7b1c7/image.webp?v=20261023',
 finnlmg:'https://api.mw4.gg/api/v2/media/v2/weapon/ea699e46-9110-4069-a818-10537b6da1f0/image.webp?v=20261023',
 apoc338:'https://api.mw4.gg/api/v2/media/v2/weapon/1ae8685d-9458-4665-b2e4-864357de1545/image.webp?v=20261023',
 oden:'https://api.mw4.gg/api/v2/media/v2/weapon/482a23bf-3215-4343-b560-fda6025a5a1d/image.webp?v=20261023',
 hyeonburst:'https://api.mw4.gg/api/v2/media/v2/weapon/18b35b77-66cc-4ee1-8945-8b0298588c68/image.webp?v=20261023',
 jak12:'https://api.mw4.gg/api/v2/media/v2/weapon/8614c8dd-2f57-41d4-ba97-04f556204b2f/image.webp',
 mar9:'https://api.mw4.gg/api/v2/media/v2/weapon/859297fd-0a79-48f1-8379-6becb48403c2/image.webp?v=20261023',
 kraitp68:'https://api.mw4.gg/api/v2/media/v2/weapon/db36c5ef-6ff8-49ec-b31f-dff2bc5937d0/image.webp?v=20261023',
 sang9mm:'https://cdn.azerpug.nl/cdn/CallOfDuty/ModernWarfare4/Pictures/Weapon/Sang%209mm.webp',
 '50gs':'https://api.mw4.gg/api/v2/media/v2/weapon/e6daa768-f0ae-44a1-9240-5ab2c5407697/image.webp?v=20261023',
 rezi12:'https://api.mw4.gg/api/v2/media/v2/weapon/ea2fa5d5-af16-4fb3-899f-91e795c9fb9b/image.webp?v=20261023',
 mojave357:'https://api.mw4.gg/api/v2/media/v2/weapon/f4deee2c-459e-4265-973b-3455ff46b7df/image.webp?v=20261023',
 signal50:'https://api.mw4.gg/api/v2/media/v2/weapon/20f45bee-91cf-4974-a329-40fb77b84ecf/image.webp?v=20261023',
 warlord:'https://api.mw4.gg/api/v2/media/v2/weapon/9de8a28e-2683-4c10-a477-cf8b82e59471/image.webp?v=20261023',
 oris86:'https://api.mw4.gg/api/v2/media/v2/weapon/329f312c-396c-4095-a864-696d147fe2ae/image.webp?v=20261023',
 mosinnagant:'https://api.mw4.gg/api/v2/media/v2/weapon/5604e2b7-0da3-4ca2-bec5-292b58131641/image.webp?v=20261023',
 pm40anvil:'https://api.mw4.gg/api/v2/media/v2/weapon/bf612e6e-e6cb-4c11-a076-14c838cddbdb/image.webp?v=20261023',
 kg7vulcan:'https://api.mw4.gg/api/v2/media/v2/weapon/e432da71-b9a8-4775-aa42-acfc42c9251c/image.webp?v=20261023',
 astaroth57:'https://api.mw4.gg/api/v2/media/v2/weapon/48c8903d-f041-4e0c-a240-18f85760c573/image.webp?v=20261023',
 rpg8:'https://api.mw4.gg/api/v2/media/v2/weapon/6e446bbb-3526-4fda-bfbd-36fad95d3da2/image.webp?v=20261023',
 jokr:'https://api.mw4.gg/api/v2/media/v2/weapon/3b29c8f4-951a-41e2-b314-7f2a6d82e2f3/image.webp?v=20261023',
 pila:'https://api.mw4.gg/api/v2/media/v2/weapon/52a79d8b-acfa-489b-a79f-7825402d02f8/image.webp?v=20261023',
 fsscarbonedge1095:'https://api.mw4.gg/api/v2/media/v2/weapon/w-combat-knife/image.webp?v=20261023',
 zlrtalonhawk:'https://api.mw4.gg/api/v2/media/v2/weapon/e1f4548a-068e-4acb-9acf-cfcf253318cd/image.webp'
};

weapons.forEach(w=>addRow('Silahlar',{name:w.name,kind:'weapon',weaponId:w.id,image:weaponArtByKey[artKey(w.name)]||'',role:w.cls,detail:`${w.cls} · ${typeof w.unlock==='number'?'Oyuncu seviyesi '+w.unlock:w.unlock} · seviye seviye camo takibi`,tag:w.season?'Sezon 01':'Oyuncu seviyesi'}));

const operatorRows=[
['Army SF Airborne','milsim-us-sf','Açık · hemen kullanılabilir','South Korean Quick Reaction Force'],
['Blackwell','blackwell','MP · 10 kez ölmeden 3 operatör öldür','JSOF'],
['Blix','blix','Vault Edition','South Korean Quick Reaction Force'],
['CDL Female','cdl-female','Store · CDL Launch Pack 2027','CDL'],
['CDL Male','cdl-male','Store · CDL Launch Pack 2027','CDL'],
['Cho','cho','Campaign · “Mayhem” görevini bitir','South Korean Quick Reaction Force'],
['Coffey','coffey','DMZ · oyuncu seviyesi 9','JSOF'],
['COM FST','com-fst','Vault Edition','South Korean Quick Reaction Force'],
['CTSFO','ctsfo','Açık · hemen kullanılabilir','South Korean Quick Reaction Force'],
['Dallas','dallas','Campaign · “Hired Gun” görevini bitir','Shadow Company'],
['Dunn','dunn','Campaign · “Counter Attack” görevini bitir','JSOF'],
['Ghost','ghost','Vault Edition','South Korean Quick Reaction Force'],
['Hector','hector','DMZ · oyuncu seviyesi 19','Valeria’s Strike Cell'],
['Hunter Killer','hunter-killer','Digital Standard veya Vault ön siparişi','South Korean Quick Reaction Force'],
['Infected','infected','Halloween güncellemesiyle ilişkili olduğu tahmin ediliyor; resmî şart teyitsiz','—'],
['Izzy','izzy','Açılma verisi yayımlanmamış','—'],
['Jae','jae','MP · 50 hipfire operatör öldür','South Korean Quick Reaction Force'],
['Ju Kwon','ju-kwon','Şart sınıflandırılmış','South Korean Quick Reaction Force'],
['Kal','kal','Campaign · “Defection” görevini bitir','South Korean Quick Reaction Force'],
['Klaus','klaus','Season 1 Reloaded Premium Event Pass','—'],
['Krampus','krampus','Açılma verisi yayımlanmamış','—'],
['KSK Amphibious','ksk-amphibious','Vault Edition','South Korean Quick Reaction Force'],
['Kyle','kyle','Call of Duty Endowment Valor Pack','South Korean Quick Reaction Force'],
['Luca','luca','Campaign · “Traffic” görevini bitir','Valeria’s Strike Cell'],
['MILSIM KSK Arctic','milsim-ksk-arctic','Açık · hemen kullanılabilir','South Korean Quick Reaction Force'],
['Min-Hee','min-hee','Açık · hemen kullanılabilir','South Korean Quick Reaction Force'],
['Ohji','ohji','Campaign · “Assassins” görevini bitir','Valeria’s Strike Cell'],
['Park','park','Campaign · “Decapitation” görevini bitir','South Korean Quick Reaction Force'],
['Price','price','Vault Edition','South Korean Quick Reaction Force'],
['Reece','reece','DMZ · oyuncu seviyesi 4','Shadow Company'],
['SAS','sas','Vault Edition','South Korean Quick Reaction Force'],
['Simone','simone','DMZ · oyuncu seviyesi 15','Shadow Company'],
['South Korean Special Forces','south-korean-special-forces','Vault Edition','South Korean Quick Reaction Force'],
['UCTF','uctf','Açık · hemen kullanılabilir','South Korean Quick Reaction Force'],
['Valen','valen','MP · 20 longshot operatör öldür','Valeria’s Strike Cell'],
['Valeria','valeria','Vault Edition','Valeria’s Strike Cell'],
['Velikan','velikan','MP · 15 double kill veya üstü','Shadow Company'],
['West','west','Campaign · “Losing Ground” görevini bitir','JSOF'],
['Xero','xero','Season 1 Blackcell Battle Pass satın al','—'],
['Zimo','zimo','MP · 50 kafa vuruşu operatör öldür','South Korean Quick Reaction Force']
];
const operatorSource='https://www.callofduty.com/blog/2026/10/call-of-duty-modern-warfare-4-launch-multiplayer-operators-weapons-equipment-create-a-class';
const perkSource='https://www.callofduty.com/patchnotes/2026/11/call-of-duty-modern-warfare-4-season-1-patch-notes';
const operatorArt={
 'COM FST':{slug:'milsim-fr-army-sniper',file:'bioImage.webp?v=1792430497236',profile:'com-sft'},
 'Infected':{slug:'infected',file:'fullBody.webp?v=1793973781633'},
 'Klaus':{slug:'niklaus',file:'card.webp?v=1796235108110',profile:'niklaus'},
 'KSK Amphibious':{slug:'milsim-ksk-amphibious',file:'bioImage.webp?v=1792430497236'},
 'Min-Hee':{slug:'minhee',file:'bioImage.webp?v=1794487964852',profile:'minhee'},
 'South Korean Special Forces':{slug:'milsim-sk-sf',file:'bioImage.webp?v=1792430497236'},
 'Valen':{slug:'yara',file:'bioImage.webp?v=1792430497236'},
 'Xero':{slug:'xero',file:'fullBody.webp?v=1793993134092'},
 'Price':{image:'https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/mw4/common/vault-edition/MW4LP_VE_Mobile_HAPrice.webp'}
};
operatorRows.forEach(([name,slug,unlock,faction])=>{const art=operatorArt[name],profileSlug=art?.profile||slug,image=art?.image||`https://api.mw4.gg/api/v2/media/v2/operator/op-${art?.slug||slug}/${art?.file||(slug.startsWith('cdl-')?'fullBody.webp':'bioImage.webp')}`;addRow('Operatörler',{name,slug,unlock,faction,kind:'operator',role:faction,detail:unlock,tag:'Operator',profile:`https://mw4.gg/operators/${profileSlug}/`,image});});

const mapSource='https://www.callofduty.com/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-maps-modes';
const mapGuide=(slug)=>`https://www.callofduty.com/guides/modernwarfare4/multiplayer-maps/launch/${slug}`;
const mapAsset=(n)=>`https://imgs.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/mw4/rfl-maps-modes/MW4-RFLMAPSMODES-${String(n).padStart(3,'0')}.webp`;
const routeSketch=name=>{
 const stair=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 380"><rect width="720" height="380" fill="#11171a"/><path d="M0 52H720M0 96H720M0 140H720M0 184H720M0 228H720M0 272H720M0 316H720" stroke="#ffffff0a"/><path d="M55 105H665V285H55Z" fill="#182125" stroke="#b5bec0" stroke-width="3"/><path d="M55 194H665M270 105V285M460 105V285" stroke="#899497" stroke-width="7"/><rect x="275" y="114" width="180" height="70" rx="4" fill="#252f32" stroke="#d5b54d" stroke-width="3"/><path d="M310 166l34-38 32 38 32-38 31 38" fill="none" stroke="#d5b54d" stroke-width="4"/><rect x="76" y="118" width="150" height="58" fill="#20282b" stroke="#657174"/><rect x="500" y="118" width="140" height="58" fill="#20282b" stroke="#657174"/><rect x="76" y="210" width="150" height="58" fill="#20282b" stroke="#657174"/><rect x="500" y="210" width="140" height="58" fill="#20282b" stroke="#657174"/><path d="M116 194h78m-78 0 0-24m78 24v24m306-24h85m-85 0v-24m85 24v24" stroke="#d5b54d" stroke-width="4" stroke-dasharray="7 7"/><text x="360" y="35" fill="#f3f3ee" font-family="Arial" font-size="19" font-weight="700" text-anchor="middle">STAIRWAY · TEMSİLİ ROTA KROKİSİ</text><text x="350" y="160" fill="#f3f3ee" font-family="Arial" font-size="12" text-anchor="middle">MERDİVEN / MERKEZ</text><text x="150" y="148" fill="#aeb8ba" font-family="Arial" font-size="12" text-anchor="middle">BATI ODASI</text><text x="570" y="148" fill="#aeb8ba" font-family="Arial" font-size="12" text-anchor="middle">DOĞU ODASI</text><text x="150" y="241" fill="#aeb8ba" font-family="Arial" font-size="12" text-anchor="middle">ALT GEÇİŞ</text><text x="570" y="241" fill="#aeb8ba" font-family="Arial" font-size="12" text-anchor="middle">YAN ROTA</text><text x="360" y="350" fill="#d5b54d" font-family="Arial" font-size="12" text-anchor="middle">Şematik rehber · oyun içi kesin layout değildir</text></svg>`;
 const hallway=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 380"><rect width="720" height="380" fill="#11171a"/><path d="M0 52H720M0 96H720M0 140H720M0 184H720M0 228H720M0 272H720M0 316H720" stroke="#ffffff0a"/><path d="M65 126H655V252H65Z" fill="#182125" stroke="#b5bec0" stroke-width="3"/><path d="M65 189H655" stroke="#d5b54d" stroke-width="9"/><path d="M245 126v63m225-63v63m-225 0v63m225-63v63" stroke="#879396" stroke-width="5"/><rect x="85" y="145" width="130" height="33" rx="3" fill="#232d30" stroke="#596568"/><rect x="505" y="145" width="130" height="33" rx="3" fill="#232d30" stroke="#596568"/><rect x="85" y="200" width="130" height="33" rx="3" fill="#232d30" stroke="#596568"/><rect x="505" y="200" width="130" height="33" rx="3" fill="#232d30" stroke="#596568"/><path d="M130 189H590" stroke="#d5b54d" stroke-width="4" stroke-dasharray="8 8"/><path d="M350 190v-46m0 46v46" stroke="#d5b54d" stroke-width="4"/><circle cx="350" cy="190" r="11" fill="#d5b54d"/><text x="360" y="35" fill="#f3f3ee" font-family="Arial" font-size="19" font-weight="700" text-anchor="middle">HALLWAY · TEMSİLİ ROTA KROKİSİ</text><text x="350" y="112" fill="#aeb8ba" font-family="Arial" font-size="12" text-anchor="middle">KUZEY BAŞLANGICI</text><text x="350" y="286" fill="#aeb8ba" font-family="Arial" font-size="12" text-anchor="middle">GÜNEY BAŞLANGICI</text><text x="150" y="167" fill="#aeb8ba" font-family="Arial" font-size="11" text-anchor="middle">YAN ODA</text><text x="570" y="167" fill="#aeb8ba" font-family="Arial" font-size="11" text-anchor="middle">YAN ODA</text><text x="150" y="221" fill="#aeb8ba" font-family="Arial" font-size="11" text-anchor="middle">YAN ODA</text><text x="570" y="221" fill="#aeb8ba" font-family="Arial" font-size="11" text-anchor="middle">YAN ODA</text><text x="360" y="350" fill="#d5b54d" font-family="Arial" font-size="12" text-anchor="middle">Şematik rehber · oyun içi kesin layout değildir</text></svg>`;
 return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(name==='Stairway'?stair:hallway)}`;
};
const mapImage=(name,asset)=>asset?mapAsset(asset):name==='Ministry'?'https://imgs.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/mw4/s1-reloaded-announcement/MW4-S1RELOADED-ANNOUNCEMENT-002.webp':name==='Overflow'?'https://imgs.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/mw4/s1-reloaded-announcement/MW4-S1RELOADED-ANNOUNCEMENT-004.webp':routeSketch(name);
const mapRows=[
['Cachette','6v6','Fransız tren terminali kenarındaki gizli cephanelik; şarap deposu, tamirhane ve konteyner çevresi.','Uzak atış','Tren sahası tarafındaki dış hattın gerisinde siper alıp uzun görüşü tut; hipfire için depo ve garaj kapılarına yaklaş.','cachette',1],
['Coal','6v6','Eski bir kömür tesisinin maden, işleme alanları ve yüksek kotlu rotaları.','Longshot','Maden çevresindeki açık endüstri hattından uzak hedefleri dene; dış çevre yolunu kullanarak arkadan yaklaş.','coal',2],
['Lithium','6v6','Sierra eteklerindeki lityum işleme rafinerisi ve çevre servis alanları.','Longshot','Rafinerinin dış servis hattından uzak mesafeli nişan al; iç işlem odalarının kapılarına girerek hipfire görevine geç.','lithium',3],
['Lotus','6v6','Güney Kore kıyısındaki balıkçı köyü; pazar, pansiyon, kayıkhane, bahçeler ve ev blokları.','Point blank / arkadan','Kayıkhane ve pazar girişleri yakın mesafe için elverişli; kıyı ve bahçe geçişinden arkaya dolaş.','lotus',4],
['Mumbai','6v6','Sıkışık konut bölgesindeki Viktorya dönemi pazarı; yerleşimi kesen tren hattı.','Arkadan öldürme','Pazarın çevresindeki yan sokaklardan tren hattına paralel dolaşıp ana geçide arkadan çık.','mumbai',5],
['Munition','6v6','Komuta tesisi; cephanelik, hangarlar, gözetleme odaları, skybridge, vinç ve su kulesi.','Longshot','Hangar ile depo arasında uzun görüşü ara; skybridge çevresinden geçiş yapan rakibe arkadan yaklaş.','munition',6],
['Nautical','6v6','Çatışma bölgesinden ayrılan hasarlı Güney Kore feribotu; güverte ve dar iç bölümler.','Point blank / hipfire','Güverte kapıları ve iç geçitlerde yakın mesafe çatışması ara; gemi boyunca açık hatta longshot dene.','nautical',7],
['Reactor U92','6v6','Güney Kore reaktör kompleksi; kavisli komuta odası ve containment pool çevresi.','Hipfire / point blank','Komuta odasının girişleri ve havuz çevresi dar çatışma rotaları; kapı eşiğinde hipfire dene.','reactor-u92',8],
['Rooftops','6v6','New York’taki Hotel Times West çatısı; sera, HVAC platformları, boiler room, patio ve skylight.','Longshot','Sera ile HVAC platformları arasında uzak görüşü tut; laundry ve boiler tarafındaki geçişleri arkadan öldürme için kullan.','rooftops',9],
['Sentry','6v6','Rus askeri üssü; garaj, jeneratör, trafo ve merkez komuta alanı.','Longshot','Merkez komuta yönündeki dış servis hattında mesafeyi aç; garaj ve trafo arasında yan rota ile arkaya geç.','sentry',10],
['Silkworm','6v6','Güney Kore alışveriş bölgesi; çevre apartman sokakları, market, oyun salonu ve metro girişi.','Arkadan / point blank','Apartman çevresi ara sokaklardan merkezdeki market veya metroya arkadan gir; dükkân içi hipfire için kısa mesafe sağlar.','silkworm',11],
['Transit 213','6v6','Batı Hindistan’da terk edilmiş otobüslerle dolu park alanı; tamirci, benzinlik ve yüksek yapılar.','Hipfire / point blank','Otobüslerin arasındaki kısa koridorlardan yaklaş; tamirhane kapısında yakın mesafe ve hipfire kill kovala.','transit-213',12],
['Shipment','6v6','Rus limanında su ve beton bloklar arasında sıkışık konteyner sahası.','Hipfire / point blank','Merkezdeki konteyner geçişlerinde yakın teması bekle; kısa rotayı hipfire ve point blank için kullan.','shipment',13],
['Imjin Farmland','32v32 Ground War','Hajin kırsalı; açık tarlalar, su yolları, çiftlikler, değirmen, yol ve tren hattı.','Longshot','Tarladaki açık arazi ve ray hattı uzun mesafe için; siperden çıkıp tek görüş çizgisini tut.','imjin-farmland',14],
['Wolves Stadium','32v32 Ground War','Stadyum çevresinde çok katlı binalar, transit hatları, tüneller, çatılar ve yamaçlar.','Longshot / arkadan','Çatı ve yamaç görüşünden mesafe aç; tünel ve transit geçişlerini rakibin arkasına çıkmak için dene.','wolves-stadium',15],
['Forest','32v32 Ground War','Ormanlık yamaç; sokaklar, arazi yolları, tren hattı, gözetleme kulesi, benzinlik ve kışla.','Longshot','Gözetleme kulesi ve açık yol yaklaşımında mesafe aç; ağaç hattını kullanarak arkadan dolaş.','forest',16],
['Cafe','2v2 Gunfight','Paris avlusu; tiyatro, dergi büfesi, orta çeşme ve heykel.','Longshot','Dış çevredeki seyrek siperli uzun görüşü kullan; çeşme arkasından yaklaşarak yakın mesafeye dön.','cafe',17],
['Library','2v2 Gunfight','Ahşap panelli kütüphane; kitap rafları, merkez koridoru ve üst geçit.','Point blank','Raf araları ve merkez koridor yakın temas için; merdiven üstü ve walkway tarafında rakibi bekle.','library',18],
['NYC','2v2 Gunfight','Karlı şehir gecesi; merkez sahne, stantlar ve farklı yüksekliklerde görüş noktaları.','Arkadan öldürme','Sahne çevresindeki ekipman ve stantların arasından dolan; karşı tarafın arkasına kısa flank yap.','nyc',19],
['Smuggler','2v2 Gunfight','Vagonların çevresindeki tren sahası; vagon çatısı, merdivenler ve iki depo.','Longshot / point blank','Vagon çatısından uzun görüş, depoların içine girince point blank; iki alan arasındaki yan rota arkadan kill sağlar.','smuggler',20],
['Kill Block','3v3 / 10v10 Gunfight','Her round düzeni değişen modüler atış tesisi; 500’den fazla yerleşim olasılığı.','Değişken','Round başında görüş hattını yeniden kontrol et; açık düzende longshot, sıkışık düzende hipfire / point blank seç.','kill-block',21],
['Ministry','6v6 · Season 1 Reloaded','Paris zirvesindeki hasarlı elçilik ve avlu. Araçlar, heykel, çeşme, lobi, ofis ve basın odası.','Longshot / point blank','Longshot için araçlar, heykel ve çeşme çevresindeki perimeter hattı; point blank için Main Lobby, Office ve Press Room girişleri.','ministry',null],
['Overflow','6v6 · Season 1 Reloaded','Güney Kore roket fabrikası ve tarla; depo iki katlı, dışarıda tanklar ve kulübe çatısı.','Longshot','Shack çatısı ve park etmiş tankların üstündeki görüşleri kullan; Warehouse içi iki katında yakın mesafe dene.','overflow',null],
['Stairway','6v6 · sınırlı süreli','Season 1 Reloaded kış etkinliğinde gelen küçük, dar alanlı harita.','Point blank / hipfire','Merdiven çevresindeki kısa açılarda hipfire ve point blank çalış; uzun namlu görüşü yerine kapı girişine odaklan.','stairway',null],
['Hallway','6v6 · sınırlı süreli','Season 1 Reloaded kış etkinliğinde gelen kompakt koridor haritası.','Point blank / hipfire','Koridor birleşimlerinde kısa mesafe tut; köşe dönüşüne ateş ederek hipfire, yakın yaklaşımda point blank dene.','hallway',null]
];
const s1Source='https://www.callofduty.com/blog/2026/12/call-of-duty-modern-warfare-4-warzone-season-1-reloaded-announcement';
mapRows.forEach(([name,mode,description,tipTitle,tip,slug,asset])=>addRow('Haritalar',{name,kind:'map',role:mode,mode,description,tipTitle,tip,guide:asset&&asset<=12?mapGuide(slug):name==='Ministry'||name==='Overflow'||name==='Stairway'||name==='Hallway'?s1Source:mapSource,image:mapImage(name,asset),schematic:name==='Stairway'||name==='Hallway',tag:mode.includes('Season')||mode.includes('sınırlı')?'Sezon':'Tac Map'}));

const metaWzRows=[
['AXION','#1 Long Range · #1 Sniper Support','Taarruz Tüfeği','S'],['CSG-35','#1 Close Range','SMG','S'],['HAN 86','#2 Long Range','Taarruz Tüfeği','S'],['PPSH-41','#2 Close Range','SMG','S'],['MOSIN-NAGANT','#1 Sniper','Nişancı Tüfeği','S'],['KG-7 VULCAN','#2 Sniper','Keskin Nişancı','S'],
['CRONEN OSPREY','#3 Long Range','Taarruz Tüfeği','A'],['WZ.55 STRIGA','#3 Close Range','SMG','A'],['KASTOV 762','#4 Long Range','Taarruz Tüfeği','A'],['ISO NIGHTSHADE','#4 Close Range','SMG','A'],['M4','#5 Long Range','Taarruz Tüfeği','A'],['JAK 12','#5 Close Range','Pompalı','A'],['VEL 46','#6 Close Range','SMG','A'],['PATRIOT XMR','#6 Long Range','Taarruz Tüfeği','A'],['X-58 NYX','#7 Close Range','SMG','A'],['ASTAROTH .57','#3 Sniper','Keskin Nişancı','A'],['HYEON BURST','#7 Long Range','Taarruz Tüfeği','A'],['CRONEN SQUALL','#8 Long Range','Taarruz Tüfeği','A'],['FINN LMG','#9 Long Range','Hafif Makineli','A'],['APOC-338','#10 Long Range','Hafif Makineli','A'],['ODEN','#11 Long Range','Taarruz Tüfeği','A'],['TYPE 73','#12 Long Range','Hafif Makineli','A'],['KRAIT P68','#8 Close Range','Tabanca','A'],['REZI 12','#9 Close Range','Pompalı','A'],['ORIS 8.6','#13 Long Range','Nişancı Tüfeği','A'],['MAR-9','#14 Long Range','Nişancı Tüfeği','A'],['SIGNAL 50','#4 Sniper','Keskin Nişancı','A'],['WARLORD','#10 Close Range','Pompalı','A']
];
const metaModes={WZ:{label:'Warzone',source:'https://wzstats.gg/',updated:'WZStats Warzone Meta · 28 Ara 2026',tiers:metaWzRows.map(([name,rank,role,tier])=>[name,tier,rank,role])},MP:{label:'Multiplayer',source:'https://games.gg/call-of-duty-modern-warfare-4/guides/best-mw4-multiplayer-weapons-tier-list/',updated:'Sezon 1 Reloaded · 24 Ara 2026',tiers:[
 ['Axion','S'],['Cronen Osprey','S'],['Hyeon Burst','S'],['VEL 46','S'],['KG-7 Vulcan','S'],
 ['M4','A'],['ISO Nightshade','A'],['Kastov 762','A'],['Patriot XMR','A'],['Cronen Squall','A'],['Han 86','A'],['Type 73','A'],['Wz.55 Striga','A'],['PPSh-41','A'],['X-58 Nyx','A'],['JAK 12','A'],['Mosin-Nagant','A'],['Signal 50','A'],
 ['CSG-35','B'],['Oden','B'],['Oris 8.6','B'],['MAR-9','B'],['FiNN LMG','B'],['Rezi 12','B'],['Astaroth .57','C'],['Warlord','C'],['APOC-338','C']
 ]},DMZ:{label:'DMZ',source:'https://wzstats.gg/mw4/dmz',updated:'WZStats · 28 Ara 2026',tiers:[
 ['Han 86','S'],['Cronen Osprey','S'],['M4','S'],['ISO Nightshade','S'],['Kastov 762','S'],['FiNN LMG','S'],
 ['PPSh-41','A'],['Hyeon Burst','A'],['Rezi 12','A'],['X-58 Nyx','A'],['VEL 46','A'],['Axion','A'],['Type 73','A'],['CSG-35','A'],['MAR-9','A'],['Signal 50','A'],['KG-7 Vulcan','A'],['Wz.55 Striga','A'],['Astaroth .57','A'],
 ['Patriot XMR','B'],['APOC-338','B'],['Mosin-Nagant','B'],['Oris 8.6','B'],['Cronen Squall','B'],['Oden','B'],['Warlord','B'],
 ['Krait P68','C'],['.50 GS','C'],['Mojave .357','C'],['Sang 9mm','C'],
 ['PILA','D'],['RPG-8','D'],['JOKR','D'],['PM-40 Anvil','D'],['FSS Carbon Edge 1095','D'],['JAK 12','D'],['ZLR Talonhawk','D']
 ]}};
Object.entries(metaModes).forEach(([mode,data])=>data.tiers.forEach(([name,tier,rank,role])=>{
 const weapon=weapons.find(item=>artKey(item.name)===artKey(name));
 if(!weapon)return;
 addRow('Meta',{name,kind:'meta',mode,role:role||weapon.cls,rank:rank||`${tier} Tier`,tier,detail:`${data.label} · ${rank||tier+' Tier'} · ${data.updated}`,tag:rank?.match?.(/#(\d+)/)?.[0]||tier,image:weaponArtByKey[artKey(name)]||'',source:data.source});
}));
let metaMode='WZ';

const perkRows=[
 ['Quick Fix','Perk 1',4,'Kill veya hedef ele geçirme/tutma sonrası can yenilenmesini başlatır.'],
 ['Overkill','Perk 1',4,'İki ana silah taşımanı sağlar.'],
 ['High Alert','Perk 1',8,'Görüş alanının dışındaki düşman seni fark ettiğinde görsel uyarı verir.'],
 ['Ghost','Perk 1',24,'Düşman çağrıları, UAV, Portable Radar ve Heartbeat sensöründe görünmeni engeller.'],
 ['Resupply','Perk 1',31,'Ekipmanın zamanla yenilenir; taşıma kapasiten ve Field Upgrade yenilenme hızın artar.'],
 ['Kill Chain','Perk 1',48,'Killstreak öldürmeleri sonraki killstreak puanının yarısını kazandırır.'],
 ['Hardline','Perk 2',4,'Killstreak maliyetini 1 azaltır.'],
 ['Blood Rush','Perk 2',4,'Tactical Sprint patlaması sağlar; öldürmeler stamina yeniler.'],
 ['Bomb Squad','Perk 2',16,'Killstreak dışı patlayıcı hasarını azaltır, canlı el bombasının fitilini sıfırlar ve Knockdown’a bağışıklık verir.'],
 ['Fast Hands','Perk 2',20,'Şarjör değiştirme, ekipman kullanma ve silah değiştirme hızını artırır.'],
 ['Ninja','Perk 2',30,'Ayak seslerini ve düşmanların duyabileceği mesafeyi azaltır.'],
 ['Birdseye','Perk 2',40,'Minimap’i uzaklaştırır; UAV/Radar düşmanların baktığı yönü de gösterir.'],
 ['Lethal Reach','Perk 3',4,'Ekipmanı daha uzağa ve görünür yörüngeyle fırlatır; dipçikle otomatik melee saldırısı sağlar.'],
 ['Combat Grid','Perk 3',4,'Düşman ekipmanı, Field Upgrade, killstreak ve araçları duvar arkasından işaretler; dostları da vurgular.'],
 ['Battle Hardened','Perk 3',12,'Taktik ekipman etkilerini azaltır.'],
 ['Scavenger','Perk 3',28,'Ölen düşmanlardan cephane alır; launcher cephanesi sağlamaz.'],
 ['Tracker','Perk 3',32,'Düşman ayak izlerini ve ölüm işaretlerini gösterir, senin kill marker’larını gizler.'],
 ['Cold-Blooded','Perk 3',36,'AI, termal, keşif dronu, spotter scope, snapshot ve High Alert algılamasında görünmeni engeller.']
];
const perkIcon=(name)=>`https://mw4.games/media/perks-${name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}-icon_url.webp`;
perkRows.forEach(([name,slot,unlock,detail])=>addRow('Perkler',{name,kind:'perk',role:slot,unlock,detail,tag:`Lv ${unlock}`,source:perkSource,image:perkIcon(name)}));

const catalogDone=JSON.parse(localStorage.getItem('mw4-directory-flags-v1')||'{}');
function saveCatalogFlag(id,value){catalogDone[id]=value;localStorage.setItem('mw4-directory-flags-v1',JSON.stringify(catalogDone));notifySaved(value?'Kaydedildi':'İşaret kaldırıldı');}
function safeText(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function initials(name){return name.split(/\s+/).filter(Boolean).map(x=>x[0]).join('').slice(0,3).toUpperCase();}
let saveToastTimer;
function notifySaved(message='İlerleme kaydedildi'){const toast=document.getElementById('save-toast');if(!toast)return;toast.textContent=`✓ ${message}`;toast.classList.add('show');clearTimeout(saveToastTimer);saveToastTimer=setTimeout(()=>toast.classList.remove('show'),1700);}
function getLibraryRows(){return directoryRows.filter(row=>row.section===directorySection);}
function renderLibraryCard(row,index){
 const isMap=row.kind==='map',isOperator=row.kind==='operator',isWeapon=row.kind==='weapon',isMeta=row.kind==='meta',isPerk=row.kind==='perk';
 const visual=isMap?`<img loading="lazy" src="${row.image}" alt="${safeText(row.name)} ${row.schematic?'temsili şeması':'resmi kroki'}" onerror="this.remove()">`:isOperator?`<img loading="lazy" src="${row.image}" alt="${safeText(row.name)} portresi" onerror="const parent=this.parentElement;this.remove();parent.classList.remove('has-image');parent.querySelector('.portrait-fallback').hidden=false"><span class="portrait-fallback" aria-hidden="true" hidden></span>`:isWeapon||isMeta?(row.image?`<img loading="lazy" src="${row.image}" alt="${safeText(row.name)} oyun içi silah görseli" onerror="this.remove()">`: ''):isPerk?`<img loading="lazy" src="${row.image}" alt="${safeText(row.name)} perk ikonu" onerror="const parent=this.parentElement;this.remove();parent.querySelector('.lib-mark').hidden=false"><span class="lib-mark" hidden>${safeText(initials(row.name))}</span>`:`<span class="lib-mark">${safeText(initials(row.name))}</span>`;
 const tier=isMeta?`<span class="tier-pill tier-${row.tier.toLowerCase()}">${row.tier} TIER</span>`:'';
 const tag=isMap?'':`<span class="lib-tag">${safeText(row.tag||'Detay')}</span>`;
 return `<button class="lib-card ${isMap?'map-card':''} ${isOperator?'operator-card':''} ${isWeapon?'weapon-card':''} ${isMeta?'meta-card':''} ${isPerk?'perk-card':''}" data-row="${index}" onclick="openDirectoryItem('${encodeURIComponent(row.section)}','${encodeURIComponent(row.name)}')"><div class="lib-visual ${isMap?'map-visual':''} ${isOperator?'operator-visual has-image':''} ${isWeapon||isMeta?'weapon-visual':''} ${isPerk?'perk-visual':''}">${visual}<div class="lib-overlay"><span class="lib-type">${safeText(row.role||row.section)}</span>${tag}</div>${tier}</div><div class="lib-copy"><h3>${safeText(row.name)}</h3><p>${safeText(row.detail||row.description||'Ayrıntılar için aç.')}</p></div>${isMap?`<div class="map-tip"><span class="warn">!</span><p><b>${safeText(row.tipTitle)} · rota önerisi</b>${safeText(row.tip)}</p></div>`:''}</button>`;
}
function renderLibrary(){
 const root=document.getElementById('directory-cards');if(!root)return;
 root.classList.toggle('tier-list',directorySection==='Meta');
 const query=document.getElementById('directory-search').value.trim().toLocaleLowerCase('tr');
 const role=document.getElementById('directory-role').value;
 const metaTabs=document.getElementById('meta-mode-tabs');
 if(metaTabs){metaTabs.hidden=directorySection!=='Meta';metaTabs.innerHTML=directorySection==='Meta'?Object.entries(metaModes).map(([key,item])=>`<button class="${metaMode===key?'active':''}" onclick="setMetaMode('${key}')">${item.label}</button>`).join(''):'';}
 const allRows=directorySection==='Meta'?getLibraryRows().filter(row=>row.mode===metaMode):getLibraryRows();
 const rows=allRows.filter(row=>(role==='all'||row.role===role)&&(!query||`${row.name} ${row.role} ${row.detail||''}`.toLocaleLowerCase('tr').includes(query)));
 const roles=[...new Set(allRows.map(row=>row.role).filter(Boolean))];
 const select=document.getElementById('directory-role');select.innerHTML='<option value="all">Tüm türler</option>'+roles.map(r=>`<option value="${safeText(r)}">${safeText(r)}</option>`).join('');select.value=roles.includes(role)?role:'all';
 document.getElementById('directory-count').textContent=`${rows.length} kayıt`;
 const metaLabel=metaModes[metaMode]?.label||'Meta';
 document.getElementById('directory-title').textContent=directorySection==='Meta'?`${metaLabel} Meta`:`${directorySection} dizini`;
 document.getElementById('directory-description').textContent=directorySection==='Meta'?`${metaModes[metaMode].updated} · silahları S–F tier ve sınıfa göre incele; karta tıklayınca camo/level takibine geç.`:directorySection==='Haritalar'?'Bütün multiplayer alanları, kroki görselleri ve camo görevine göre pratik rota notları.':directorySection==='Operatörler'?'Her operatör için aynı ölçüde portre alanı, fraksiyon ve açılma koşulu.':directorySection==='Silahlar'?'Her silah kartı doğrudan seviye, unlock ve camo takip penceresini açar.':`${directorySection} kartlarının her birinden açıklama ve ilgili kaynaklara geç.`;
 document.getElementById('directory-tabs').innerHTML=directoryTabs.map(tab=>`<button class="${directorySection===tab?'active':''}" onclick="showLibrary('${safeText(tab)}')">${safeText(tab)}</button>`).join('');
 if(directorySection==='Meta'){
  if(!rows.length){root.innerHTML='<div class="library-empty">Bu aramada eşleşen silah yok.</div>';return;}
  root.innerHTML=['S','A','B','C','D','E','F'].map(tier=>{const group=rows.filter(row=>row.tier===tier);const description={S:'WZStats meta listesinin en üstündeki tercihler',A:'Güçlü ve kullanışlı seçenekler',B:'Orta seviye seçenekler',C:'Daha sınırlı tercihler',D:'Niş tercihler',E:'Kaynak listesinde boş',F:'Kaynak listesinde boş'}[tier];return `<section class="tier-section tier-${tier.toLowerCase()} ${group.length?'':'tier-empty-section'}"><header><strong>${tier}</strong><div><h3>${tier} TIER</h3><p>${description}</p></div><span>${group.length} SİLAH</span></header>${group.length?`<div class="library-grid tier-grid">${group.map(renderLibraryCard).join('')}</div>`:'<p class="tier-empty">Bu modun listesinde bu tier’e yerleştirilmiş silah yok.</p>'}</section>`}).join('');
 }else root.innerHTML=rows.map(renderLibraryCard).join('')||'<div class="library-empty">Bu aramada eşleşen kayıt yok.</div>';
}
function showAppView(view){
 document.querySelectorAll('.appview').forEach(el=>el.classList.toggle('active',el.id===`view-${view}`));
 document.querySelectorAll('.mainnav [data-nav]').forEach(el=>el.classList.toggle('active',el.dataset.nav===view));
 if(view==='library')renderLibrary();
 window.scrollTo({top:0,behavior:'smooth'});
}
function showLibrary(tab){directorySection=directoryTabs.includes(tab)?tab:'Silahlar';document.getElementById('directory-search').value='';document.getElementById('directory-role').value='all';showAppView('library');renderLibrary();document.querySelectorAll('.mainnav [data-library]').forEach(el=>el.classList.toggle('active',el.dataset.library===directorySection));}
function setMetaMode(mode){if(!metaModes[mode])return;metaMode=mode;document.getElementById('directory-search').value='';document.getElementById('directory-role').value='all';renderLibrary();}
function openDirectoryItem(section,name){section=decodeURIComponent(section);name=decodeURIComponent(name);const row=directoryRows.find(x=>x.section===section&&x.name===name);if(!row)return;if(row.kind==='weapon'){openWeapon(row.weaponId);return;}if(row.kind==='meta'){const weapon=weapons.find(item=>artKey(item.name)===artKey(row.name));if(weapon){openWeapon(weapon.id,row);return;}}if(row.kind==='operator'){openOperator(row);return;}if(row.kind==='map'){openMap(row);return;}openCatalogDetail(row);}
function setModalHeading(eyebrow,title,caption){document.getElementById('mclass').textContent=eyebrow;document.getElementById('mname').textContent=title;document.getElementById('mcaption').textContent=caption;}
function openOperator(row){
 setModalHeading('OPERATÖR · '+row.faction,row.name,'Portre, fraksiyon ve açılma koşulu');
 const body=document.getElementById('modalbody');body.innerHTML=`<div class="catalog-detail"><div class="detail-art operator-detail-art"><img src="${row.image}" alt="${safeText(row.name)} portresi" onerror="const parent=this.parentElement;this.remove();parent.classList.add('portrait-missing');parent.querySelector('.portrait-fallback').hidden=false"><span class="portrait-fallback" aria-hidden="true" hidden></span></div><div class="detail-copy"><span class="detail-label">Açılma koşulu</span><p>${safeText(row.unlock)}</p><div class="detail-mini-grid"><div class="detail-mini"><small>Fraksiyon</small><b>${safeText(row.faction)}</b></div><div class="detail-mini"><small>İlerleme</small><label><input class="lib-detail-check" type="checkbox" ${catalogDone['operator:'+row.slug]?'checked':''} onchange="saveCatalogFlag('operator:${safeText(row.slug)}',this.checked)"> Açıldı / sahip</label></div></div><p>Portre kaynağı MW4.GG profiliyle eşleştirildi. Açılma şartı doğrulanmamışsa kartta özellikle belirttim.</p><a class="source-chip" href="${row.profile}" target="_blank" rel="noreferrer">MW4.GG operator profili ↗</a> <a class="source-chip" href="${operatorSource}" target="_blank" rel="noreferrer">Resmî unlock rehberi ↗</a></div></div>`;
 document.getElementById('modal').classList.add('show');
}
function openMap(row){
 setModalHeading(row.mode.toUpperCase()+' · TAKTİK KROKİ',row.name,row.schematic?'Temsili harita şeması ve camo görevi için rota önerisi':'Resmî harita görseli ve camo görevi için rota önerisi');
 const body=document.getElementById('modalbody');
 body.innerHTML=`<img class="map-detail-image" src="${row.image}" alt="${safeText(row.name)} harita krokisi"><div class="detail-copy">${row.schematic?'<div class="schematic-note">Bu, rota anlatımı için hazırlanmış temsili şemadır; oyunun birebir harita planı değildir.</div>':''}<div class="detail-mini-grid"><div class="detail-mini"><small>Oyun alanı</small><b>${safeText(row.mode)}</b></div><div class="detail-mini"><small>Öne çıkan görev</small><b>${safeText(row.tipTitle)}</b></div></div><p>${safeText(row.description)}</p><div class="detail-tip"><strong>! ${safeText(row.tipTitle)} için rota</strong><br>${safeText(row.tip)} Bu, harita yapısına göre önerilen başlangıç noktasıdır; uzun atış mesafesini oyundaki challenge sayacından doğrula.</div><div class="map-modal-actions"><a class="source-chip" href="${row.guide}" target="_blank" rel="noreferrer">Resmî harita rehberi ↗</a><button class="source-chip" onclick="saveCatalogFlag('map:${safeText(row.name)}',!catalogDone['map:${safeText(row.name)}']);this.textContent=catalogDone['map:${safeText(row.name)}']?'★ Favorilere eklendi':'☆ Favoriye ekle'">${catalogDone['map:'+row.name]?'★ Favorilere eklendi':'☆ Favoriye ekle'}</button></div></div>`;
 document.getElementById('modal').classList.add('show');
}
function openCatalogDetail(row){
 setModalHeading(row.role||row.section,row.name,row.detail||'Açıklama ve kaynak');
 const id=`${row.section}:${row.name}`;const body=document.getElementById('modalbody');
 let explanation=row.detail||'Ayrıntılı açıklama oyun içi bilgi ekranında yer alır.';
 if(row.section==='Camo'&&row.name.startsWith('Military'))explanation+=' Silah kartına geçerek mevcut silah seviyesini gir; açılmış eşikler otomatik işaretlenir.';
 if(row.section==='Camo'&&row.role==='Special')explanation+=' Her silahın Special görev metni ve MP / DMZ / Warzone sayısı silah detayında bulunur.';
 if(row.section==='Perkler')explanation+=' Slot: '+row.role+'. Son oyun içi değişiklikler için resmî yama notlarını aç.';
 const art=row.image?`<img src="${row.image}" alt="${safeText(row.name)} ikonu" onerror="this.remove()">`:`<span class="lib-mark">${safeText(initials(row.name))}</span>`;
 body.innerHTML=`<div class="catalog-detail"><div class="detail-art ${row.kind==='perk'?'perk-detail-art':''}">${art}<span class="lib-overlay"><span class="lib-type">${safeText(row.section)}</span></span></div><div class="detail-copy"><span class="detail-label">Açılma seviyesi</span><p>${row.unlock?`Oyuncu seviyesi ${row.unlock}`:'Ayrıntı'} · ${safeText(explanation)}</p><div class="detail-mini-grid"><div class="detail-mini"><small>Kategori</small><b>${safeText(row.role||row.section)}</b></div><div class="detail-mini"><small>Kişisel işaret</small><label><input class="lib-detail-check" type="checkbox" ${catalogDone[id]?'checked':''} onchange="saveCatalogFlag('${safeText(id)}',this.checked)"> Tamamlandı / kaydedildi</label></div></div><ul class="directory-detail-list"><li><strong>İlerleme:</strong> bu cihazda saklanır.</li><li><strong>Kaynak:</strong> resmî Create-a-Class rehberi.</li></ul>${row.source?`<a class="source-chip" href="${row.source}" target="_blank" rel="noreferrer">Kaynağı aç ↗</a>`:''}</div></div>`;
 document.getElementById('modal').classList.add('show');
}
document.getElementById('directory-search').addEventListener('input',renderLibrary);
document.getElementById('directory-role').addEventListener('change',renderLibrary);
document.querySelectorAll('.mainnav [data-nav]').forEach(button=>button.addEventListener('click',()=>button.dataset.library?showLibrary(button.dataset.library):showAppView(button.dataset.nav)));
document.getElementById('directory-search').addEventListener('keydown',event=>{if(event.key==='Escape'){event.currentTarget.value='';renderLibrary();}});
document.querySelectorAll('[data-mastery]').forEach(el=>{const values=JSON.parse(localStorage.getItem('mw4-mp-mastery-v1')||'[false,false,false,false,false,false,false,false,false]');el.checked=!!values[Number(el.dataset.mastery)];});
const initialViewParams=new URLSearchParams(location.search);
if(initialViewParams.get('view')==='library'&&directoryTabs.includes(initialViewParams.get('section'))){showLibrary(initialViewParams.get('section'));}else renderLibrary();

