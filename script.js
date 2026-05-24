document.addEventListener('DOMContentLoaded', function() {

const HOTEL_CENTRAL = {
  name:"Отель Центральный",
  address:"ул. Кремлёвская, 2, Казань",
  coords:[55.796600,49.112800],
  price:"от 4 500 ₽/ночь",
  image:"images/hotel-central.jpg"
};
const HOTEL_KREMLIN = {
  name:"Отель Казанский Кремль",
  address:"ул. Кремлёвская, 12, Казань",
  coords:[55.799000,49.108000],
  price:"от 6 500 ₽/ночь",
  image:"images/hotel-kremlin.jpg"
};

const PT = {
  kremlin:      [55.797661, 49.106815],
  suyumbike:    [55.800499, 49.105182],
  kul_sharif:   [55.798333, 49.105278],
  sobor:        [55.799350, 49.113214],
  tatar:        [55.798014, 49.107285],
  black_lake:   [55.794722, 49.118611],
  ushkova:      [55.791749, 49.120830],
  lenin:        [55.794697, 49.123491],
  palace:       [55.800426, 49.111931],
  naberezhnaya: [55.803828, 49.116763],
  uram:         [55.804850, 49.145737],
  gorky:        [55.798935, 49.147745],
  korston:      [55.793959, 49.149579],
  bauman:       [55.792422, 49.111534],
  chakchak:     [55.782100, 49.112450],
  sloboda:      [55.780833, 49.112222],
  tea:          [55.781221, 49.115478],
  kaban:        [55.776600, 49.123600],
  kamala:       [55.770655, 49.129538],
  park1000:     [55.783500, 49.123600],
  kolco:        [55.787714, 49.122166],
  port:         [55.773170, 49.091520],
  sviyazhsk:    [55.772168, 48.658783],
  damba:        [55.805761, 49.102003],
  kazan_c:      [55.812780, 49.108330],
  itle:         [55.817013, 49.106596],
  riviera:      [55.814281, 49.131882],
  zdorovye:     [55.793700, 49.112660],
  innopolis:    [55.752085, 48.744618],
  tukay:        [55.785556, 49.124722],
  pobeda:       [55.750000, 49.207778],
  ometevo:      [55.761000, 49.212700],
  yujniy:       [55.769312, 49.216655],
  mega:         [55.780909, 49.213025],
};

const WATER_ROUTE = [
  [55.773,49.091],[55.769,49.075],[55.762,49.050],[55.754,49.010],
  [55.748,48.975],[55.745,48.940],[55.748,48.900],[55.754,48.860],
  [55.760,48.820],[55.763,48.780],[55.765,48.740],[55.769,48.700],
  [55.772,48.658]
];

const routesData = {
  3:{
    name:"«Сердце Казани»",
    hotel: HOTEL_CENTRAL,
    dailyRoutes:[
      {
        label:"День 1 · Историческая Казань", transport:"пешком",
        points:[
          HOTEL_CENTRAL.coords, PT.kremlin, PT.suyumbike, PT.kul_sharif,
          PT.sobor, PT.tatar, PT.black_lake, PT.ushkova,
          PT.lenin, HOTEL_CENTRAL.coords
        ]
      },
      {
        label:"День 2 · Пешеходная тропа", transport:"пешком",
        points:[
          HOTEL_CENTRAL.coords, PT.palace, PT.naberezhnaya,
          PT.uram, PT.gorky, PT.korston, HOTEL_CENTRAL.coords
        ]
      },
      {
        label:"День 3 · Старая Казань", transport:"пешком",
        points:[
          HOTEL_CENTRAL.coords, PT.bauman, PT.chakchak, PT.sloboda,
          PT.tea, PT.kaban, PT.kamala, PT.park1000,
          PT.kolco, HOTEL_CENTRAL.coords
        ]
      }
    ],
    attractions:[
      {name:"Казанский Кремль",emoji:"🏛️",coords:PT.kremlin,address:"ул. Кремль, 2",price:"Единый билет: 1 500 ₽",duration:"4 ч",history:"Главная крепость Казани, объект ЮНЕСКО. Более тысячи лет истории: булгарское городище, золотоордынская крепость и русский форпост. Вход на территорию бесплатный. Для посещения всех выставок — Единый билет 1 500 ₽.",image:"images/kremlin.jpg"},
      {name:"Башня Сююмбике",emoji:"🏛️",coords:PT.suyumbike,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"20 мин",history:"«Падающая» башня XVII века высотой 58 м. Наклонена почти на 2 метра от вертикали. Символ города и памятник последней казанской царице.",image:"images/suumbike.jpg"},
      {name:"Мечеть Кул-Шариф",emoji:"🏛️",coords:PT.kul_sharif,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"30 мин",history:"Главная соборная мечеть Казани, восстановленная в 2005 году. Белоснежные минареты стали главным символом современного города.",image:"images/kul_sharif.jpg"},
      {name:"Благовещенский собор",emoji:"🏛️",coords:PT.sobor,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"20 мин",history:"Первый православный собор Казани, заложенный в 1552 году по приказу Ивана Грозного. Уникальный памятник русской архитектуры XVI века.",image:"images/sobor.jpg"},
      {name:"Ресторан-музей TATAR",emoji:"🍽️",coords:PT.tatar,address:"ул. Кремлёвская, 15",price:"Средний чек: 800–1 500 ₽",duration:"1.5 ч",history:"Уникальное место, где татарская кухня встречается с историей. Интерьер воссоздаёт атмосферу татарского дома XIX века.",image:"images/tatar.jpg"},
      {name:"Парк «Чёрное озеро»",emoji:"🌳",coords:PT.black_lake,address:"ул. Дзержинского, 1",price:"Бесплатно",duration:"20 мин",history:"Уютный городской парк в центре Казани с живописным прудом и старинными аллеями. Любимое место отдыха горожан.",image:"images/black-lake.jpg"},
      {name:"Музей-дом Ушковой",emoji:"🏛️",coords:PT.ushkova,address:"ул. Кремлёвская, 33",price:"300 ₽",duration:"60 мин",history:"Особняк начала XX века в стиле эклектики. Внутри — роскошные интерьеры с элементами готики, рококо и мавританского стиля.",image:"images/ushkova.jpg"},
      {name:"Памятник Ленину у КФУ",emoji:"🏛️",coords:PT.lenin,address:"ул. Кремлёвская, 18",price:"Бесплатно",duration:"10 мин",history:"Знаменитый памятник у главного корпуса Казанского федерального университета — одного из старейших университетов России (1804).",image:"images/lenin.jpg"},
      {name:"Дворец земледельцев",emoji:"🏛️",coords:PT.palace,address:"пл. Тысячелетия, 1",price:"Бесплатно",duration:"20 мин",history:"Грандиозное здание 2010 года с бронзовым деревом 20 м в центре фасада. Особенно эффектно в вечерней подсветке.",image:"images/palace.jpg"},
      {name:"Кремлёвская набережная",emoji:"🌳",coords:PT.naberezhnaya,address:"Кремлёвская набережная",price:"Бесплатно",duration:"1.5–2 ч",history:"Живописная набережная вдоль Казанки с видом на Кремль. Одно из лучших мест для прогулок и фотографий. На всём протяжении — зоны питания.",image:"images/naberezhnaya.jpg"},
      {name:"Урам-парк",emoji:"🌳",coords:PT.uram,address:"ул. Право-Булачная, 1",price:"Бесплатно",duration:"30 мин",history:"Современное общественное пространство в центре города. Лаунж-зоны, фонтаны и арт-объекты прямо у стен Кремля.",image:"images/uram.jpg"},
      {name:"ЦПКиО им. Горького",emoji:"🌳",coords:PT.gorky,address:"ул. Ершова, 1А",price:"Бесплатно",duration:"1 ч",history:"Один из старейших парков Казани, основан в 1929 году. Аттракционы, тихие аллеи и летние кафе.",image:"images/gorky.jpg"},
      {name:"ТЦ Корстон, ресторан «На крыше»",emoji:"🛍️",coords:PT.korston,address:"ул. Николая Ершова, 1А",price:"Средний чек: 1 000–2 000 ₽",duration:"1.5–2 ч",history:"Панорамный ресторан на высоте с видом на Казань. Отличное место завершить день с видом на закат над городом.",image:"images/korston.jpg"},
      {name:"Улица Баумана",emoji:"🏛️",coords:PT.bauman,address:"ул. Баумана, Казань",price:"Бесплатно",duration:"30 мин",history:"Главная пешеходная улица Казани длиной 1,5 км — казанский Арбат. Старинные особняки, уличные скульптуры и кафе.",image:"images/baumana.jpeg"},
      {name:"Музей чак-чака",emoji:"🏛️",coords:PT.chakchak,address:"ул. Парижской Коммуны, 18",price:"800 ₽",duration:"40 мин",history:"Единственный в мире музей, посвящённый знаменитому татарскому лакомству. Мастер-классы и дегустация.",image:"images/chakchak.jpg"},
      {name:"Старо-Татарская слобода",emoji:"🏛️",coords:PT.sloboda,address:"ул. Каюма Насыри, Казань",price:"Бесплатно",duration:"1 ч",history:"Исторический район с татарскими домами XIX века, мечетями и медресе. Живая летопись татарской культуры.",image:"images/staro-tatarskaya.jpg"},
      {name:"Музей чая",emoji:"🏛️",coords:PT.tea,address:"ул. Кави Наджми, 8",price:"500 ₽",duration:"60 мин",history:"Интерактивный музей с историей чайной культуры Казани и традициями татарского чаепития. Дегустация включена.",image:"images/tea.jpg"},
      {name:"Озеро Кабан",emoji:"🌳",coords:PT.kaban,address:"набережная озера Кабан",price:"Бесплатно",duration:"1 ч",history:"Система из трёх озёр в центре города. По легенде, на дне хранятся сокровища Казанского ханства. Благоустроенная набережная.",image:"images/ozero-kaban.jpg"},
      {name:"Новый театр им. Г. Камала",emoji:"🏛️",coords:PT.kamala,address:"ул. Татарстан, 1",price:"Бесплатно (осмотр снаружи)",duration:"30 мин",history:"Современное здание главного татарского театра на берегу озера Кабан. Архитектурная достопримечательность 2024 года.",image:"images/kamala.jpg"},
      {name:"Парк тысячелетия",emoji:"🌳",coords:PT.park1000,address:"ул. Татарстан, 4",price:"Бесплатно",duration:"30 мин",history:"Парк, разбитый к 1000-летию Казани в 2005 году. Фонтаны, скульптуры и открытые площадки для отдыха.",image:"images/millenium.jpg"},
      {name:"ТЦ Кольцо",emoji:"🛍️",coords:PT.kolco,address:"ул. Петербургская, 1",price:"Бесплатно",duration:"2 ч",history:"Один из главных торговых центров города в историческом центре Казани. Более 200 магазинов и ресторанов.",image:"images/kolco.jpg"}
    ]
  },

  5:{
    name:"«Легенды и современность»",
    hotel: HOTEL_KREMLIN,
    dailyRoutes:[
      {
        label:"День 1 · Историческая Казань", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.kremlin, PT.suyumbike, PT.kul_sharif,
          PT.sobor, PT.tatar, PT.black_lake, PT.ushkova,
          PT.lenin, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 2 · Пешеходная тропа", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.palace, PT.naberezhnaya,
          PT.uram, PT.gorky, PT.korston, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 3 · Старая Казань", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.bauman, PT.chakchak, PT.sloboda,
          PT.tea, PT.kaban, PT.kamala, PT.park1000,
          PT.kolco, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 4 · Остров-град Свияжск",
        transport:"пешком + теплоход (2 ч) · билет 900 ₽",
        segments:[
          {type:"walk", points:[HOTEL_KREMLIN.coords, PT.port]},
          {type:"water", points:[PT.port, ...WATER_ROUTE, PT.sviyazhsk]},
          {type:"water", points:[PT.sviyazhsk, ...WATER_ROUTE.slice().reverse(), PT.port]},
          {type:"walk", points:[PT.port, HOTEL_KREMLIN.coords]}
        ]
      },
      {
        label:"День 5 · Взгляд на Казань", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.damba, PT.kazan_c,
          PT.itle, PT.riviera, PT.naberezhnaya, HOTEL_KREMLIN.coords
        ]
      }
    ],
    attractions:[
      {name:"Казанский Кремль",emoji:"🏛️",coords:PT.kremlin,address:"ул. Кремль, 2",price:"Единый билет: 1 500 ₽",duration:"4 ч",history:"Главная крепость Казани, объект ЮНЕСКО. Более тысячи лет истории. Вход на территорию бесплатный. Единый билет на все выставки — 1 500 ₽.",image:"images/kremlin.jpg"},
      {name:"Башня Сююмбике",emoji:"🏛️",coords:PT.suyumbike,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"20 мин",history:"«Падающая» башня XVII века высотой 58 м. Символ города и памятник последней казанской царице.",image:"images/suumbike.jpg"},
      {name:"Мечеть Кул-Шариф",emoji:"🏛️",coords:PT.kul_sharif,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"30 мин",history:"Главная мечеть Казани, восстановленная в 2005 году. Белоснежные минареты — символ современного города.",image:"images/kul_sharif.jpg"},
      {name:"Благовещенский собор",emoji:"🏛️",coords:PT.sobor,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"20 мин",history:"Первый православный собор Казани (1552). Уникальный памятник архитектуры XVI века.",image:"images/sobor.jpg"},
      {name:"Ресторан-музей TATAR",emoji:"🍽️",coords:PT.tatar,address:"ул. Кремлёвская, 15",price:"Средний чек: 800–1 500 ₽",duration:"1.5 ч",history:"Татарская кухня в интерьере XIX века. Уникальный ресторан-музей.",image:"images/tatar.jpg"},
      {name:"Парк «Чёрное озеро»",emoji:"🌳",coords:PT.black_lake,address:"ул. Дзержинского, 1",price:"Бесплатно",duration:"20 мин",history:"Уютный парк с прудом в центре Казани. Любимое место отдыха горожан.",image:"images/black-lake.jpg"},
      {name:"Музей-дом Ушковой",emoji:"🏛️",coords:PT.ushkova,address:"ул. Кремлёвская, 33",price:"300 ₽",duration:"60 мин",history:"Особняк начала XX века с роскошными интерьерами в стиле эклектики.",image:"images/ushkova.jpg"},
      {name:"Памятник Ленину у КФУ",emoji:"🏛️",coords:PT.lenin,address:"ул. Кремлёвская, 18",price:"Бесплатно",duration:"10 мин",history:"Памятник у главного корпуса КФУ — одного из старейших университетов России.",image:"images/lenin.jpg"},
      {name:"Дворец земледельцев",emoji:"🏛️",coords:PT.palace,address:"пл. Тысячелетия, 1",price:"Бесплатно",duration:"20 мин",history:"Неоклассическое здание 2010 года с бронзовым деревом 20 м.",image:"images/palace.jpg"},
      {name:"Кремлёвская набережная",emoji:"🌳",coords:PT.naberezhnaya,address:"Кремлёвская набережная",price:"Бесплатно",duration:"1.5–2 ч",history:"Набережная вдоль Казанки с видом на Кремль. Зоны питания на всём протяжении.",image:"images/naberezhnaya.jpg"},
      {name:"Урам-парк",emoji:"🌳",coords:PT.uram,address:"ул. Право-Булачная, 1",price:"Бесплатно",duration:"30 мин",history:"Современное пространство с фонтанами и арт-объектами у стен Кремля.",image:"images/uram.jpg"},
      {name:"ЦПКиО им. Горького",emoji:"🌳",coords:PT.gorky,address:"ул. Ершова, 1А",price:"Бесплатно",duration:"1 ч",history:"Один из старейших парков Казани (1929). Аттракционы и тихие аллеи.",image:"images/gorky.jpg"},
      {name:"ТЦ Корстон, ресторан «На крыше»",emoji:"🛍️",coords:PT.korston,address:"ул. Николая Ершова, 1А",price:"Средний чек: 1 000–2 000 ₽",duration:"1.5–2 ч",history:"Панорамный ресторан с видом на закат над Казанью.",image:"images/korston.jpg"},
      {name:"Улица Баумана",emoji:"🏛️",coords:PT.bauman,address:"ул. Баумана, Казань",price:"Бесплатно",duration:"30 мин",history:"Главная пешеходная улица Казани — казанский Арбат.",image:"images/baumana.jpeg"},
      {name:"Музей чак-чака",emoji:"🏛️",coords:PT.chakchak,address:"ул. Парижской Коммуны, 18",price:"800 ₽",duration:"40 мин",history:"Единственный в мире музей татарского лакомства с мастер-классами.",image:"images/chakchak.jpg"},
      {name:"Старо-Татарская слобода",emoji:"🏛️",coords:PT.sloboda,address:"ул. Каюма Насыри, Казань",price:"Бесплатно",duration:"1 ч",history:"Исторический татарский квартал XIX века с мечетями и медресе.",image:"images/staro-tatarskaya.jpg"},
      {name:"Музей чая",emoji:"🏛️",coords:PT.tea,address:"ул. Кави Наджми, 8",price:"500 ₽",duration:"60 мин",history:"Музей чайной культуры Казани с дегустацией.",image:"images/tea.jpg"},
      {name:"Озеро Кабан",emoji:"🌳",coords:PT.kaban,address:"набережная озера Кабан",price:"Бесплатно",duration:"1 ч",history:"Система озёр с набережной. По легенде, на дне — сокровища ханства.",image:"images/ozero-kaban.jpg"},
      {name:"Новый театр им. Г. Камала",emoji:"🏛️",coords:PT.kamala,address:"ул. Татарстан, 1",price:"Бесплатно (осмотр снаружи)",duration:"30 мин",history:"Новое здание главного татарского театра (2024) на берегу Кабана.",image:"images/kamala.jpg"},
      {name:"Парк тысячелетия",emoji:"🌳",coords:PT.park1000,address:"ул. Татарстан, 4",price:"Бесплатно",duration:"30 мин",history:"Парк к 1000-летию Казани с фонтанами и скульптурами.",image:"images/millenium.jpg"},
      {name:"ТЦ Кольцо",emoji:"🛍️",coords:PT.kolco,address:"ул. Петербургская, 1",price:"Бесплатно",duration:"2 ч",history:"Главный ТЦ в историческом центре. Более 200 магазинов и ресторанов.",image:"images/kolco.jpg"},
      {name:"Речной порт Казани",emoji:"⛴️",coords:PT.port,address:"ул. Девятаева, 1",price:"Билет на теплоход: 900 ₽",duration:"2 ч",history:"Отсюда отправляются теплоходы. Путь до Свияжска — 2 часа в одну сторону.",image:"images/port.jpg"},
      {name:"Остров-град Свияжск",emoji:"🏙️",coords:PT.sviyazhsk,address:"Зеленодольский район РТ",price:"Единый билет: 800 ₽",duration:"4 ч",history:"Остров-музей под открытым небом, основан Иваном Грозным в 1551 году. Монастыри, церкви и деревянная застройка XVI–XIX веков. Объект ЮНЕСКО. Вход на территорию бесплатный, Единый билет на музеи — 800 ₽.",image:"images/sviyazhsk.jpg"},
      {name:"Кремлёвская дамба",emoji:"🌳",coords:PT.damba,address:"Кремлёвская дамба, Казань",price:"Бесплатно",duration:"30 мин",history:"Живописная дамба, соединяющая берега Казанки. Отсюда открываются потрясающие виды на Кремль, Центр семьи «Казан» и просторы Волги. Популярное место для прогулок и фотосессий.",image:"images/damba.jpg"},
      {name:"Центр семьи «Казан»",emoji:"🏙️",coords:PT.kazan_c,address:"Кремлёвская дамба, 1",price:"Смотровая: 200 ₽",duration:"45 мин",history:"Здание в форме казана — символа татарской кухни. Смотровая площадка на высоте 50 м открывает панорамный вид на Казань и Волгу.",image:"images/kazan-center.jpg"},
      {name:"Ресторан ИТЛЕ",emoji:"🍽️",coords:PT.itle,address:"ул. Сибгата Хакима, 2",price:"Средний чек: 1 500–2 200 ₽",duration:"1.5–2 ч",history:"Ресторан современной татарской кухни с панорамным видом на реку.",image:"images/itle.jpg"},
      {name:"Ривьера, колесо обозрения «Вокруг света»",emoji:"🌳",coords:PT.riviera,address:"ул. Сибгата Хакима, 8",price:"500 ₽",duration:"20 мин",history:"Колесо обозрения высотой 65 метров в парке Ривьера. Лучший вид на Казань и слияние Казанки с Волгой.",image:"images/riviera.jpg"}
    ]
  },

  7:{
    name:"«Большое путешествие»",
    hotel: HOTEL_KREMLIN,
    dailyRoutes:[
      {
        label:"День 1 · Историческая Казань", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.kremlin, PT.suyumbike, PT.kul_sharif,
          PT.sobor, PT.tatar, PT.black_lake, PT.ushkova,
          PT.lenin, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 2 · Пешеходная тропа", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.palace, PT.naberezhnaya,
          PT.uram, PT.gorky, PT.korston, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 3 · Старая Казань", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.bauman, PT.chakchak, PT.sloboda,
          PT.tea, PT.kaban, PT.kamala, PT.park1000,
          PT.kolco, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 4 · Остров-град Свияжск",
        transport:"пешком + теплоход (2 ч) · билет 900 ₽",
        segments:[
          {type:"walk", points:[HOTEL_KREMLIN.coords, PT.port]},
          {type:"water", points:[PT.port, ...WATER_ROUTE, PT.sviyazhsk]},
          {type:"water", points:[PT.sviyazhsk, ...WATER_ROUTE.slice().reverse(), PT.port]},
          {type:"walk", points:[PT.port, HOTEL_KREMLIN.coords]}
        ]
      },
      {
        label:"День 5 · Взгляд на Казань", transport:"пешком",
        points:[
          HOTEL_KREMLIN.coords, PT.damba, PT.kazan_c,
          PT.itle, PT.riviera, PT.naberezhnaya, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 6 · Иннополис",
        transport:"автобус (1.5 ч) · билет 300 ₽",
        points:[
          HOTEL_KREMLIN.coords, PT.zdorovye, PT.innopolis,
          PT.zdorovye, HOTEL_KREMLIN.coords
        ]
      },
      {
        label:"День 7 · Шопинг",
        transport:"метро (30 мин) · билет 46 ₽",
        points:[
          HOTEL_KREMLIN.coords, PT.tukay, PT.pobeda,
          PT.ometevo, PT.yujniy, PT.mega,
          PT.pobeda, PT.tukay, HOTEL_KREMLIN.coords
        ]
      }
    ],
    attractions:[
      {name:"Казанский Кремль",emoji:"🏛️",coords:PT.kremlin,address:"ул. Кремль, 2",price:"Единый билет: 1 500 ₽",duration:"4 ч",history:"Главная крепость Казани, объект ЮНЕСКО. Более тысячи лет истории. Единый билет на все выставки — 1 500 ₽.",image:"images/kremlin.jpg"},
      {name:"Башня Сююмбике",emoji:"🏛️",coords:PT.suyumbike,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"20 мин",history:"«Падающая» башня XVII века, символ Казани.",image:"images/suumbike.jpg"},
      {name:"Мечеть Кул-Шариф",emoji:"🏛️",coords:PT.kul_sharif,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"30 мин",history:"Главная мечеть Татарстана, восстановленная в 2005 году.",image:"images/kul_sharif.jpg"},
      {name:"Благовещенский собор",emoji:"🏛️",coords:PT.sobor,address:"ул. Кремль, 2 (территория Кремля)",price:"Бесплатно",duration:"20 мин",history:"Первый православный собор Казани (1552).",image:"images/sobor.jpg"},
      {name:"Ресторан-музей TATAR",emoji:"🍽️",coords:PT.tatar,address:"ул. Кремлёвская, 15",price:"Средний чек: 800–1 500 ₽",duration:"1.5 ч",history:"Татарская кухня в интерьере XIX века.",image:"images/tatar.jpg"},
      {name:"Парк «Чёрное озеро»",emoji:"🌳",coords:PT.black_lake,address:"ул. Дзержинского, 1",price:"Бесплатно",duration:"20 мин",history:"Уютный парк с прудом в центре Казани.",image:"images/black-lake.jpg"},
      {name:"Музей-дом Ушковой",emoji:"🏛️",coords:PT.ushkova,address:"ул. Кремлёвская, 33",price:"300 ₽",duration:"60 мин",history:"Особняк начала XX века с роскошными интерьерами.",image:"images/ushkova.jpg"},
      {name:"Памятник Ленину у КФУ",emoji:"🏛️",coords:PT.lenin,address:"ул. Кремлёвская, 18",price:"Бесплатно",duration:"10 мин",history:"Памятник у главного корпуса КФУ.",image:"images/lenin.jpg"},
      {name:"Дворец земледельцев",emoji:"🏛️",coords:PT.palace,address:"пл. Тысячелетия, 1",price:"Бесплатно",duration:"20 мин",history:"Неоклассическое здание 2010 года с бронзовым деревом 20 м.",image:"images/palace.jpg"},
      {name:"Кремлёвская набережная",emoji:"🌳",coords:PT.naberezhnaya,address:"Кремлёвская набережная",price:"Бесплатно",duration:"1.5–2 ч",history:"Набережная вдоль Казанки с видом на Кремль и зонами питания.",image:"images/naberezhnaya.jpg"},
      {name:"Урам-парк",emoji:"🌳",coords:PT.uram,address:"ул. Право-Булачная, 1",price:"Бесплатно",duration:"30 мин",history:"Современное пространство с арт-объектами у стен Кремля.",image:"images/uram.jpg"},
      {name:"ЦПКиО им. Горького",emoji:"🌳",coords:PT.gorky,address:"ул. Ершова, 1А",price:"Бесплатно",duration:"1 ч",history:"Один из старейших парков Казани (1929).",image:"images/gorky.jpg"},
      {name:"ТЦ Корстон, ресторан «На крыше»",emoji:"🛍️",coords:PT.korston,address:"ул. Николая Ершова, 1А",price:"Средний чек: 1 000–2 000 ₽",duration:"1.5–2 ч",history:"Панорамный ресторан с видом на Казань.",image:"images/korston.jpg"},
      {name:"Улица Баумана",emoji:"🏛️",coords:PT.bauman,address:"ул. Баумана, Казань",price:"Бесплатно",duration:"30 мин",history:"Главная пешеходная улица Казани — казанский Арбат.",image:"images/baumana.jpeg"},
      {name:"Музей чак-чака",emoji:"🏛️",coords:PT.chakchak,address:"ул. Парижской Коммуны, 18",price:"800 ₽",duration:"40 мин",history:"Единственный в мире музей татарского лакомства.",image:"images/chakchak.jpg"},
      {name:"Старо-Татарская слобода",emoji:"🏛️",coords:PT.sloboda,address:"ул. Каюма Насыри, Казань",price:"Бесплатно",duration:"1 ч",history:"Исторический татарский квартал XIX века.",image:"images/staro-tatarskaya.jpg"},
      {name:"Музей чая",emoji:"🏛️",coords:PT.tea,address:"ул. Кави Наджми, 8",price:"500 ₽",duration:"60 мин",history:"Музей чайной культуры с дегустацией.",image:"images/tea.jpg"},
      {name:"Озеро Кабан",emoji:"🌳",coords:PT.kaban,address:"набережная озера Кабан",price:"Бесплатно",duration:"1 ч",history:"Система озёр с набережной в центре города.",image:"images/ozero-kaban.jpg"},
      {name:"Новый театр им. Г. Камала",emoji:"🏛️",coords:PT.kamala,address:"ул. Татарстан, 1",price:"Бесплатно (осмотр снаружи)",duration:"30 мин",history:"Новое здание главного татарского театра (2024).",image:"images/kamala.jpg"},
      {name:"Парк тысячелетия",emoji:"🌳",coords:PT.park1000,address:"ул. Татарстан, 4",price:"Бесплатно",duration:"30 мин",history:"Парк к 1000-летию Казани с фонтанами.",image:"images/millenium.jpg"},
      {name:"ТЦ Кольцо",emoji:"🛍️",coords:PT.kolco,address:"ул. Петербургская, 1",price:"Бесплатно",duration:"2 ч",history:"Главный ТЦ в историческом центре Казани.",image:"images/kolco.jpg"},
      {name:"Речной порт Казани",emoji:"⛴️",coords:PT.port,address:"ул. Девятаева, 1",price:"Билет на теплоход: 900 ₽",duration:"2 ч",history:"Отправная точка теплоходов. До Свияжска — 2 часа.",image:"images/port.jpg"},
      {name:"Остров-град Свияжск",emoji:"🏙️",coords:PT.sviyazhsk,address:"Зеленодольский район РТ",price:"Единый билет: 800 ₽",duration:"4 ч",history:"Остров-музей, основан в 1551 году. Объект ЮНЕСКО. Вход бесплатный, Единый билет — 800 ₽.",image:"images/sviyazhsk.jpg"},
      {name:"Кремлёвская дамба",emoji:"🌳",coords:PT.damba,address:"Кремлёвская дамба, Казань",price:"Бесплатно",duration:"30 мин",history:"Живописная дамба, соединяющая берега Казанки. Потрясающие виды на Кремль и Центр семьи «Казан». Популярное место для прогулок.",image:"images/damba.jpg"},
      {name:"Центр семьи «Казан»",emoji:"🏙️",coords:PT.kazan_c,address:"Кремлёвская дамба, 1",price:"Смотровая: 200 ₽",duration:"45 мин",history:"Здание-казан со смотровой площадкой на высоте 50 м.",image:"images/kazan-center.jpg"},
      {name:"Ресторан ИТЛЕ",emoji:"🍽️",coords:PT.itle,address:"ул. Сибгата Хакима, 2",price:"Средний чек: 1 500–2 200 ₽",duration:"1.5–2 ч",history:"Ресторан современной татарской кухни с видом на реку.",image:"images/itle.jpg"},
      {name:"Ривьера, колесо обозрения «Вокруг света»",emoji:"🌳",coords:PT.riviera,address:"ул. Сибгата Хакима, 8",price:"500 ₽",duration:"20 мин",history:"Колесо обозрения 65 м с лучшим видом на Казань и Волгу.",image:"images/riviera.jpg"},
      {name:"Комбинат «Здоровье» (остановка автобуса)",emoji:"🚌",coords:PT.zdorovye,address:"ул. Кремлёвская, 1",price:"Билет до Иннополиса: 300 ₽",duration:"1.5 ч",history:"Остановка автобуса до Иннополиса. Время в пути 1,5 часа.",image:"images/bus-stop.jpg"},
      {name:"Иннополис",emoji:"🏙️",coords:PT.innopolis,address:"г. Иннополис, Республика Татарстан",price:"Бесплатно",duration:"3 ч",history:"Первый в России город-технополис (2015). Университет Иннополис, студенческий кампус, жилой квартал ZION, детский сад и школа.",image:"images/innopolis.jpg"},
      {name:"Ст. метро «Площадь им. Г. Тукая»",emoji:"🚌",coords:PT.tukay,address:"ул. Пушкина, 2",price:"Стоимость проезда: 46 ₽",duration:"5 мин",history:"Станция метро в центре Казани. До ст. Проспект Победы — 30 минут.",image:"images/metro-tukay.jpg"},
      {name:"Ст. метро «Проспект Победы»",emoji:"🚌",coords:PT.pobeda,address:"пр. Победы, Казань",price:"Стоимость проезда: 46 ₽",duration:"5 мин",history:"Конечная станция казанского метро. Рядом — ТРЦ Южный, МЕГА и Омётьевский лес.",image:"images/metro-pobeda.jpg"},
      {name:"Горкинско-Ометьевский лес",emoji:"🌳",coords:PT.ometevo,address:"ул. Даурская, Казань",price:"Бесплатно",duration:"2 ч",history:"Природный парк в черте города. Сосновые аллеи, беговые и велодорожки, места для пикников.",image:"images/ometevo.jpg"},
      {name:"ТРЦ Южный",emoji:"🛍️",coords:PT.yujniy,address:"пр. Победы, 141",price:"Бесплатно",duration:"3 ч",history:"Крупный торгово-развлекательный центр на юге Казани. Кинотеатр, фудкорт, магазины.",image:"images/yujniy.jpeg"},
      {name:"ТЦ МЕГА",emoji:"🛍️",coords:PT.mega,address:"пр. Победы, 141а",price:"Бесплатно",duration:"3 ч",history:"Один из крупнейших ТЦ Казани. Более 200 магазинов.",image:"images/mega.jpg"}
    ]
  }
};

const DAY_COLORS=['#00e5ff','#ff6b6b','#ffd166','#6bff9e','#c77dff','#ff9f1c','#72ddf7'];

document.getElementById('startButton').onclick=()=>
  document.getElementById('chooseSection').scrollIntoView({behavior:'smooth'});

document.getElementById('backBtn').onclick=closeMap;

let mapInstance=null;

document.querySelectorAll('.route-card').forEach(card=>{
  card.addEventListener('click',()=>openMap(parseInt(card.dataset.days)));
});

function openMap(days){
  const data=routesData[days];
  document.getElementById('routeName').textContent=data.name;
  document.getElementById('routeDays').textContent=`📅 ${days} ${days===3?'дня':'дней'} • Казань`;
  document.getElementById('mapPage').classList.add('active');
  document.body.style.overflow='hidden';
  setTimeout(()=>buildMap(data,days),60);
}

function closeMap(){
  document.getElementById('mapPage').classList.remove('active');
  document.body.style.overflow='';
  if(mapInstance){mapInstance.remove();mapInstance=null;}
  // Return to route selection, not hero
  document.getElementById('chooseSection').scrollIntoView({behavior:'instant'});
}

function buildMap(data,days){
  if(mapInstance){mapInstance.remove();}
  const map=L.map('map').setView([55.7963,49.1080],13);
  mapInstance=map;
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'© OpenStreetMap',maxZoom:18
  }).addTo(map);

  async function drawRoute(dr,idx){
    const color=DAY_COLORS[idx%DAY_COLORS.length];

    if(dr.segments){
      for(let i=0;i<dr.segments.length;i++){
        const seg=dr.segments[i];
        await drawSegment(seg.type, seg.points, color, dr, idx, i===0);
      }
      return;
    }

    if(!dr.points||dr.points.length<2)return;

    if(dr.isWater){
      const latLngs=dr.points.map(p=>[p[0],p[1]]);
      const line=L.polyline(latLngs,{
        color,weight:5,opacity:.9,
        dashArray:'8 12',lineCap:'round',lineJoin:'round'
      }).addTo(map);
      bindRouteTip(line,dr,idx,color);
      return;
    }

    const coords=dr.points.map(p=>p[1]+','+p[0]).join(';');
    const url='https://router.project-osrm.org/route/v1/foot/'+coords+'?overview=full&geometries=geojson';
    let latLngs;
    try{
      const res=await fetch(url);
      if(!res.ok) throw new Error('osrm '+res.status);
      const json=await res.json();
      if(!json.routes||!json.routes[0]) throw new Error('no route');
      latLngs=json.routes[0].geometry.coordinates.map(c=>[c[1],c[0]]);
    }catch(e){
      console.warn('OSRM fallback day '+(idx+1),e.message);
      latLngs=dr.points.map(p=>[p[0],p[1]]);
    }
    const line=L.polyline(latLngs,{
      color,weight:6,opacity:.95,
      dashArray:'14 10',lineCap:'round',lineJoin:'round'
    }).addTo(map);
    bindRouteTip(line,dr,idx,color);
  }

  function bindRouteTip(line,dr,idx,color,segType){
    const icon=segType==='water'?'⛴️':(dr.isWater?'⛴️':'🚶');
    const tip=`<div style="font-size:13px;line-height:1.6;padding:3px 6px;"><b>${dr.label||('День '+(idx+1))}</b><br>${icon} ${dr.transport}</div>`;
    line.bindTooltip(tip,{sticky:true,direction:'top'});
    line.on('mouseover',()=>line.setStyle({color:'#aaff00',weight:10,dashArray:'16 8',opacity:1}));
    line.on('mouseout', ()=>line.setStyle({color,weight:segType==='water'?5:6,dashArray:segType==='water'?'8 12':'14 10',opacity:.95}));
  }

  async function drawSegment(type, points, color, dr, idx, addTooltip){
    if(!points||points.length<2) return;
    let latLngs;
    if(type==='water'){
      latLngs=points.map(p=>[p[0],p[1]]);
      const line=L.polyline(latLngs,{
        color,weight:5,opacity:.9,
        dashArray:'8 12',lineCap:'round',lineJoin:'round'
      }).addTo(map);
      if(addTooltip) bindRouteTip(line,dr,idx,color,'water');
      else {
        const tip=`<div style="font-size:13px;line-height:1.6;padding:3px 6px;"><b>${dr.label}</b><br>⛴️ ${dr.transport}</div>`;
        line.bindTooltip(tip,{sticky:true,direction:'top'});
        line.on('mouseover',()=>line.setStyle({color:'#aaff00',weight:8,dashArray:'10 8',opacity:1}));
        line.on('mouseout', ()=>line.setStyle({color,weight:5,dashArray:'8 12',opacity:.9}));
      }
    } else {
      const coords=points.map(p=>p[1]+','+p[0]).join(';');
      const url='https://router.project-osrm.org/route/v1/foot/'+coords+'?overview=full&geometries=geojson';
      try{
        const res=await fetch(url);
        if(!res.ok) throw new Error('osrm '+res.status);
        const json=await res.json();
        if(!json.routes||!json.routes[0]) throw new Error('no route');
        latLngs=json.routes[0].geometry.coordinates.map(c=>[c[1],c[0]]);
      }catch(e){
        console.warn('OSRM walk segment fallback',e.message);
        latLngs=points.map(p=>[p[0],p[1]]);
      }
      const line=L.polyline(latLngs,{
        color,weight:6,opacity:.95,
        dashArray:'14 10',lineCap:'round',lineJoin:'round'
      }).addTo(map);
      if(addTooltip) bindRouteTip(line,dr,idx,color,'walk');
      else {
        const tip=`<div style="font-size:13px;line-height:1.6;padding:3px 6px;"><b>${dr.label}</b><br>🚶 ${dr.transport}</div>`;
        line.bindTooltip(tip,{sticky:true,direction:'top'});
        line.on('mouseover',()=>line.setStyle({color:'#aaff00',weight:10,dashArray:'16 8',opacity:1}));
        line.on('mouseout', ()=>line.setStyle({color,weight:6,dashArray:'14 10',opacity:.95}));
      }
    }
  }

  data.dailyRoutes.forEach((dr,idx)=>drawRoute(dr,idx));

  function makeIcon(emoji,isHotel){
    return L.divIcon({
      html:`<div class="big-marker${isHotel?' hotel-marker':''}">${emoji}</div>`,
      iconSize:[54,54],iconAnchor:[27,27],className:''
    });
  }

  const modal=document.getElementById('infoModal');
  const closeBtn=document.getElementById('closeModalBtn');

  function openModal(obj,isHotel){
    document.getElementById('modalTitle').textContent=obj.name;
    document.getElementById('modalAddress').textContent=obj.address||'';
    if(isHotel){
      document.getElementById('modalHistory').textContent='';
      document.getElementById('modalDuration').textContent='';
      document.getElementById('modalPrice').textContent='💳 '+obj.price;
    } else {
      document.getElementById('modalHistory').textContent=obj.history||'';
      document.getElementById('modalDuration').textContent=obj.duration?'🕒 Продолжительность посещения: '+obj.duration:'';
      document.getElementById('modalPrice').textContent=obj.price?'💰 '+obj.price:'';
    }
    document.getElementById('modalImage').src=obj.image||'';
    document.getElementById('modalImage').alt=obj.name;
    modal.classList.add('open');
  }

  closeBtn.onclick=()=>modal.classList.remove('open');
  modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.remove('open');});

  data.attractions.forEach(attr=>{
    const m=L.marker(attr.coords,{icon:makeIcon(attr.emoji||'🏛️',false)}).addTo(map);
    m.bindTooltip(`<div style="font-size:14px;font-weight:600;padding:2px 6px;">${attr.emoji||''} ${attr.name}</div>`,
      {sticky:true,direction:'top',offset:[0,-22]});
    m.on('click',()=>openModal(attr,false));
  });

  const h=data.hotel;
  const hm=L.marker(h.coords,{icon:makeIcon('🏨',true)}).addTo(map);
  hm.bindTooltip(`🏨 ${h.name}`,{sticky:true,direction:'top'});
  hm.on('click',()=>openModal(h,true));
}

});