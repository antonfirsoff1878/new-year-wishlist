// Единый каталог: все поля привязаны к уникальному ID товара, не к позиции в массиве.
const catalogItems = [
  {
    "id": "divoom-times-gate",
    "category": "Гаджеты",
    "name": "Divoom Times Gate",
    "rating": 4,
    "price": 9432,
    "description": "Пять пиксельных цветных экранов: часы, погода, анимации и виджеты на рабочем столе.",
    "url": "https://www.ozon.ru/product/pikselnyy-displey-i-umnye-chasy-divoom-times-gate-led-ekrany-wi-fi-serebristyy-silver-1702019160/",
    "linkType": "В магазин",
    "photos": [
      "https://www.maccenter.vn/Accessories/Divoom-TimesGate-Silver-A.jpg"
    ]
  },
  {
    "id": "ulanzi-tc001",
    "category": "Гаджеты",
    "name": "Ulanzi TC001",
    "rating": 4,
    "price": 4312,
    "description": "Настольные Wi-Fi часы с матричным дисплеем. Для собственных виджетов можно использовать альтернативную прошивку AWTRIX.",
    "url": "https://market.yandex.ru/offers/ulanzi-tc001-pikselnyye-chasy/5789249124",
    "linkType": "В магазин",
    "photos": [
      "https://www.syntexshop.de/media/produkty/41839/9-318cdce7-ade0-4102-a87d-62eb6f51e7ce.webp"
    ]
  },
  {
    "id": "divoom-ditoo-pro",
    "category": "Гаджеты",
    "name": "Divoom Ditoo Pro",
    "rating": 3,
    "price": 6642,
    "description": "Bluetooth-колонка с пиксельным дисплеем в форме ретрокомпьютера: музыка, анимации и часы.",
    "url": "https://www.ozon.ru/product/besprovodnaya-portativnaya-kolonka-divoom-ditoo-pro-belaya-s-pikselnym-ekranom-15-vt-892036527/",
    "linkType": "В магазин",
    "photos": [
      "https://protechshop.co.uk/images/detailed/137/3519718182.webp"
    ]
  },
  {
    "id": "geekmagic-smalltv-ultra",
    "category": "Гаджеты",
    "name": "GeekMagic SmallTV Ultra",
    "rating": 3,
    "price": 1026,
    "description": "Миниатюрный Wi-Fi экран для погоды, часов и картинок.",
    "url": "https://www.ozon.ru/product/poslednyaya-versiya-2026-g-geekmagic-smalltv-ultra-nastolnaya-meteostantsiya-russkaya-versiya-belyy-3865246490/",
    "linkType": "В магазин",
    "photos": [
      "https://www.linkshop.gr/images/detailed/61/NS7422_1__1759147836_936.jpg"
    ],
    "priceNote": "Цена в поисковом индексе (около месяца назад); с картой — 975 ₽."
  },
  {
    "id": "elecrow-crowpanel-42",
    "category": "Гаджеты",
    "name": "ELECROW CrowPanel E-Paper 4.2″",
    "rating": 3,
    "price": 3829,
    "description": "Программируемый 4,2-дюймовый экран на электронных чернилах с ESP32 для DIY-проектов.",
    "url": "https://market.ya.ru/category/e-paper-displei-dlya-elektroniki",
    "linkType": "Ассортимент",
    "photos": [
      "https://www.dnatechindia.com/image/cache/catalog/4.2_inch_ESP32_HMI_E-paper_Display_feature-500x500.png"
    ],
    "priceNote": "В поисковом индексе Маркета — 3 829 ₽; доставка может быть после Нового года."
  },
  {
    "id": "ajazz-akp153",
    "category": "Гаджеты",
    "name": "AJAZZ AKP153",
    "rating": 4,
    "price": 5091,
    "description": "Панель с 15 программируемыми LCD-кнопками для запуска действий, приложений и макросов.",
    "url": "https://www.ozon.ru/product/heijue-ajazz-akp153-s-15-klavishami-opredeleniya-makroprogrammirovaniya-panel-upravleniya-1399216223/",
    "linkType": "В магазин",
    "photos": [
      "https://ajazzbrand.com/cdn/shop/files/2_8d6bf94d-9b94-4ae5-9108-9ed2e1e0e6f4.jpg?v=1765792174&width=713"
    ],
    "alternative": "Панель управления"
  },
  {
    "id": "mechanical-macropad",
    "category": "Гаджеты",
    "name": "Механический макропад",
    "rating": 3,
    "price": 3948,
    "description": "Небольшая программируемая клавиатура с механическими клавишами и двумя энкодерами.",
    "url": "https://www.ozon.ru/product/makropad-12-klavish-s-2-enkoderami-usb-i-bluetooth-programmiruemyy-kontroller-3543362652/",
    "linkType": "В магазин",
    "photos": [
      "https://down-th.img.susercontent.com/file/sg-11134201-7rdvf-m0cswsyytmh090"
    ],
    "photoNote": "Фото аналогичного макропада; проверить конфигурацию.",
    "alternative": "Панель управления"
  },
  {
    "id": "elgato-stream-deck-mini",
    "category": "Гаджеты",
    "name": "Elgato Stream Deck Mini",
    "rating": 3,
    "price": 9032,
    "description": "Шесть настраиваемых LCD-кнопок для управления приложениями, макросами и плагинами.",
    "url": "https://www.ozon.ru/category/elgato-stream-deck-mini/",
    "linkType": "Ассортимент",
    "photos": [
      "https://media.arvutitark.ee/DTEe4T4YDN4e3mFXZu2UcTHPMEQ%3D/trim/fit-in/800x800/https%3A%2F%2Fcms.arvutitark.ee%2Fstorage%2Fmedia-hub-olev%2F2023%2F01%2F332166%2Forigina.jpg"
    ],
    "alternative": "Панель управления"
  },
  {
    "id": "loupedeck-live-s",
    "category": "Гаджеты",
    "name": "Loupedeck Live S",
    "rating": 4,
    "price": 24570,
    "description": "Контроллер с сенсорными кнопками и двумя регуляторами для управления приложениями; существенно выше бюджета.",
    "url": "https://tavmusic.ru/brand/loupedeck/",
    "linkType": "Ассортимент",
    "photos": [
      "https://static.sonovente.com/img/library/zoom/88/optim/88076_3.jpg"
    ],
    "alternative": "Панель управления"
  },
  {
    "id": "m5stack-cardputer-adv",
    "category": "Гаджеты",
    "name": "M5Stack Cardputer ADV",
    "rating": 5,
    "price": 5260,
    "description": "Карманный программируемый компьютер на ESP32 с клавиатурой, дисплеем и Wi-Fi.",
    "url": "https://market.yandex.ru/card/m5stack-kardputer-adv/5476544593",
    "linkType": "В магазин",
    "photos": [
      "https://thepihut.com/cdn/shop/files/m5stack-cardputer-adv-m5stack-k132-adv-1212841314_900x.jpg?v=1766451309"
    ],
    "warning": "Проверить версию ADV и комплектность.",
    "additionalLinks": [
      [
        "Другое предложение",
        "https://www.ozon.ru/product/6343817564/"
      ]
    ],
    "priceNote": "5 260 ₽ — ориентир из предыдущей проверки предложения на Маркете."
  },
  {
    "id": "esp32-starter-kit",
    "category": "Гаджеты",
    "name": "ESP32 Starter Kit",
    "rating": 4,
    "price": 1104,
    "description": "Стартовый комплект с ESP32, макетной платой и электронными компонентами для опытов.",
    "url": "https://www.ozon.ru/product/startovyy-nabor-esp32-basic-starter-kit-plata-razrabotki-esp32-s-wi-fi-i-bluetooth-komplekt-6014726978/",
    "linkType": "В магазин",
    "photos": [
      "https://canary.contestimg.wish.com/api/webimage/6389702c9edda376cc1f712f-contest.jpg?cache_buster=c60b89b49a6e90cd47a905fffd1d1e39"
    ],
    "photoNote": "Фото примерного состава стартового набора."
  },
  {
    "id": "m5stack-stackchan",
    "category": "Гаджеты",
    "name": "M5Stack StackChan",
    "rating": 5,
    "price": 12629,
    "description": "Программируемый настольный робот с экраном-лицом и подвижной головой на основе ESP32.",
    "url": "https://www.ozon.ru/product/m5stack-stackchan-ai-umnyy-nastolnyy-robot-bez-distantsionnogo-upravleniya-4605694635/",
    "linkType": "В магазин",
    "photos": [
      "https://thepihut.com/cdn/shop/files/m5stack-stackchan-m5stack-k151-1238011758_500x.jpg?v=1778583157"
    ],
    "warning": "Нужен полный робот StackChan, не только контроллер Core.",
    "priceNote": "Цена без банковской скидки по индексированной карточке Ozon; проверить перед покупкой.",
    "additionalLinks": [
      [
        "Другие предложения на Маркете",
        "https://market.yandex.ru/card/nabor-dlya-sozdaniya-nastolnogo-robota-m5stack-stackchan-kawaii/6108872822"
      ]
    ]
  },
  {
    "id": "raspberry-pi-zero-2w",
    "category": "Гаджеты",
    "name": "Raspberry Pi Zero 2 W",
    "rating": 5,
    "price": 7491,
    "description": "Мини-компьютер Linux для небольших серверных, сетевых и домашних DIY-проектов.",
    "url": "https://www.wildberries.ru/catalog/2302030469/detail.aspx",
    "linkType": "В магазин",
    "photos": [
      "https://52pi.com/cdn/shop/files/k-0704_713f03a5-e010-48dc-a346-60ce2cdd308b_900x.jpg?v=1761806273"
    ],
    "photoNote": "Фото примера комплекта; состав у продавца может отличаться.",
    "warning": "Проверить состав комплекта, питание и карту памяти.",
    "priceNote": "Ориентир из индексированной карточки Wildberries; проверить состав комплекта."
  },
  {
    "id": "pinecil-v2",
    "category": "Гаджеты",
    "name": "Pinecil V2",
    "rating": 4,
    "price": 6126,
    "description": "Компактный USB-C паяльник с регулировкой температуры. Питание и расходники могут продаваться отдельно.",
    "url": "https://www.ozon.ru/category/payalnik-pinecil-v2/",
    "linkType": "Ассортимент",
    "photos": [
      "https://typeractive.xyz/cdn/shop/products/pinecil_1_1946x.jpg?v=1676221364"
    ]
  },
  {
    "id": "miyoo-mini-plus",
    "category": "Игры",
    "name": "Miyoo Mini Plus",
    "rating": 5,
    "price": 3975,
    "description": "Карманная ретроконсоль с 3,5-дюймовым дисплеем; поддерживает установку OnionOS.",
    "url": "https://www.ozon.ru/product/3358851141/",
    "linkType": "В магазин",
    "photos": [
      "https://mechdiy.com/cdn/shop/files/miyoo-mini-plus-128g-onion-os-retro-handheld-game-console-22.jpg?v=1758354894"
    ],
    "alternative": "Ретроконсоль"
  },
  {
    "id": "anbernic-rg35xx-plus",
    "category": "Игры",
    "name": "Anbernic RG35XX Plus",
    "rating": 5,
    "price": 7875,
    "description": "Вертикальная ретроконсоль с экраном 3,5 дюйма, Wi-Fi и HDMI.",
    "url": "https://www.ozon.ru/product/1742852101/",
    "linkType": "В магазин",
    "photos": [
      "https://img.gkbcdn.com/s3/p/2023-11-29/ANBERNIC-RG35XX-Plus-Game-Console-128GB---White-522985-7.jpg"
    ],
    "alternative": "Ретроконсоль"
  },
  {
    "id": "trimui-smart-pro",
    "category": "Игры",
    "name": "TrimUI Smart Pro",
    "rating": 5,
    "price": 5817,
    "description": "Горизонтальная карманная ретроконсоль с экраном около 5 дюймов.",
    "url": "https://www.ozon.ru/category/trimui-smart-pro/",
    "linkType": "Ассортимент",
    "photos": [
      "https://trimui.com/cdn/shop/files/SMART_PRO_01.png?v=1728891187&width=1200"
    ],
    "alternative": "Ретроконсоль"
  },
  {
    "id": "lexibook-cg1300",
    "category": "Игры",
    "name": "Lexibook ChessMan CG1300",
    "rating": 4,
    "price": 8826,
    "description": "Настольные электронные шахматы с физическими фигурами и компьютерным соперником; проверить доставку.",
    "url": "https://eqsla.com/product/lexibook-chessman-elite-electronic-game-a56433725",
    "linkType": "Импорт · проверить доставку",
    "photos": [
      "https://cache.natureetdecouvertes.com/Medias/Images/Articles/96992950/800"
    ],
    "warning": "Импорт: срок доставки особенно важен."
  },
  {
    "id": "ugreen-nexode-100w",
    "category": "Путешествия",
    "name": "UGREEN Nexode 100W",
    "rating": 3,
    "price": 3070,
    "description": "Компактное многопортовое GaN-зарядное устройство мощностью до 100 Вт.",
    "url": "https://www.technocity.ru/catalog/detail/910229/",
    "linkType": "В магазин",
    "photos": [
      "https://down-id.img.susercontent.com/file/id-11134207-7r98t-lntmlmbxvq86b8"
    ],
    "photoNote": "Кабель на фото может не входить в комплект."
  },
  {
    "id": "peak-design-tech-pouch",
    "category": "Путешествия",
    "name": "Peak Design Tech Pouch",
    "rating": 5,
    "price": 7290,
    "description": "Органайзер для электроники объёмом 2 л, с разделителями и карманами для кабелей.",
    "url": "https://www.bagandwallet.ru/collection/nesessery",
    "linkType": "Ассортимент",
    "photos": [
      "https://photolaplante.com/cdn/shop/files/TechPouch2LBK002_1800x1800.jpg?v=1751992053"
    ],
    "alternative": "Органайзер техники"
  },
  {
    "id": "alpaka-tech-case-mini-v2",
    "category": "Путешествия",
    "name": "ALPAKA Elements Tech Case Mini V2",
    "rating": 5,
    "price": 5990,
    "description": "Компактный органайзер для кабелей, зарядок и мелкой электроники.",
    "url": "https://www.bagandwallet.ru/collection/nesessery-alpaka/product/sumka-nesesser-alpaka-elements-tech-case-mini-v2-kupit",
    "linkType": "В магазин",
    "photos": [
      "https://www.425degree.com/media/amasty/webp/web_officer/alpaka/Alpaka_Elements_Tech_Case_Mini_2_png.webp"
    ],
    "photoNote": "Фото модели Mini, материал и версия V2 могут отличаться.",
    "alternative": "Органайзер техники"
  },
  {
    "id": "alpaka-flight-sling-2l",
    "category": "Путешествия",
    "name": "ALPAKA Flight Sling 2L",
    "rating": 5,
    "price": 5390,
    "description": "Лёгкая сумка через плечо объёмом 2 л для телефона, паспорта и повседневных мелочей.",
    "url": "https://www.bagandwallet.ru/collection/alpaka-3/product/sumka-alpaka-flight-sling-kupit",
    "linkType": "В магазин",
    "photos": [
      "https://anamall.ana.co.jp/contents/0244/img/goods/L/alpaka-4129.jpg"
    ]
  },
  {
    "id": "glinet-beryl-7",
    "category": "Путешествия",
    "name": "GL.iNet Beryl 7",
    "rating": 5,
    "price": 7213,
    "description": "Туристический Wi-Fi 7 роутер с VPN и двумя портами Ethernet по 2,5 Гбит/с.",
    "url": "https://www.wildberries.ru/catalog/1015930463/detail.aspx",
    "linkType": "В магазин",
    "photos": [
      "https://wifi.com.vn/media/product/5388_router_wifi_7_gl_inet_beryl_7_gl_mt3600be__5_.jpg"
    ],
    "warning": "Нужна версия Beryl 7 GL-MT3600BE, не Beryl AX. Уточнить региональную прошивку.",
    "priceNote": "Ориентир из индексированной карточки Wildberries; запасное предложение — 7 886 ₽.",
    "additionalLinks": [
      [
        "Запасная карточка",
        "https://www.wildberries.ru/catalog/1800242884/detail.aspx"
      ]
    ]
  },
  {
    "id": "glinet-beryl-ax",
    "category": "Путешествия",
    "name": "GL.iNet Beryl AX",
    "rating": 1,
    "price": 6110,
    "description": "Компактный туристический Wi-Fi 6 роутер с VPN.",
    "url": "https://market.yandex.ru/category/routery-gl-inet",
    "linkType": "В магазин",
    "photos": []
  },
  {
    "id": "nitecore-tini-2",
    "category": "Путешествия",
    "name": "Nitecore TINI 2",
    "rating": 4,
    "price": 3990,
    "description": "Миниатюрный фонарик-брелок до 500 лм с OLED-дисплеем и зарядкой USB-C.",
    "url": "https://www.radist.spb.ru/catalog/fonari/breloki/nitecore/",
    "linkType": "Ассортимент",
    "photos": [
      "https://nitecorestore.com/cdn/shop/files/FL-NITE-TINI2-BK.png?v=1723490644&width=1500"
    ]
  },
  {
    "id": "peak-design-packing-cube",
    "category": "Путешествия",
    "name": "Peak Design Packing Cube",
    "rating": 4,
    "price": 3790,
    "description": "Компрессионный дорожный органайзер для одежды, чтобы компактнее упаковывать чемодан.",
    "url": "https://www.bagandwallet.ru/collection/paking-kyuby",
    "linkType": "Ассортимент",
    "photos": [
      "https://img.pccomponentes.com/articles/1106/11062169/1782-peak-design-cubo-de-embalaje-mediano-v2-verde-salvia-bpc-m-sg-2.jpg"
    ],
    "photoNote": "Фото размера Medium; цена Small может быть ниже."
  },
  {
    "id": "secrid-miniwallet-original",
    "category": "Путешествия",
    "name": "Secrid Miniwallet Original",
    "rating": 4,
    "price": 8190,
    "description": "Кожаный мини-кошелёк с выдвижным металлическим держателем карт и отделением для купюр.",
    "url": "https://www.bagandwallet.ru/collection/secrid-miniwallet/product/koshelek-secrid-miniwallet-original-2-kupit",
    "linkType": "В магазин",
    "photos": [
      "https://outwithstyle.co.uk/cdn/shop/files/WEB_Large-Original-Miniwallet-Black-Silver-Cards.jpg?v=1730927025&width=1946"
    ]
  },
  {
    "id": "fidlock-twist-590",
    "category": "Путешествия",
    "name": "Fidlock Twist 590",
    "rating": 5,
    "price": 6900,
    "description": "Бутылка 590 мл с магнитно-механическим креплением TWIST. Для рюкзака нужна подходящая база.",
    "url": "https://www.mosgorbike.ru/product/flyaga-fidlock-twist-590/",
    "linkType": "В магазин",
    "photos": [
      "https://pedalinn.au/cdn/shop/files/09636BLK_fidlock_twist_bottle590BLKbikebase_render.jpg?v=1772844319"
    ],
    "warning": "Крепление для велосипеда не равно креплению для рюкзака."
  },
  {
    "id": "matador-refraction-16l",
    "category": "Путешествия",
    "name": "Matador ReFraction 16L",
    "rating": 5,
    "price": 8180,
    "description": "Складной рюкзак объёмом 16 л, компактно складывающийся в собственный карман.",
    "url": "https://matador-russia.ru/skladnoj-rjukzak-matador-refraction-16l-matog2dp01w-belyj",
    "linkType": "В магазин",
    "photos": [
      "https://tshop.r10s.jp/ontheearth/cabinet/42/mtd25ss42_1.jpg"
    ],
    "photoNote": "Фото чёрного цвета; ссылка может вести на белый."
  },
  {
    "id": "xiaomi-smart-eye-massager",
    "category": "Комфорт",
    "name": "Xiaomi массажёр для глаз",
    "rating": 4,
    "price": 8036,
    "description": "Маска-массажёр для области вокруг глаз с подогревом и режимами массажа.",
    "url": "https://www.ozon.ru/product/1434172459/",
    "linkType": "В магазин",
    "photos": [
      "https://felex.ua/12998-large_default/rozumnij-masazher-dlya-ochej-xiaomi-mijia-smart-eye-massager-mjybam01ymyy.jpg"
    ]
  },
  {
    "id": "xiaomi-massage-gun-mini-2",
    "category": "Комфорт",
    "name": "Xiaomi Massage Gun Mini 2",
    "rating": 5,
    "price": 5490,
    "description": "Компактный аккумуляторный перкуссионный массажный пистолет со сменными насадками для мышц.",
    "url": "https://mi-shop.com/catalog/smart_devices/krasota-i-zdorove/massazhery/6941812758038/",
    "linkType": "В магазин",
    "photos": [
      "https://cdn1.sgliteasset.com/imt/images/product/product-6670889/4iSsfma56864e57e15dfb_1751442814.jpg"
    ],
    "priceNote": "Цена в индексированной карточке Mi-shop (5 490 ₽); наличие уточнить."
  },
  {
    "id": "medsleep-deforte-9kg",
    "category": "Комфорт",
    "name": "Medsleep Дефорте 9 кг",
    "rating": 1,
    "price": 5696,
    "description": "Утяжелённое одеяло массой 9 кг.",
    "url": "https://market.yandex.ru/card/medsleep-utyazhelennoye-odeyalo-9-kg-deforte-polutornoye-140kh200-steklyannyye-granuly/5016957320",
    "linkType": "В магазин",
    "photos": []
  },
  {
    "id": "xiaomi-mjdrb02pl",
    "category": "Комфорт",
    "name": "Xiaomi Mijia MJDRB02PL",
    "rating": 3,
    "price": 3003,
    "description": "Дорожная электрическая термокружка-чайник на 350 мл с регулировкой температуры; нагревает воду от розетки.",
    "url": "https://www.ozon.ru/product/termos-s-podogrevom-xiaomi-mijia-portable-electric-cup-2-mjdrb02pl-350ml-chernyy-termokruzhka-1635120156/",
    "linkType": "В магазин",
    "photos": [
      "https://xiaomix.com.ua/sites/default/files/product/elektrichna-termokruzhka-kipyatilnik-xiaomi-mijia-portable-electric-cup-2-25924.jpg"
    ],
    "photoNote": "Модель Portable Electric Cup 2; цвет зависит от продавца.",
    "priceNote": "3 003 ₽ без банковской скидки в одном индексированном предложении; актуальную цену проверить.",
    "additionalLinks": [
      [
        "Белая версия",
        "https://www.ozon.ru/product/termos-s-podogrevom-xiaomi-mijia-portable-electric-cup-2-mjdrb02pl-350ml-belyy-termokruzhka-1635119790/"
      ]
    ]
  },
  {
    "id": "beurer-fw20",
    "category": "Комфорт",
    "name": "Beurer FW20",
    "rating": 4,
    "price": 4590,
    "description": "Электрическая грелка для ног с мягкой подкладкой и тремя уровнями нагрева.",
    "url": "https://onlinepark.ru/product/beurer-53106-fw20-elektrogrelka",
    "linkType": "В магазин",
    "photos": [
      "https://www.beurer.co.za/cdn/shop/files/FW20EDITGREYJULY25-1_1024x1024.jpg?v=1768812454"
    ]
  },
  {
    "id": "soundcore-sleep-a20",
    "category": "Комфорт",
    "name": "Soundcore Sleep A20",
    "rating": 5,
    "price": 8233,
    "description": "Миниатюрные беспроводные наушники для сна на боку: пассивная шумоизоляция, звуки для сна, без ANC.",
    "url": "https://market.yandex.ru/offers/besprovodnyye-naushniki-anker-soundcore-sleep-a20-s-shumopodavleniyem-bluetooth-belyye/797150322",
    "linkType": "В магазин",
    "photos": [
      "https://www.xmart.jo/cdn/shop/files/sleep-a20-sleep-earbuds-soundcore-60e6ac90-0eb8-4c79-924e-9ae8e0fe1217.jpg?v=1770904795"
    ],
    "warning": "Нужны новые наушники Sleep A20: у модели пассивная шумоизоляция, а не активное шумоподавление."
  },
  {
    "id": "panasonic-ew1511",
    "category": "Уход",
    "name": "Panasonic EW1511",
    "rating": 3,
    "price": 8150,
    "description": "Беспроводной ирригатор для очищения межзубных промежутков струёй воды, с пятью уровнями давления.",
    "url": "https://market.yandex.ru/card/irrigator-panasonic-ew1511--1/103529257317",
    "linkType": "В магазин",
    "photos": [
      "https://medtehnika-7-ekaterinburg.ru/images/detailed/5/irrigator-panasonic-ew1511-komplekt.jpg"
    ]
  },
  {
    "id": "oclean-x-pro-digital",
    "category": "Уход",
    "name": "Oclean X Pro Digital",
    "rating": 4,
    "price": 3999,
    "description": "Звуковая электрическая зубная щётка с экраном и обратной связью о качестве чистки.",
    "url": "https://www.mvideo.ru/products/400744411/prices",
    "linkType": "В магазин",
    "photos": [
      "https://cdnbase.comfy.ua/media/catalog/product/m/a/main_image_1_oclean_x_pro_digital_silver.jpg"
    ]
  },
  {
    "id": "curaprox-ctc203-cs1006",
    "category": "Уход",
    "name": "Curaprox CTC203 + CS1006",
    "rating": 4,
    "price": 2660,
    "description": "Два скребка для языка Curaprox CTC203 и монопучковая зубная щётка CS1006.",
    "url": "https://shop.curaprox.ru/catalog/skrebki-dlya-yazyka/nabor-skrebkov-dlya-yazyka-zheltyy-biryuzovyy/",
    "linkType": "В магазин",
    "photos": [
      "https://img-cdn.heureka.group/v1/c6eefdf8-5e06-497f-bc1d-3c96a03cbd80.jpg?height=400&width=400",
      "https://images.apteka.ru/original_facb50d1-39e7-4ebb-8e9c-e6ca5741b035.webp"
    ],
    "photoNote": "Два отдельных товара, не единая заводская упаковка.",
    "additionalLinks": [
      [
        "Монопучковая щётка (вторая часть набора)",
        "https://shop.curaprox.ru/catalog/zubnye-shchetki/monopuchkovaya_shchetka_single_sulcular_6mm_sirenevaya/"
      ]
    ]
  },
  {
    "id": "beurer-mp64",
    "category": "Уход",
    "name": "Beurer MP64",
    "rating": 3,
    "price": 7826,
    "description": "Аккумуляторный маникюрно-педикюрный аппарат со сменными насадками для ухода за ногтями.",
    "url": "https://www.ozon.ru/category/manikyurnyy-nabor-beurer-mp6457037/",
    "linkType": "Ассортимент",
    "photos": [
      "https://bilder.baur.de/i/empiriecom/8d0634b98dd282711816cbfaf3e4bef4.jpg"
    ]
  },
  {
    "id": "essential-parfums-discovery",
    "category": "Ароматы",
    "name": "Essential Parfums Discovery Set",
    "rating": 5,
    "price": 3380,
    "description": "Набор пробников ароматов Essential Parfums, чтобы познакомиться с парфюмерией бренда.",
    "url": "https://goldapple.ru/19000325945-discovery-set",
    "linkType": "В магазин",
    "photos": [
      "https://us-i.makeupstore.com/s/sp/spbodge0evgi.jpg"
    ],
    "photoNote": "Размер и количество пробников зависят от выпуска.",
    "warning": "В предыдущем поиске основной набор отсутствовал в наличии. Цена — прежний ориентир.",
    "additionalLinks": [
      [
        "Другой набор пробников на Маркете",
        "https://market.yandex.ru/offers/essential-parfums-paris-discovery-set-parfiumernyi-nabor-uniseks-11-sht-po-2-ml/6299135396"
      ]
    ]
  },
  {
    "id": "maison-margiela-replica-discovery",
    "category": "Ароматы",
    "name": "Maison Margiela Replica Mini Discovery Set",
    "rating": 5,
    "price": 7377,
    "description": "Коллекция миниатюр Replica от Maison Margiela с ароматами, посвящёнными воспоминаниям; проверить объём и состав.",
    "url": "https://paragonstore.ru/brand-maison-margiela/r-perfume-sets",
    "linkType": "Ассортимент",
    "photos": [
      "https://www.maisonmargiela-fragrances.us/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-margiela-master-catalog/default/dw8ce254ff/images/products/MM300/Main%20Image_gift%20set.jpg?q=70&sfrm=jpg&sh=720&sm=cut&sw=720"
    ],
    "photoNote": "Фото набора из пяти миниатюр; проверить объём и состав.",
    "warning": "Проверить объём и число миниатюр, оригинальность."
  },
  {
    "id": "etat-libre-dorange-discovery",
    "category": "Ароматы",
    "name": "Etat Libre d’Orange Discovery Kit",
    "rating": 5,
    "price": 3950,
    "description": "Набор пробников экспериментальных унисекс-ароматов французского бренда Etat Libre d’Orange.",
    "url": "https://www.joom.ru/ru/products/6a3ca4ad3b03ae01001a2bc7",
    "linkType": "В магазин",
    "photos": [
      "https://trovemy.com/cdn/shop/files/etat-libre-dorange-discovery-1.webp?v=1779421516&width=1080"
    ],
    "photoNote": "Фото набора из восьми пробников; состав меняется."
  },
  {
    "id": "cocktail-smoker",
    "category": "Кухня",
    "name": "Набор для копчения коктейлей",
    "rating": 5,
    "price": 2255,
    "description": "Насадка-коптильня и щепа для ароматизации напитков дымом; проверить наличие горелки.",
    "url": "https://www.ozon.ru/product/5439858713/",
    "linkType": "В магазин",
    "photos": [
      "https://http2.mlstatic.com/D_NQ_NP_893823-CBT86482599660_062025-O.webp"
    ],
    "photoNote": "Пример коптильни; проверить точную комплектацию.",
    "warning": "Проверить наличие горелки и щепы."
  },
  {
    "id": "inkbird-isv-100w",
    "category": "Кухня",
    "name": "INKBIRD ISV-100W",
    "rating": 4,
    "price": 7980,
    "description": "Погружной термостат с Wi-Fi для приготовления продуктов в воде при заданной температуре.",
    "url": "https://inkbird-russia.ru/catalog/sous-vide/su-vid-inkbird-isv-100w/",
    "linkType": "В магазин",
    "photos": [
      "https://www.inkbird.com/cdn/shop/files/ISV-100W_31df1e2a-8d94-48dc-99db-a48f20cff049.jpg?v=1768379235&width=1200"
    ],
    "warning": "Есть более новая модель ISV-200RU.",
    "alternative": "Су-вид"
  },
  {
    "id": "inkbird-isv-200ru",
    "category": "Кухня",
    "name": "INKBIRD ISV-200RU",
    "rating": 5,
    "price": 7030,
    "description": "Погружной термостат для су-вида: точный контроль температуры воды при длительном приготовлении.",
    "url": "https://inkbird-russia.ru/catalog/sous-vide/",
    "linkType": "Ассортимент",
    "photos": [
      "https://grilltaltet.se/cdn/shop/files/71ABurrfe8L._AC_SL1500_1220x1220_crop_center_531eef08-d616-4853-b8c7-63c8594d1de9.webp?v=1769856589&width=1946"
    ],
    "photoNote": "Фото международной версии ISV-200W; уточнить российскую комплектацию.",
    "alternative": "Су-вид"
  },
  {
    "id": "kitfort-kt-1503-2",
    "category": "Кухня",
    "name": "Kitfort KT-1503-2",
    "rating": 5,
    "price": 3150,
    "description": "Вакуумный упаковщик для продуктов, заготовок и приготовления в технике су-вид.",
    "url": "https://www.vseinstrumenti.ru/product/vakuumator-kitfort-kt-1503-2-2490494/",
    "linkType": "В магазин",
    "photos": [
      "https://cdn.vseinstrumenti.ru/images/goods/skladskoe-oborudovanie-i-tehnika-dlya-sklada/upakovochnoe-i-fasovochnoe-oborudovanie/2490494/560x504/55732178.jpg"
    ]
  },
  {
    "id": "philips-gozero-viva",
    "category": "Кухня",
    "name": "Philips GoZero Viva",
    "rating": 5,
    "price": 9894,
    "description": "Настольный карбонатор для приготовления газированной воды из обычной питьевой воды со сменным баллоном CO₂.",
    "url": "https://www.ozon.ru/product/2034738083/",
    "linkType": "В магазин",
    "photos": [
      "https://img.pchome.com.tw/cs/items/DMACA9A900FMWPI/000001_1665540649.jpg"
    ],
    "warning": "Нужен комплект с баллоном CO₂."
  },
  {
    "id": "kitfort-kt-1815",
    "category": "Кухня",
    "name": "Kitfort КТ-1815",
    "rating": 5,
    "price": 9790,
    "description": "Настольный льдогенератор, который формирует кубики льда; резервуар для воды 2,2 л.",
    "url": "https://market.yandex.ru/card/ldogenerator-kitfort-kt-1815/102167898785",
    "linkType": "В магазин",
    "photos": [
      "https://kitfort.ru/upload/iblock/196/2875hu9jq528wt9u0rm3fdgiie27mff1.jpg"
    ],
    "warning": "Нужен именно КТ-1815, не КТ-1812.",
    "additionalLinks": [
      [
        "Технопарк",
        "https://www.technopark.ru/kitfort-kt-1815-784643/"
      ]
    ],
    "priceNote": "Цена по индексу Маркета с Яндекс Пэй; без скидки в той же карточке — 13 990 ₽."
  },
  {
    "id": "kitfort-kt-1812",
    "category": "Кухня",
    "name": "Kitfort КТ-1812",
    "rating": 1,
    "price": 7058,
    "description": "Компактный льдогенератор с полым льдом.",
    "url": "https://market.yandex.ru/card/ldogenerator-kitfort-kt-1812/102216312066",
    "linkType": "В магазин",
    "photos": []
  },
  {
    "id": "rolife-magic-house",
    "category": "Впечатления",
    "name": "Rolife Magic House Book Nook",
    "rating": 4,
    "price": 3490,
    "description": "Деревянный конструктор миниатюрной волшебной улочки с подсветкой для книжной полки.",
    "url": "https://motionlamps.ru/product/derevyannyj-konstruktor-knizhnyj-ugolok-volshebnyj-dom-robotime-rolife-magic-house/",
    "linkType": "В магазин",
    "photos": [
      "https://www.robotimeonline.com/cdn/shop/files/b6ab5f511f18382d452e06aaf5d113cf.jpg?v=1723703051&width=1200"
    ]
  },
  {
    "id": "glassbaker-certificate",
    "category": "Впечатления",
    "name": "GlassBaker",
    "rating": 5,
    "price": 3800,
    "description": "Подарочный сертификат на мастер-класс в московской студии стекла: лэмпворк, фьюзинг, витраж или мозаика.",
    "url": "https://glassbaker.art/study/certificate/",
    "linkType": "В магазин",
    "photos": [
      "https://vitrazh-tiffani.ru/images/p4.webp"
    ],
    "photoNote": "Пример работы в технике витража; формат занятия выбирает получатель.",
    "warning": "Мастерская предлагает лэмпворк, фьюзинг, витраж и мозаику, а не классическое выдувание стекла.",
    "priceNote": "Рекомендуемый номинал сертификата на сайте студии — от 3 800 ₽."
  }
];
const catalogPacks = [
  {
    "name": "Набор техногика",
    "rating": 5,
    "items": [
      "ulanzi-tc001",
      "m5stack-cardputer-adv"
    ]
  },
  {
    "name": "Набор путешественника",
    "rating": 4,
    "items": [
      "alpaka-tech-case-mini-v2",
      "nitecore-tini-2"
    ]
  },
  {
    "name": "Парфюмерное приключение",
    "rating": 5,
    "items": [
      "essential-parfums-discovery",
      "etat-libre-dorange-discovery"
    ]
  },
  {
    "name": "Домашняя лаборатория",
    "rating": 4,
    "items": [
      "pinecil-v2",
      "esp32-starter-kit"
    ]
  },
  {
    "name": "Продвинутая гигиена",
    "rating": 4,
    "items": [
      "oclean-x-pro-digital",
      "curaprox-ctc203-cs1006"
    ]
  },
  {
    "name": "Домашний коктейльный бар",
    "rating": 5,
    "items": [
      "kitfort-kt-1815",
      "cocktail-smoker"
    ]
  },
  {
    "name": "Цифровой кочевник",
    "rating": 4,
    "items": [
      "glinet-beryl-7",
      "ugreen-nexode-100w"
    ]
  },
  {
    "name": "Домашняя фабрика лимонадов",
    "rating": 5,
    "items": [
      "philips-gozero-viva",
      "kitfort-kt-1815"
    ]
  },
  {
    "name": "Молекулярная кухня",
    "rating": 5,
    "items": [
      "inkbird-isv-200ru",
      "kitfort-kt-1503-2"
    ]
  }
];
