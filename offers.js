// Price evidence: public search index, not a live checkout. Previous survey estimates remain visible where unavailable.
const evidence = {
3:{price:1026,url:"https://www.ozon.ru/product/poslednyaya-versiya-2026-g-geekmagic-smalltv-ultra-nastolnaya-meteostantsiya-russkaya-versiya-belyy-3865246490/",status:"Цена в поисковом индексе (около месяца назад); с картой — 975 ₽."},
12:{price:7491,status:"Цена в индексированной карточке Wildberries за последнюю неделю."},
22:{price:7213,url:"https://www.wildberries.ru/catalog/1015930463/detail.aspx",alt:"https://www.wildberries.ru/catalog/1800242884/detail.aspx",status:"Цена в индексированной карточке за последнюю неделю; запасное предложение — 7 886 ₽."},
50:{price:3800,status:"На сайте студии: 3 800 ₽ за одного, 7 000 ₽ за двоих; электронный сертификат."}
};
const directLinks={
0:"https://www.ozon.ru/product/pikselnyy-displey-i-umnye-chasy-divoom-times-gate-led-ekrany-wi-fi-serebristyy-silver-1702019160/",
2:"https://www.ozon.ru/product/besprovodnaya-portativnaya-kolonka-divoom-ditoo-pro-belaya-s-pikselnym-ekranom-15-vt-892036527/",
5:"https://www.ozon.ru/product/heijue-ajazz-akp153-s-15-klavishami-opredeleniya-makroprogrammirovaniya-panel-upravleniya-1399216223/",
6:"https://www.ozon.ru/product/makropad-12-klavish-s-2-enkoderami-usb-i-bluetooth-programmiruemyy-kontroller-3543362652/",
10:"https://www.ozon.ru/product/startovyy-nabor-esp32-basic-starter-kit-plata-razrabotki-esp32-s-wi-fi-i-bluetooth-komplekt-6014726978/",
20:"https://www.bagandwallet.ru/collection/nesessery-alpaka/product/sumka-nesesser-alpaka-elements-tech-case-mini-v2-kupit",
21:"https://www.bagandwallet.ru/collection/alpaka-3/product/sumka-alpaka-flight-sling-kupit",
26:"https://www.bagandwallet.ru/collection/secrid-miniwallet/product/koshelek-secrid-miniwallet-original-2-kupit",
28:"https://matador-russia.ru/skladnoj-rjukzak-matador-refraction-16l-matog2dp01w-belyj",
37:"https://shop.curaprox.ru/catalog/skrebki-dlya-yazyka/nabor-skrebkov-dlya-yazyka-zheltyy-biryuzovyy/",
45:"https://www.vseinstrumenti.ru/product/vakuumator-kitfort-kt-1503-2-2490494/"
};
const otherOffers={
37:[["Монопучковая щётка (вторая часть набора)","https://shop.curaprox.ru/catalog/zubnye-shchetki/monopuchkovaya_shchetka_single_sulcular_6mm_sirenevaya/"]],
39:[["Другой набор пробников на Маркете","https://market.yandex.ru/offers/essential-parfums-paris-discovery-set-parfiumernyi-nabor-uniseks-11-sht-po-2-ml/6299135396"]],
47:[["Технопарк","https://www.technopark.ru/kitfort-kt-1815-784643/"]]
};
const warnings={9:"Проверить версию ADV и комплектность.",11:"Нужен полный робот StackChan, не только контроллер Core.",12:"Проверить состав комплекта, питание и карту памяти.",17:"Импорт: срок доставки особенно важен.",22:"Нужна версия Beryl 7 GL-MT3600BE, не Beryl AX. Уточнить региональную прошивку.",27:"Крепление для велосипеда не равно креплению для рюкзака.",34:"Не путать новые наушники с уценёнными.",39:"В предыдущем поиске основной набор отсутствовал в наличии. Цена — прежний ориентир.",40:"Проверить объём и число миниатюр, оригинальность.",42:"Проверить наличие горелки и щепы.",43:"Есть более новая модель ISV-200RU.",46:"Нужен комплект с баллоном CO₂.",47:"Нужен именно КТ-1815, не КТ-1812.",50:"Лэмпворк, фьюзинг или витраж, а не классическое выдувание."};
const alternativeGroups={5:"Панель управления",6:"Панель управления",7:"Панель управления",8:"Панель управления",14:"Ретроконсоль",15:"Ретроконсоль",16:"Ретроконсоль",19:"Органайзер техники",20:"Органайзер техники",43:"Су-вид",44:"Су-вид"};
const assortment=new Set([4,7,8,11,13,16,19,24,25,30,32,38,40,44]);
gifts.forEach((g,i)=>{if(directLinks[i])g[4]=directLinks[i];if(evidence[i]){g[2]=evidence[i].price;if(evidence[i].url)g[4]=evidence[i].url}});
packs.forEach(p=>p[1]=p[2].reduce((s,i)=>s+gifts[i][2],0));
