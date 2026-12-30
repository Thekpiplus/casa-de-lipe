import fs from 'node:fs'
import path from 'node:path'

const L = (en, th, zh) => ({ en, th, zh })

const catalog = {
  'logo-casa.webp': L(
    'Casa De Lipe logo with three ocean waves',
    'โลโก้ Casa De Lipe ลายคลื่นทะเลสามเส้น',
    'Casa De Lipe 标志，三条海浪图案',
  ),
  'the-kpi-plus-logo.webp': L(
    'The KPI Plus logo',
    'โลโก้ The KPI Plus',
    'The KPI Plus 标志',
  ),
  'wave.webp': L('Casa De Lipe wave motif', 'ลายคลื่นของ Casa De Lipe', 'Casa De Lipe 海浪图案'),
  'wave-mask.webp': L('Casa De Lipe wave mask graphic', 'กราฟิกลายคลื่น Casa De Lipe', 'Casa De Lipe 海浪遮罩图形'),
  'icon-private-beach.webp': L(
    'Icon of a palm tree above waves for private beach access',
    'ไอคอนต้นปาล์มเหนือคลื่น สำหรับทางลงหาดส่วนตัว',
    '棕榈树与海浪图标，代表私人海滩通道',
  ),
  'icon-ten-villas.webp': L(
    'Icon of a beach hut and palm for the ten pool villas',
    'ไอคอนบ้านชายหาดและต้นปาล์ม สำหรับพูลวิลล่าสิบหลัง',
    '海滩小屋与棕榈图标，代表十栋泳池别墅',
  ),
  'icon-ten-pool-villas.webp': L(
    'Icon representing ten private pool villas',
    'ไอคอนแทนพูลวิลล่าส่วนตัวสิบหลัง',
    '代表十栋私人泳池别墅的图标',
  ),
  'icon-heart-tarutao.webp': L(
    'Heart and wave icon for Tarutao National Park',
    'ไอคอนหัวใจและคลื่น สำหรับอุทยานแห่งชาติตะรุเตา',
    '心形与海浪图标，代表达鲁岛国家公园',
  ),

  'hero-aerial.webp': L(
    'Aerial view of Casa De Lipe white villas on the rocky sunset shore of Koh Lipe',
    'ภาพมุมสูงของวิลล่าสีขาว Casa De Lipe บนชายฝั่งหินฝั่งพระอาทิตย์ตก เกาะหลีเป๊ะ',
    'Casa De Lipe 白色别墅坐落在丽贝岛日落岩岸的航拍画面',
  ),
  'hero-slide-2.webp': L(
    'Infinity pool and red loungers at Casa De Lipe overlooking the Andaman Sea',
    'สระอินฟินิตี้และเก้าอี้อาบแดดสีแดงที่ Casa De Lipe มองเห็นทะเลอันดามัน',
    'Casa De Lipe 无边泳池与红色躺椅，远眺安达曼海',
  ),
  'hero-slide-3.webp': L(
    'Infinity pool edge at Casa De Lipe facing the sea and distant islands',
    'ขอบสระอินฟินิตี้ที่ Casa De Lipe หันออกสู่ทะเลและเกาะไกล',
    'Casa De Lipe 无边泳池边缘，面向大海与远岛',
  ),
  'hero-slide-4.webp': L(
    'Guest relaxing in a bright Casa De Lipe villa bedroom with garden doors',
    'แขกพักผ่อนในห้องนอนวิลล่า Casa De Lipe ที่สว่าง มีประตูเปิดสู่สวน',
    '客人在 Casa De Lipe 明亮别墅卧室中休憩，门外是花园',
  ),
  'hero-slide-5.webp': L(
    'Guest in a private plunge pool on a wooden deck at Casa De Lipe',
    'แขกลงเล่นน้ำในสระส่วนตัวบนระเบียงไม้ที่ Casa De Lipe',
    '客人在 Casa De Lipe 木甲板私人泳池中戏水',
  ),
  'contact-hero.webp': L(
    'Aerial view of Casa De Lipe villas and private beach on Koh Lipe',
    'ภาพมุมสูงของวิลล่าและหาดส่วนตัว Casa De Lipe บนเกาะหลีเป๊ะ',
    'Casa De Lipe 别墅与私人海滩的航拍，位于丽贝岛',
  ),
  'gallery-hero.webp': L(
    'White hillside buildings of Casa De Lipe above the shoreline',
    'อาคารสีขาวบนเนินของ Casa De Lipe เหนือชายฝั่ง',
    'Casa De Lipe 山坡上的白色建筑，俯瞰海岸',
  ),
  'about-architecture.webp': L(
    'Contemporary white architecture of Casa De Lipe above turquoise water',
    'สถาปัตยกรรมร่วมสมัยสีขาวของ Casa De Lipe เหนือน้ำทะเลสีฟ้าใส',
    'Casa De Lipe 白色当代建筑，下方是清澈碧海',
  ),
  'story.webp': L(
    'Family villa bedroom at Casa De Lipe with twin beds and red cushions',
    'ห้องนอนวิลล่าครอบครัวที่ Casa De Lipe มีเตียงคู่และหมอนสีแดง',
    'Casa De Lipe 家庭别墅卧室，双床配红色靠垫',
  ),
  'staff.webp': L(
    'Aerial view of Casa De Lipe resort buildings along the Koh Lipe coast',
    'ภาพมุมสูงของอาคารรีสอร์ต Casa De Lipe ตามแนวชายฝั่งเกาะหลีเป๊ะ',
    'Casa De Lipe 度假村建筑沿丽贝岛海岸的航拍',
  ),
  'parallax-clear-kayak.webp': L(
    'Clear kayaks in shallow turquoise water off Casa De Lipe, Koh Lipe',
    'คายัคใสในน้ำตื้นสีฟ้าใสหน้า Casa De Lipe เกาะหลีเป๊ะ',
    'Casa De Lipe 丽贝岛浅滩碧水中的透明皮划艇',
  ),
  'offers-header.webp': L(
    'Infinity pool at sunset with a guest in the water at Casa De Lipe',
    'สระอินฟินิตี้ยามพระอาทิตย์ตก มีแขกลงเล่นน้ำที่ Casa De Lipe',
    'Casa De Lipe 日落时分的无边泳池，客人在水中',
  ),
  'offers-hero.webp': L(
    'Casa De Lipe pool deck with red chairs facing the ocean',
    'ระเบียงสระ Casa De Lipe พร้อมเก้าอี้สีแดงหันสู่ทะเล',
    'Casa De Lipe 泳池甲板与面向大海的红色座椅',
  ),
  'offers-content.webp': L(
    'Private plunge pool and red chairs on a Casa De Lipe villa deck',
    'สระส่วนตัวและเก้าอี้สีแดงบนระเบียงวิลล่า Casa De Lipe',
    'Casa De Lipe 别墅甲板上的私人泳池与红色座椅',
  ),
  'events-header.webp': L(
    'Sunset over the infinity pool deck at Casa De Lipe, Koh Lipe',
    'พระอาทิตย์ตกเหนือระเบียงสระอินฟินิตี้ที่ Casa De Lipe เกาะหลีเป๊ะ',
    'Casa De Lipe 丽贝岛无边泳池甲板的日落',
  ),
  'events-content.webp': L(
    'Beach dining table set with red chairs overlooking the Andaman Sea',
    'โต๊ะอาหารริมหาดพร้อมเก้าอี้สีแดง มองเห็นทะเลอันดามัน',
    '海滩餐桌配红色座椅，眺望安达曼海',
  ),
  'experiences-header.webp': L(
    'Guest swimming in the infinity pool at Casa De Lipe',
    'แขกว่ายน้ำในสระอินฟินิตี้ที่ Casa De Lipe',
    '客人在 Casa De Lipe 无边泳池中游泳',
  ),
  'exp-kayaking.webp': L(
    'Clear-bottom kayak on turquoise water near Casa De Lipe, Koh Lipe',
    'คายัคพื้นใสบนน้ำสีฟ้าใสใกล้ Casa De Lipe เกาะหลีเป๊ะ',
    'Casa De Lipe 丽贝岛附近碧水上的透明底皮划艇',
  ),
  'exp-massage.webp': L(
    'Spa massage treatment prepared for guests at Casa De Lipe',
    'การนวดสปาที่เตรียมไว้สำหรับแขกที่ Casa De Lipe',
    '为 Casa De Lipe 客人准备的水疗按摩',
  ),
  'exp-island-tour-join.webp': L(
    'Longtail boats on the Andaman Sea during a Koh Lipe island tour',
    'เรือหางยาวในทะเลอันดามันระหว่างทัวร์เกาะหลีเป๊ะ',
    '丽贝岛跳岛游中安达曼海上的长尾船',
  ),
  'exp-island-tour-private.webp': L(
    'Private island-hopping boat trip around Koh Lipe and nearby islands',
    'ทริปเรือส่วนตัวรอบเกาะหลีเป๊ะและเกาะใกล้เคียง',
    '丽贝岛及邻近岛屿的私人跳岛船程',
  ),
  'exp-sunset-catamaran.webp': L(
    'Sunset catamaran cruise on the Andaman Sea from Casa De Lipe',
    'ล่องเรือใบคาตามารันยามพระอาทิตย์ตกในทะเลอันดามันจาก Casa De Lipe',
    '从 Casa De Lipe 出发的安达曼海日落双体船巡游',
  ),
  'wedding-western.webp': L(
    'Western beach wedding setup with white drapes at Casa De Lipe',
    'การจัดงานแต่งแบบตะวันตกพร้อมผ้าม่านสีขาวที่ Casa De Lipe',
    'Casa De Lipe 西式海滩婚礼布置，配白色帷幔',
  ),
  'wedding-thai.webp': L(
    'Sunset infinity pool at Casa De Lipe for a Thai serenity wedding',
    'สระอินฟินิตี้ยามพระอาทิตย์ตกที่ Casa De Lipe สำหรับงานแต่งไทย',
    'Casa De Lipe 日落无边泳池，用于泰式宁静婚礼',
  ),
  'highlight-private-beach.webp': L(
    'White-sand private beach and turquoise water at Casa De Lipe',
    'หาดส่วนตัวทรายขาวและน้ำทะเลสีฟ้าใสที่ Casa De Lipe',
    'Casa De Lipe 白色沙滩私人海滩与碧蓝海水',
  ),
  'highlight-private-beach-2.webp': L(
    'Guest walking along the private beach at Casa De Lipe, Koh Lipe',
    'แขกเดินเล่นบนหาดส่วนตัวที่ Casa De Lipe เกาะหลีเป๊ะ',
    '客人走在 Casa De Lipe 丽贝岛私人海滩上',
  ),
  'highlight-walking-street.webp': L(
    'Welcome to Koh Lipe sign on the island Walking Street',
    'ป้าย Welcome to Koh Lipe บนถนนคนเดินของเกาะ',
    '丽贝岛步行街上的 Welcome to Koh Lipe 标牌',
  ),
  'highlight-koh-kai.webp': L(
    'Rocky headland and beach at nearby Koh Kai, seen from a Lipe day trip',
    'แหลมหินและชายหาดเกาะไข่ใกล้เคียง จากทริปวันเดียวจากหลีเป๊ะ',
    '丽贝岛一日游所见附近ไข่岛'.replace('ไข่', '凯'),
  ),
  'villas-header-1.webp': L(
    'Family villa bedroom with twin beds opening to a Casa De Lipe terrace',
    'ห้องนอนวิลล่าครอบครัวเตียงคู่ เปิดสู่ระเบียง Casa De Lipe',
    '家庭别墅双床卧室，通向 Casa De Lipe 露台',
  ),
  'villas-header-2.webp': L(
    'Private pool on a Casa De Lipe villa deck with tropical trees',
    'สระส่วนตัวบนระเบียงวิลล่า Casa De Lipe ท่ามกลางต้นไม้เขตร้อน',
    'Casa De Lipe 别墅甲板上的私人泳池与热带树木',
  ),
  'villas-header-3.webp': L(
    'Guest in a villa plunge pool overlooking the sea at Casa De Lipe',
    'แขกในสระวิลล่าที่มองเห็นทะเลที่ Casa De Lipe',
    '客人在 Casa De Lipe 别墅泳池中，眺望大海',
  ),
  'villas-header-4.webp': L(
    'Guest seated by a private villa pool with an ocean view at Casa De Lipe',
    'แขกนั่งข้างสระวิลล่าส่วนตัวพร้อมวิวทะเลที่ Casa De Lipe',
    '客人坐在 Casa De Lipe 私人别墅泳池边，享有海景',
  ),
  'villas-header-5.webp': L(
    'Family guests relaxing on villa beds at Casa De Lipe',
    'ครอบครัวพักผ่อนบนเตียงวิลล่าที่ Casa De Lipe',
    '家庭客人在 Casa De Lipe 别墅床上休憩',
  ),

  'honeymoon-oceanfront-villa-with-private-pool-home.webp': L(
    'Honeymoon Oceanfront Villa with private pool at Casa De Lipe',
    'วิลล่าฮันนีมูนริมทะเลพร้อมสระส่วนตัวที่ Casa De Lipe',
    'Casa De Lipe 蜜月海滨私人泳池别墅',
  ),
  'honeymoon-oceanfront-villa-with-private-pool.webp': L(
    'Private plunge pool of the Honeymoon Oceanfront Villa facing the Andaman Sea',
    'สระส่วนตัวของวิลล่าฮันนีมูนริมทะเลหันสู่ทะเลอันดามัน',
    '蜜月海滨别墅私人泳池，面向安达曼海',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-slide-3.webp': L(
    'Red lounge chair on the oceanfront deck of the Honeymoon Oceanfront Villa',
    'เก้าอี้อาบแดดสีแดงบนระเบียงของวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅海景甲板上的红色躺椅',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-1.webp': L(
    'King bed with red pillows in the Honeymoon Oceanfront Villa',
    'เตียงคิงไซส์พร้อมหมอนสีแดงในวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅中的特大床与红色靠枕',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-6.webp': L(
    'Bedroom of the Honeymoon Oceanfront Villa opening to the private pool',
    'ห้องนอนวิลล่าฮันนีมูนริมทะเลเปิดสู่สระส่วนตัว',
    '蜜月海滨别墅卧室，通向私人泳池',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-7.webp': L(
    'Wooden deck, red chair, and private pool at the Honeymoon Oceanfront Villa',
    'ระเบียงไม้ เก้าอี้สีแดง และสระส่วนตัวที่วิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅木甲板、红色座椅与私人泳池',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-8.webp': L(
    'Guest relaxing on the Honeymoon Oceanfront Villa deck above the sea',
    'แขกพักผ่อนบนระเบียงวิลล่าฮันนีมูนริมทะเลเหนือทะเล',
    '客人在蜜月海滨别墅甲板上休憩，下方是大海',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-9.webp': L(
    'Bathroom vanity with teal accent wall in the Honeymoon Oceanfront Villa',
    'อ่างล้างหน้าพร้อมผนังสีเขียวน้ำทะเลในวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅浴室洗手台与湖绿色墙面',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-10.webp': L(
    'Shower with glass louvres looking toward the pool in the Honeymoon Oceanfront Villa',
    'ห้องอาบน้ำบานเกล็ดกระจกมองไปทางสระในวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅淋浴间玻璃百叶，望向泳池',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-11.webp': L(
    'Private indoor-outdoor pool terrace of the Honeymoon Oceanfront Villa',
    'ระเบียงสระในร่มกึ่งกลางแจ้งของวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅室内外相连的泳池露台',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-12.webp': L(
    'Guest in the private pool of the Honeymoon Oceanfront Villa',
    'แขกในสระส่วนตัวของวิลล่าฮันนีมูนริมทะเล',
    '客人在蜜月海滨别墅私人泳池中',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-13.webp': L(
    'King bed facing the balcony of the Honeymoon Oceanfront Villa',
    'เตียงคิงไซส์หันสู่ระเบียงของวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅特大床面向阳台',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-14.webp': L(
    'Bedroom interior with lattice screen in the Honeymoon Oceanfront Villa',
    'ภายในห้องนอนพร้อมฉากลายตารางในวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅卧室与格栅屏风',
  ),
  'honeymoon-oceanfront-villa-with-private-pool-photo-15.webp': L(
    'Breakfast tray by the private pool of the Honeymoon Oceanfront Villa',
    'ถาดอาหารเช้าข้างสระส่วนตัวของวิลล่าฮันนีมูนริมทะเล',
    '蜜月海滨别墅私人泳池旁的早餐托盘',
  ),

  'honeymoon-ocean-view-villa-with-private-pool.webp': L(
    'Honeymoon Ocean View Villa bedroom with red cushions at Casa De Lipe',
    'ห้องนอนวิลล่าฮันนีมูนวิวทะเลพร้อมหมอนสีแดงที่ Casa De Lipe',
    'Casa De Lipe 蜜月海景别墅卧室与红色靠垫',
  ),
  'honeymoon-ocean-view-villa-with-private-pool-slide-3.webp': L(
    'Private pool and ocean view from the Honeymoon Ocean View Villa deck',
    'สระส่วนตัวและวิวทะเลจากระเบียงวิลล่าฮันนีมูนวิวทะเล',
    '蜜月海景别墅甲板上的私人泳池与海景',
  ),
  'honeymoon-ocean-view-villa-with-private-pool-photo-1.webp': L(
    'Bathroom vanity of the Honeymoon Ocean View Villa',
    'อ่างล้างหน้าของวิลล่าฮันนีมูนวิวทะเล',
    '蜜月海景别墅浴室洗手台',
  ),
  'honeymoon-ocean-view-villa-with-private-pool-photo-2.webp': L(
    'Shower with pool view in the Honeymoon Ocean View Villa',
    'ห้องอาบน้ำมองเห็นสระในวิลล่าฮันนีมูนวิวทะเล',
    '蜜月海景别墅淋浴间，可见泳池',
  ),
  'honeymoon-ocean-view-villa-with-private-pool-photo-3.webp': L(
    'King bed and balcony doors in the Honeymoon Ocean View Villa',
    'เตียงคิงไซส์และประตูระเบียงในวิลล่าฮันนีมูนวิวทะเล',
    '蜜月海景别墅特大床与阳台门',
  ),
  'honeymoon-ocean-view-villa-with-private-pool-photo-4.webp': L(
    'Guest standing in the Honeymoon Ocean View Villa looking toward the sea',
    'แขกยืนในวิลล่าฮันนีมูนวิวทะเล มองออกไปทางทะเล',
    '客人站在蜜月海景别墅中望向大海',
  ),

  'deluxe-ocean-view-villa-with-private-pool.webp': L(
    'Deluxe Ocean View Villa bedroom with lattice headboard at Casa De Lipe',
    'ห้องนอนวิลล่าดีลักซ์วิวทะเลพร้อมหัวเตียงลายตารางที่ Casa De Lipe',
    'Casa De Lipe 豪华海景别墅卧室与格栅床头',
  ),
  'deluxe-ocean-view-villa-with-private-pool-slide-3.webp': L(
    'Private pool terrace of the Deluxe Ocean View Villa',
    'ระเบียงสระส่วนตัวของวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅私人泳池露台',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-1.webp': L(
    'Bathroom vanity of the Deluxe Ocean View Villa',
    'อ่างล้างหน้าของวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅浴室洗手台',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-2.webp': L(
    'Shower overlooking the pool in the Deluxe Ocean View Villa',
    'ห้องอาบน้ำมองเห็นสระในวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅淋浴间，俯瞰泳池',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-3.webp': L(
    'Red armchair and side table in the Deluxe Ocean View Villa',
    'เก้าอี้เท้าแขนสีแดงและโต๊ะข้างในวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅中的红色扶手椅与边几',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-4.webp': L(
    'King bed with red cushions in the Deluxe Ocean View Villa',
    'เตียงคิงไซส์พร้อมหมอนสีแดงในวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅特大床与红色靠垫',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-5.webp': L(
    'Bedroom opening to the balcony of the Deluxe Ocean View Villa',
    'ห้องนอนเปิดสู่ระเบียงของวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅卧室通向阳台',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-6.webp': L(
    'Guest reading on the bed in the Deluxe Ocean View Villa',
    'แขกอ่านหนังสือบนเตียงในวิลล่าดีลักซ์วิวทะเล',
    '客人在豪华海景别墅床上阅读',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-7.webp': L(
    'Private pool surrounded by trees at the Deluxe Ocean View Villa',
    'สระส่วนตัวรายล้อมด้วยต้นไม้ที่วิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅被树木环绕的私人泳池',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-8.webp': L(
    'Guest in the private pool of the Deluxe Ocean View Villa',
    'แขกในสระส่วนตัวของวิลล่าดีลักซ์วิวทะเล',
    '客人在豪华海景别墅私人泳池中',
  ),
  'deluxe-ocean-view-villa-with-private-pool-photo-9.webp': L(
    'Twin beds in the Deluxe Ocean View Villa',
    'เตียงคู่ในวิลล่าดีลักซ์วิวทะเล',
    '豪华海景别墅中的双床',
  ),

  'family-ocean-view-villa-with-private-pool.webp': L(
    'Family Ocean View Villa bedroom with twin beds at Casa De Lipe',
    'ห้องนอนวิลล่าครอบครัววิวทะเลพร้อมเตียงคู่ที่ Casa De Lipe',
    'Casa De Lipe 家庭海景别墅双床卧室',
  ),
  'family-ocean-view-villa-with-private-pool-photo-1.webp': L(
    'Bathroom vanity of the Family Ocean View Villa',
    'อ่างล้างหน้าของวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅浴室洗手台',
  ),
  'family-ocean-view-villa-with-private-pool-photo-2.webp': L(
    'Shower with pool view in the Family Ocean View Villa',
    'ห้องอาบน้ำมองเห็นสระในวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅淋浴间，可见泳池',
  ),
  'family-ocean-view-villa-with-private-pool-photo-3.webp': L(
    'Twin beds with red pillows in the Family Ocean View Villa',
    'เตียงคู่พร้อมหมอนสีแดงในวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅双床与红色靠枕',
  ),
  'family-ocean-view-villa-with-private-pool-photo-4.webp': L(
    'Private pool and balcony of the Family Ocean View Villa',
    'สระส่วนตัวและระเบียงของวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅私人泳池与阳台',
  ),
  'family-ocean-view-villa-with-private-pool-photo-5.webp': L(
    'Family guests on the beds of the Family Ocean View Villa',
    'ครอบครัวบนเตียงของวิลล่าครอบครัววิวทะเล',
    '家庭客人在家庭海景别墅床上',
  ),
  'family-ocean-view-villa-with-private-pool-b.webp': L(
    'Family Ocean View Villa interior with twin beds and lattice screen',
    'ภายในวิลล่าครอบครัววิวทะเล เตียงคู่และฉากลายตาราง',
    '家庭海景别墅室内，双床与格栅屏风',
  ),
  'family-ocean-view-villa-with-private-pool-b-slide-3.webp': L(
    'Family villa terrace and private pool overlooking greenery at Casa De Lipe',
    'ระเบียงวิลล่าครอบครัวและสระส่วนตัว มองเห็นต้นไม้ที่ Casa De Lipe',
    'Casa De Lipe 家庭别墅露台与私人泳池，望向绿树',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-1.webp': L(
    'Bathroom vanity of the Family Ocean View Villa',
    'อ่างล้างหน้าของวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅浴室洗手台',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-2.webp': L(
    'Shower with louvre windows in the Family Ocean View Villa',
    'ห้องอาบน้ำหน้าต่างบานเกล็ดในวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅带百叶窗的淋浴间',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-3.webp': L(
    'Family bedroom with ceiling fan in the Family Ocean View Villa',
    'ห้องนอนครอบครัวพร้อมพัดลมเพดานในวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅带吊扇的家庭卧室',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-4.webp': L(
    'Family relaxing on the villa terrace at Casa De Lipe',
    'ครอบครัวพักผ่อนบนระเบียงวิลล่าที่ Casa De Lipe',
    '家人在 Casa De Lipe 别墅露台上休憩',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-5.webp': L(
    'Private pool of the Family Ocean View Villa with sea view',
    'สระส่วนตัวของวิลล่าครอบครัววิวทะเลพร้อมวิวทะเล',
    '家庭海景别墅私人泳池与海景',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-6.webp': L(
    'Guest in the private pool of the Family Ocean View Villa',
    'แขกในสระส่วนตัวของวิลล่าครอบครัววิวทะเล',
    '客人在家庭海景别墅私人泳池中',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-7.webp': L(
    'Covered terrace and pool of the Family Ocean View Villa',
    'ระเบียงมีหลังคาและสระของวิลล่าครอบครัววิวทะเล',
    '家庭海景别墅有顶露台与泳池',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-8.webp': L(
    'Balcony view from the Family Ocean View Villa toward the coast',
    'วิวจากระเบียงวิลล่าครอบครัววิวทะเลสู่ชายฝั่ง',
    '从家庭海景别墅阳台望向海岸',
  ),
  'family-ocean-view-villa-with-private-pool-b-photo-9.webp': L(
    'Family on the beds of the Family Ocean View Villa',
    'ครอบครัวบนเตียงของวิลล่าครอบครัววิวทะเล',
    '家人在家庭海景别墅床上',
  ),
}

const deck = {
  'the-deck-1.webp': L(
    'Outdoor dining terrace at The Deck restaurant, Casa De Lipe',
    'ระเบียงรับประทานอาหารกลางแจ้งที่ร้าน The Deck, Casa De Lipe',
    'Casa De Lipe The Deck 餐厅户外用餐露台',
  ),
  'the-deck-2.webp': L(
    'Rattan chairs and tables on The Deck overlooking the pool',
    'เก้าอี้และโต๊ะหวายที่ The Deck มองเห็นสระ',
    'The Deck 藤椅餐桌，望向泳池',
  ),
  'the-deck-3.webp': L(
    'Seaside dining tables at The Deck with red cushions',
    'โต๊ะอาหารริมทะเลที่ The Deck พร้อมเบาะสีแดง',
    'The Deck 海边餐桌与红色坐垫',
  ),
  'the-deck-photo-1.webp': L(
    'Breakfast spread with eggs, pastries, and fruit at The Deck',
    'ชุดอาหารเช้า มีไข่ ขนม และผลไม้ที่ The Deck',
    'The Deck 早餐拼盘，含鸡蛋、糕点与水果',
  ),
  'the-deck-photo-2.webp': L(
    'Thai stir-fry with rice served at The Deck',
    'ผัดไทยเสิร์ฟพร้อมข้าวที่ The Deck',
    'The Deck 供应的泰式炒菜配米饭',
  ),
  'the-deck-photo-3.webp': L(
    'Scallop pasta dish at The Deck restaurant',
    'พาสต้าหอยเชลล์ที่ร้าน The Deck',
    'The Deck 餐厅的扇贝意面',
  ),
  'the-deck-photo-4.webp': L(
    'Spicy Thai stir-fry with rice at The Deck',
    'ผัดเผ็ดเสิร์ฟพร้อมข้าวที่ The Deck',
    'The Deck 的香辣泰式炒菜配米饭',
  ),
  'the-deck-photo-5.webp': L(
    'Pasta with bacon and herbs at The Deck',
    'พาสต้าเบคอนและสมุนไพรที่ The Deck',
    'The Deck 的培根香草意面',
  ),
  'the-deck-photo-6.webp': L(
    'Poolside terrace tables at The Deck, Casa De Lipe',
    'โต๊ะระเบียงริมสระที่ The Deck, Casa De Lipe',
    'Casa De Lipe The Deck 泳池畔露台餐桌',
  ),
  'the-deck-photo-7.webp': L(
    'White restaurant building and terrace seating at The Deck',
    'อาคารร้านสีขาวและที่นั่งระเบียงที่ The Deck',
    'The Deck 白色餐厅建筑与露台座位',
  ),
  'the-deck-photo-8.webp': L(
    'Dining table set for two beside the sea at The Deck',
    'โต๊ะอาหารสำหรับสองที่ริมทะเลที่ The Deck',
    'The Deck 海边双人餐桌布置',
  ),
  'the-deck-photo-9.webp': L(
    'Open-air dining chairs on the white deck at Casa De Lipe',
    'เก้าอี้รับประทานอาหารกลางแจ้งบนระเบียงขาวที่ Casa De Lipe',
    'Casa De Lipe 白色甲板上的露天餐椅',
  ),
  'the-deck-photo-10.webp': L(
    'White-tablecloth dining table on the beach at The Deck',
    'โต๊ะปูผ้าขาวบนหาดที่ The Deck',
    'The Deck 海滩白桌布餐桌',
  ),
  'the-deck-photo-11.webp': L(
    'Poolside tables with red umbrellas at The Deck',
    'โต๊ะริมสระพร้อมร่มสีแดงที่ The Deck',
    'The Deck 泳池边餐桌与红色遮阳伞',
  ),
  'the-deck-photo-12.webp': L(
    'Romantic sunset dinner for two with wine at The Deck',
    'ดินเนอร์โรแมนติกยามพระอาทิตย์ตกสำหรับสองที่ พร้อมไวน์ที่ The Deck',
    'The Deck 日落浪漫双人晚餐与葡萄酒',
  ),
  'the-red-bar.webp': L(
    'Guest at the white counter of The Red Bar, Casa De Lipe',
    'แขกที่เคาน์เตอร์สีขาวของ The Red Bar, Casa De Lipe',
    '客人坐在 Casa De Lipe The Red Bar 白色吧台前',
  ),
  'the-red-bar-2.webp': L(
    'Red bar stools along the bottle shelf at The Red Bar',
    'เก้าอี้บาร์สีแดงเรียงหน้าชั้นขวดที่ The Red Bar',
    'The Red Bar 酒瓶架前的红色吧凳',
  ),
  'the-red-bar-3.webp': L(
    'Red stools and palm plants at The Red Bar counter',
    'เก้าอี้บาร์สีแดงและต้นปาล์มที่เคาน์เตอร์ The Red Bar',
    'The Red Bar 吧台的红色高脚凳与棕榈植物',
  ),
  'the-red-bar-photo-1.webp': L(
    'Wine cabinet and dining table inside The Red Bar',
    'ตู้ไวน์และโต๊ะอาหารภายใน The Red Bar',
    'The Red Bar 内的酒柜与餐桌',
  ),
  'the-red-bar-photo-2.webp': L(
    'Bartender serving a guest at The Red Bar counter',
    'บาร์เทนเดอร์เสิร์ฟแขกที่เคาน์เตอร์ The Red Bar',
    '调酒师在 The Red Bar 吧台为客人服务',
  ),
  'the-red-bar-photo-3.webp': L(
    'Bartender stirring a cocktail at The Red Bar',
    'บาร์เทนเดอร์คนค็อกเทลที่ The Red Bar',
    '调酒师在 The Red Bar 搅拌鸡尾酒',
  ),
  'the-red-bar-photo-4.webp': L(
    'Cocktail being finished with a garnish at The Red Bar',
    'ค็อกเทลที่กำลังตกแต่งที่ The Red Bar',
    'The Red Bar 正在装饰鸡尾酒',
  ),
  'the-red-bar-photo-5.webp': L(
    'Guest with sparkling wine and fresh fruit at The Red Bar',
    'แขกกับสปาร์กลิงไวน์และผลไม้สดที่ The Red Bar',
    '客人在 The Red Bar 享用起泡酒与新鲜水果',
  ),
  'the-red-bar-photo-6.webp': L(
    'Row of red woven bar stools at The Red Bar',
    'แถวเก้าอี้บาร์สานสีแดงที่ The Red Bar',
    'The Red Bar 一排红色编织吧凳',
  ),
}

Object.assign(catalog, deck)

const overview = [
  ['Aerial view of Casa De Lipe villas and kayaks on the private beach', 'ภาพมุมสูงวิลล่า Casa De Lipe และคายัคบนหาดส่วนตัว', 'Casa De Lipe 别墅与私人海滩皮划艇的航拍'],
  ['White hillside resort buildings at Casa De Lipe', 'อาคารรีสอร์ตสีขาวบนเนินที่ Casa De Lipe', 'Casa De Lipe 山坡上的白色度假村建筑'],
  ['The Red Bar terrace with red stools overlooking the sea', 'ระเบียง The Red Bar พร้อมเก้าอี้สีแดงมองเห็นทะเล', 'The Red Bar 露台红色高脚凳，眺望大海'],
  ['Western wedding pavilion beside the pool at Casa De Lipe', 'ศาลาแต่งงานแบบตะวันตกข้างสระที่ Casa De Lipe', 'Casa De Lipe 泳池旁的西式婚礼亭'],
  ['Infinity pool at sunset with boats on the Andaman Sea', 'สระอินฟินิตี้ยามพระอาทิตย์ตก มีเรือในทะเลอันดามัน', '日落无边泳池与安达曼海上的船只'],
  ['Sunset dinner table for two on the Casa De Lipe deck', 'โต๊ะดินเนอร์ยามพระอาทิตย์ตกสำหรับสองที่บนระเบียง Casa De Lipe', 'Casa De Lipe 甲板上的日落双人晚餐桌'],
  ['Curved white sun loungers on the resort terrace', 'เก้าอี้อาบแดดสีขาวทรงโค้งบนระเบียงรีสอร์ต', '度假村露台上的白色弧形躺椅'],
  ['Main swimming pool in front of the white Casa De Lipe building', 'สระว่ายน้ำหลักหน้าอาคารสีขาว Casa De Lipe', 'Casa De Lipe 白色建筑前的主泳池'],
  ['The Red Bar stools framed by palm fronds', 'เก้าอี้ The Red Bar มีใบปาล์มเป็นกรอบ', '棕榈叶框景中的 The Red Bar 高脚凳'],
  ['Dining terrace with rattan chairs facing the ocean', 'ระเบียงอาหารพร้อมเก้าอี้หวายหันสู่ทะเล', '面向大海的藤椅用餐露台'],
  ['Calm Andaman Sea and distant islands from Casa De Lipe', 'ทะเลอันดามันสงบและเกาะไกลจาก Casa De Lipe', '从 Casa De Lipe 望见平静的安达曼海与远岛'],
  ['Private villa plunge pool and red chair on a wooden deck', 'สระวิลล่าส่วนตัวและเก้าอี้สีแดงบนระเบียงไม้', '木甲板上的别墅私人泳池与红色座椅'],
  ['Family villa bedroom with twin beds and lattice wall', 'ห้องนอนวิลล่าครอบครัว เตียงคู่และผนังลายตาราง', '家庭别墅卧室，双床与格栅墙'],
  ['Villa plunge pool surrounded by tropical trees', 'สระวิลล่าท่ามกลางต้นไม้เขตร้อน', '热带树木环绕的别墅泳池'],
  ['King bed with red pillows in a Casa De Lipe villa', 'เตียงคิงไซส์พร้อมหมอนแดงในวิลล่า Casa De Lipe', 'Casa De Lipe 别墅特大床与红色靠枕'],
  ['Red armchair beside a villa window at Casa De Lipe', 'เก้าอี้เท้าแขนสีแดงข้างหน้าต่างวิลล่าที่ Casa De Lipe', 'Casa De Lipe 别墅窗边的红色扶手椅'],
  ['Clear water over rocks on the Koh Lipe shoreline', 'น้ำใสเหนือโขดหินบนชายฝั่งเกาะหลีเป๊ะ', '丽贝岛海岸岩石上的清澈海水'],
  ['Aerial view of Casa De Lipe resort above turquoise water', 'ภาพมุมสูงรีสอร์ต Casa De Lipe เหนือน้ำสีฟ้าใส', 'Casa De Lipe 度假村俯瞰碧海的航拍'],
]
overview.forEach((t, i) => {
  catalog[`gallery-overview-${String(i + 1).padStart(2, '0')}.webp`] = L(...t)
})

const resort = [
  ['White daybed facing the sea at Casa De Lipe', 'เดย์เบดสีขาวหันสู่ทะเลที่ Casa De Lipe', 'Casa De Lipe 面向大海的白色日床'],
  ['View through villa doors to a palm-lined path', 'มองผ่านประตูวิลล่าสู่ทางเดินรายล้อมด้วยปาล์ม', '透过别墅门望向棕榈小径'],
  ['Infinity pool edge, palms, and the Andaman Sea', 'ขอบสระอินฟินิตี้ ต้นปาล์ม และทะเลอันดามัน', '无边泳池边缘、棕榈与安达曼海'],
  ['Sunset framed by a glass railing at Casa De Lipe', 'พระอาทิตย์ตกผ่านราวกระจกที่ Casa De Lipe', 'Casa De Lipe 玻璃栏杆框住的日落'],
  ['Night view of the illuminated pool and resort building', 'ภาพกลางคืนของสระและอาคารรีสอร์ตที่ติดไฟ', '夜间亮灯的泳池与度假村建筑'],
  ['Golden sunset over the sea from Casa De Lipe', 'พระอาทิตย์ตกสีทองเหนือทะเลจาก Casa De Lipe', '从 Casa De Lipe 望见海上金色日落'],
  ['Private beach with kayaks and the white resort above', 'หาดส่วนตัวมีคายัคและรีสอร์ตสีขาวด้านบน', '私人海滩上的皮划艇与上方白色度假村'],
  ['Infinity pool looking out to a boat on the horizon', 'สระอินฟินิตี้มองออกไปเห็นเรือที่ขอบฟ้า', '无边泳池望向地平线上的船只'],
  ['Infinity pool deck with sea and island views', 'ระเบียงสระอินฟินิตี้พร้อมวิวทะเลและเกาะ', '无边泳池甲板，海岛景观'],
  ['Red chairs on a white terrace above the beach', 'เก้าอี้สีแดงบนระเบียงขาวเหนือหาด', '海滩上方白色露台的红色座椅'],
  ['Tropical trees framing the white Casa De Lipe building', 'ต้นไม้เขตร้อนโอบอาคารสีขาว Casa De Lipe', '热带树木环绕 Casa De Lipe 白色建筑'],
  ['Long swimming pool beside the white hillside rooms', 'สระว่ายน้ำยาวข้างห้องพักสีขาวบนเนิน', '白色山坡客房旁的长泳池'],
  ['Red lounge chair and infinity pool facing open sea', 'เก้าอี้อาบแดดสีแดงและสระอินฟินิตี้หันสู่ทะเลเปิด', '红色躺椅与面向开阔大海的无边泳池'],
  ['White loungers and red chairs around the pool', 'เก้าอี้อาบแดดขาวและเก้าอี้แดงรอบสระ', '泳池周围的白色躺椅与红色座椅'],
  ['Pool terrace with red chairs and tropical trees', 'ระเบียงสระพร้อมเก้าอี้แดงและต้นไม้เขตร้อน', '泳池露台、红色座椅与热带树木'],
  ['Infinity pool among palms at Casa De Lipe', 'สระอินฟินิตี้ท่ามกลางต้นปาล์มที่ Casa De Lipe', 'Casa De Lipe 棕榈丛中的无边泳池'],
  ['Pool deck with white loungers and hillside stairs', 'ระเบียงสระพร้อมเก้าอี้อาบแดดขาวและบันไดเนิน', '泳池甲板、白色躺椅与山坡台阶'],
  ['Resort pool and white buildings on the hillside', 'สระรีสอร์ตและอาคารสีขาวบนเนิน', '山坡上的度假村泳池与白色建筑'],
  ['Dining table on a glass-railed terrace at dusk', 'โต๊ะอาหารบนระเบียงราวกระจกยามพลบค่ำ', '黄昏玻璃栏杆露台上的餐桌'],
  ['White loungers facing the sunset over the Andaman', 'เก้าอี้อาบแดดขาวหันสู่พระอาทิตย์ตกเหนืออันดามัน', '白色躺椅面向安达曼日落'],
  ['Villa pool overlooking a sandy cove', 'สระวิลล่ามองเห็นอ่าวทราย', '别墅泳池俯瞰沙滩海湾'],
  ['Hillside pool terrace with red seating', 'ระเบียงสระบนเนินพร้อมที่นั่งสีแดง', '山坡泳池露台与红色座位'],
  ['Aerial view of Casa De Lipe villas and turquoise water', 'ภาพมุมสูงวิลล่า Casa De Lipe และน้ำสีฟ้าใส', 'Casa De Lipe 别墅与碧海航拍'],
  ['Aerial beach cove and resort roofs on Koh Lipe', 'ภาพมุมสูงอ่าวหาดและหลังคารีสอร์ตบนเกาะหลีเป๊ะ', '丽贝岛海滩海湾与度假村屋顶航拍'],
  ['Night lights of the hillside resort and pool', 'ไฟกลางคืนของรีสอร์ตบนเนินและสระ', '山坡度假村与泳池的夜间灯光'],
  ['Sunset from the infinity pool with a lounge chair', 'พระอาทิตย์ตกจากสระอินฟินิตี้พร้อมเก้าอี้อาบแดด', '无边泳池日落与躺椅'],
  ['Palm trees and white resort buildings by the pool', 'ต้นปาล์มและอาคารรีสอร์ตสีขาวริมสระ', '泳池旁的棕榈与白色度假村建筑'],
  ['Dramatic sunset over the Andaman Sea', 'พระอาทิตย์ตกอันน่าประทับใจเหนือทะเลอันดามัน', '安达曼海上壮丽的日落'],
  ['Calm sunset sea with a longtail boat silhouette', 'ทะเลยามพระอาทิตย์ตกสงบ มีเงาเรือหางยาว', '平静的日落海面与长尾船剪影'],
  ['Beach dining table set under palm trees', 'โต๊ะอาหารชายหาดใต้ต้นปาล์ม', '棕榈树下的海滩餐桌'],
  ['White resort buildings and palms on the hillside', 'อาคารรีสอร์ตสีขาวและต้นปาล์มบนเนิน', '山坡上的白色度假村建筑与棕榈'],
  ['White staircase and tropical garden at Casa De Lipe', 'บันไดขาวและสวนเขตร้อนที่ Casa De Lipe', 'Casa De Lipe 白色台阶与热带花园'],
  ['Pool terrace loungers under a bright sky', 'เก้าอี้อาบแดดระเบียงสระใต้ท้องฟ้าโปร่ง', '晴空下的泳池露台躺椅'],
  ['The Red Bar facade with red stools and white balcony', 'ด้านหน้า The Red Bar พร้อมเก้าอี้แดงและระเบียงขาว', 'The Red Bar 立面、红色高脚凳与白色阳台'],
  ['White villa exterior among palm trees', 'ภายนอกวิลล่าขาวท่ามกลางต้นปาล์ม', '棕榈树间的白色别墅外观'],
  ['Red umbrellas and white loungers on the lawn', 'ร่มสีแดงและเก้าอี้อาบแดดขาวบนสนามหญ้า', '草坪上的红色遮阳伞与白色躺椅'],
  ['Infinity pool deck looking over the Andaman Sea', 'ระเบียงสระอินฟินิตี้มองออกสู่ทะเลอันดามัน', '无边泳池甲板眺望安达曼海'],
  ['Wooden swing over the water facing distant islands', 'ชิงช้าไม้เหนือน้ำหันสู่เกาะไกล', '水面上面向远岛的木秋千'],
  ['Beach loungers and red umbrellas on white sand', 'เก้าอี้อาบแดดและร่มแดงบนทรายขาว', '白沙滩上的躺椅与红色遮阳伞'],
  ['Covered outdoor dining pavilion with white chairs', 'ศาลาอาหารกลางแจ้งมีหลังคาพร้อมเก้าอี้ขาว', '带顶户外用餐亭与白色座椅'],
  ['Bright spa or lounge room with daybed and garden view', 'ห้องสปาหรือเลานจ์สว่าง มีเดย์เบดและวิวสวน', '明亮的水疗或休息室，日床与园景'],
  ['Orchid arrangement in ceramic vases at Casa De Lipe', 'การจัดดอกกล้วยไม้ในแจกันเซรามิกที่ Casa De Lipe', 'Casa De Lipe 陶瓷花瓶中的兰花插花'],
  ['Red umbrellas shading white loungers by the building', 'ร่มแดงบังเก้าอี้อาบแดดขาวข้างอาคาร', '建筑旁为白色躺椅遮阴的红伞'],
  ['Lush tropical canopy around Casa De Lipe', 'เรือนยอดไม้เขตร้อนรอบ Casa De Lipe', 'Casa De Lipe 周围茂密的热带树冠'],
  ['Overhead view of the pool terrace and dining chairs', 'มุมสูงของระเบียงสระและเก้าอี้อาหาร', '泳池露台与餐椅的俯视'],
]
resort.forEach((t, i) => {
  catalog[`gallery-resort-${String(i + 1).padStart(2, '0')}.webp`] = L(...t)
})

const villasGal = [
  ['King bed with red pillows and lattice wall in a pool villa', 'เตียงคิงไซส์หมอนแดงและผนังลายตารางในพูลวิลล่า', '泳池别墅特大床、红色靠枕与格栅墙'],
  ['Villa bedroom with wooden dresser and red cushions', 'ห้องนอนวิลล่าพร้อมตู้ไม้และหมอนแดง', '别墅卧室，木柜与红色靠垫'],
  ['Villa plunge pool, red chair, and tropical trees', 'สระวิลล่า เก้าอี้แดง และต้นไม้เขตร้อน', '别墅泳池、红色座椅与热带树木'],
  ['Bedroom opening to the balcony of a Casa De Lipe villa', 'ห้องนอนเปิดสู่ระเบียงวิลล่า Casa De Lipe', 'Casa De Lipe 别墅卧室通向阳台'],
  ['King bed facing a decorative lattice screen', 'เตียงคิงไซส์หันสู่ฉากลายตาราง', '特大床面向装饰格栅屏风'],
  ['Private pool and red chair on a villa deck', 'สระส่วนตัวและเก้าอี้แดงบนระเบียงวิลล่า', '别墅甲板上的私人泳池与红色座椅'],
  ['Shaded villa pool terrace looking toward the sea', 'ระเบียงสระวิลล่าในร่ม มองไปทางทะเล', '别墅泳池露台荫处，望向大海'],
  ['Villa bedroom with air conditioner and wooden furniture', 'ห้องนอนวิลล่าพร้อมแอร์และเฟอร์นิเจอร์ไม้', '别墅卧室，空调与木家具'],
  ['Bathroom vanity with round mirror in a pool villa', 'อ่างล้างหน้ากระจกกลมในพูลวิลล่า', '泳池别墅圆形镜浴室洗手台'],
  ['Shower with glass louvres overlooking the pool', 'ห้องอาบน้ำบานเกล็ดกระจกมองเห็นสระ', '玻璃百叶淋浴间，望向泳池'],
  ['Twin beds in a family pool villa', 'เตียงคู่ในพูลวิลล่าครอบครัว', '家庭泳池别墅双床'],
  ['Private pool with sea view from the villa deck', 'สระส่วนตัวพร้อมวิวทะเลจากระเบียงวิลล่า', '别墅甲板上的私人泳池与海景'],
  ['Villa balcony with red chairs facing the ocean', 'ระเบียงวิลล่าพร้อมเก้าอี้แดงหันสู่ทะเล', '别墅阳台红色座椅面向大海'],
  ['Covered terrace and plunge pool of a hillside villa', 'ระเบียงมีหลังคาและสระของวิลล่าบนเนิน', '山坡别墅有顶露台与泳池'],
  ['King bed in a bright villa bedroom', 'เตียงคิงไซส์ในห้องนอนวิลล่าที่สว่าง', '明亮别墅卧室中的特大床'],
  ['Red armchair and side table in a villa lounge corner', 'เก้าอี้เท้าแขนแดงและโต๊ะข้างในมุมนั่งเล่นวิลล่า', '别墅休息角的红色扶手椅与边几'],
  ['King bed with red pillows and lattice headboard', 'เตียงคิงไซส์หมอนแดงและหัวเตียงลายตาราง', '特大床、红色靠枕与格栅床头'],
  ['Villa pool framed by trees and white railing', 'สระวิลล่ามีต้นไม้และราวขาวเป็นกรอบ', '树木与白色栏杆框住的别墅泳池'],
  ['Twin beds with red pillows in a family villa', 'เตียงคู่หมอนแดงในวิลล่าครอบครัว', '家庭别墅双床与红色靠枕'],
  ['Infinity-edge villa pool overlooking the sea', 'สระวิลล่าขอบอินฟินิตี้มองเห็นทะเล', '别墅无边泳池俯瞰大海'],
  ['Private plunge pool on a wooden deck', 'สระส่วนตัวบนระเบียงไม้', '木甲板上的私人泳池'],
  ['Bedroom with red throw opening to the balcony', 'ห้องนอนผ้าคลุมแดง เปิดสู่ระเบียง', '卧室配红色床旗，通向阳台'],
  ['King bed and wooden wardrobe in a villa room', 'เตียงคิงไซส์และตู้เสื้อผ้าไม้ในห้องวิลล่า', '别墅客房特大床与木衣柜'],
  ['Covered villa terrace with daybed and plunge pool', 'ระเบียงวิลล่ามีหลังคา พร้อมเดย์เบดและสระ', '别墅有顶露台，日床与泳池'],
  ['Villa pool terrace with hillside greenery', 'ระเบียงสระวิลล่าพร้อมต้นไม้บนเนิน', '别墅泳池露台与山坡绿意'],
  ['Family villa room with twin beds and ceiling fan', 'ห้องวิลล่าครอบครัว เตียงคู่และพัดลมเพดาน', '家庭别墅客房，双床与吊扇'],
  ['Family relaxing on villa beds with red cushions', 'ครอบครัวพักบนเตียงวิลล่าพร้อมหมอนแดง', '家人在别墅床上休憩，配红色靠垫'],
  ['Twin beds in a villa room with lattice screen', 'เตียงคู่ในห้องวิลล่าพร้อมฉากลายตาราง', '别墅客房双床与格栅屏风'],
  ['Red chair beside a private villa pool and palms', 'เก้าอี้แดงข้างสระวิลล่าส่วนตัวและต้นปาล์ม', '私人别墅泳池与棕榈旁的红色座椅'],
]
villasGal.forEach((t, i) => {
  catalog[`gallery-villas-${String(i + 1).padStart(2, '0')}.webp`] = L(...t)
})

const diningGal = [
  ['Beach breakfast table with juice, fruit, and pastries', 'โต๊ะอาหารเช้าชายหาด มีน้ำผลไม้ ผลไม้ และขนม', '海滩早餐桌，果汁、水果与糕点'],
  ['Dining table under a red umbrella facing the sea', 'โต๊ะอาหารใต้ร่มแดงหันสู่ทะเล', '红色遮阳伞下面向大海的餐桌'],
  ['Poolside dining table with rattan chairs and red umbrellas', 'โต๊ะริมสระ เก้าอี้หวาย และร่มแดง', '泳池边餐桌、藤椅与红伞'],
  ['Two-place dining table looking out to the Andaman', 'โต๊ะอาหารสองที่มองออกสู่ทะเลอันดามัน', '望向安达曼海的双人餐桌'],
  ['Row of red woven bar stools', 'แถวเก้าอี้บาร์สานสีแดง', '一排红色编织吧凳'],
  ['Pasta with bacon and herbs in a white bowl', 'พาสต้าเบคอนและสมุนไพรในชามขาว', '白碗中的培根香草意面'],
  ['Scallop pasta with greens', 'พาสต้าหอยเชลล์กับผัก', '扇贝意面配蔬菜'],
  ['Thai stir-fry with steamed rice', 'ผัดไทยพร้อมข้าวสวย', '泰式炒菜配蒸米饭'],
  ['Spicy stir-fry with rice and herbs', 'ผัดเผ็ดพร้อมข้าวและสมุนไพร', '香辣炒菜配米饭与香草'],
  ['Shared Thai dishes on a dining table', 'อาหารไทยหลายจานบนโต๊ะ', '餐桌上的多道泰式菜肴'],
  ['Guest at The Red Bar with red stools', 'แขกที่ The Red Bar กับเก้าอี้แดง', '客人坐在 The Red Bar 红色高脚凳前'],
  ['White restaurant terrace seating among trees', 'ที่นั่งระเบียงร้านสีขาวท่ามกลางต้นไม้', '树木间的白色餐厅露台座位'],
  ['Rattan dining chairs on the white deck', 'เก้าอี้อาหารหวายบนระเบียงขาว', '白色甲板上的藤编餐椅'],
  ['Open-air tables and chairs on the deck', 'โต๊ะเก้าอี้กลางแจ้งบนระเบียง', '甲板上的露天桌椅'],
  ['Pool terrace dining with red umbrellas', 'อาหารบนระเบียงสระพร้อมร่มแดง', '泳池露台用餐与红色遮阳伞'],
  ['Wine cabinet beside a dining table', 'ตู้ไวน์ข้างโต๊ะอาหาร', '餐桌旁的酒柜'],
  ['Red bar stools at the white counter', 'เก้าอี้บาร์แดงที่เคาน์เตอร์ขาว', '白色吧台前的红色高脚凳'],
  ['Breakfast plates with eggs and pastries', 'จานอาหารเช้ามีไข่และขนม', '早餐盘，鸡蛋与糕点'],
  ['Beach dining table set under a thatched roof', 'โต๊ะอาหารชายหาดใต้หลังคามุงจาก', '茅草屋顶下的海滩餐桌'],
  ['Dinner table for two beside tropical plants', 'โต๊ะดินเนอร์สองที่ข้างต้นไม้เขตร้อน', '热带植物旁的双人晚餐桌'],
  ['Couple toasting red wine at sunset', 'คู่รักชนแก้วไวน์แดงยามพระอาทิตย์ตก', '情侣在日落时举杯红酒'],
  ['White dining table and chairs facing the sea', 'โต๊ะเก้าอี้ขาวหันสู่ทะเล', '面向大海的白色餐桌椅'],
  ['Elegant place setting with wine glasses by the sea', 'การจัดโต๊ะพร้อมแก้วไวน์ริมทะเล', '海边配酒杯的精致餐位'],
  ['Striped dining chairs and set table on the terrace', 'เก้าอี้ลายทางและโต๊ะที่จัดแล้วบนระเบียง', '露台上的条纹餐椅与已布置餐桌'],
  ['Red wine poured into glasses at sunset dinner', 'รินไวน์แดงลงแก้วในดินเนอร์ยามพระอาทิตย์ตก', '日落晚餐时将红酒倒入杯中'],
]
diningGal.forEach((t, i) => {
  catalog[`gallery-dining-${String(i + 1).padStart(2, '0')}.webp`] = L(...t)
})

const out = path.resolve('src/i18n/imageAlts.json')
// The catalog has since been corrected by hand; rerunning this would undo those fixes.
if (fs.existsSync(out)) {
  console.error(`${out} already exists. Edit that file directly.`)
  process.exit(1)
}
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, JSON.stringify(catalog, null, 2) + '\n')
console.log('wrote', Object.keys(catalog).length, 'alts to', out)
