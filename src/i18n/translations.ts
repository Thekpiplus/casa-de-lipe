/**
 * Thai and Simplified Chinese copy, keyed by the exact English text used in the code and in
 * src/data/site.ts. Change the key whenever the English changes; the prerender step lists any
 * English string that has no entry here. Leave a language out to keep the English (brand names).
 */
type Entry = { th?: string; zh?: string }

const brand: Entry = {}

export const translations: Record<string, Entry> = {
  // Brand names and sources kept in English
  'Casa De Lipe Pool Villa': brand,
  'The Deck': brand,
  'The Red Bar': brand,
  'Booking.com': brand,
  Agoda: brand,

  // Navigation and layout
  Home: { th: 'หน้าแรก', zh: '首页' },
  Villas: { th: 'วิลล่า', zh: '别墅' },
  Dining: { th: 'ห้องอาหาร', zh: '餐饮' },
  Experiences: { th: 'กิจกรรม', zh: '体验活动' },
  'Special Events': { th: 'งานพิเศษ', zh: '特别活动' },
  'Special Offers': { th: 'ข้อเสนอพิเศษ', zh: '特别优惠' },
  Gallery: { th: 'แกลเลอรี', zh: '图库' },
  'About Us': { th: 'เกี่ยวกับเรา', zh: '关于我们' },
  'Our Story': { th: 'เรื่องราวของเรา', zh: '我们的故事' },
  Location: { th: 'ที่ตั้ง', zh: '位置' },
  'Villas For Sale': { th: 'วิลล่าขาย', zh: '别墅出售' },
  Contact: { th: 'ติดต่อเรา', zh: '联系我们' },
  'Skip to content': { th: 'ข้ามไปยังเนื้อหา', zh: '跳至正文' },
  'Casa De Lipe home': { th: 'หน้าแรก Casa De Lipe', zh: 'Casa De Lipe 首页' },
  'Koh Lipe': { th: 'เกาะหลีเป๊ะ', zh: '丽贝岛' },
  'Main Menu': { th: 'เมนูหลัก', zh: '主菜单' },
  Language: { th: 'ภาษา', zh: '语言' },
  'Open menu': { th: 'เปิดเมนู', zh: '打开菜单' },
  'Check-in': { th: 'เช็กอิน', zh: '入住' },
  'Check-out': { th: 'เช็กเอาต์', zh: '退房' },
  'Check Availability': { th: 'ตรวจสอบห้องว่าง', zh: '查询空房' },
  'Select date': { th: 'เลือกวันที่', zh: '选择日期' },
  'Previous month': { th: 'เดือนก่อนหน้า', zh: '上个月' },
  'Next month': { th: 'เดือนถัดไป', zh: '下个月' },
  Guests: { th: 'ผู้เข้าพัก', zh: '入住人数' },
  Adult: { th: 'ผู้ใหญ่', zh: '位成人' },
  Adults: { th: 'ผู้ใหญ่', zh: '位成人' },
  'Fewer guests': { th: 'ลดจำนวนผู้เข้าพัก', zh: '减少人数' },
  'More guests': { th: 'เพิ่มจำนวนผู้เข้าพัก', zh: '增加人数' },
  Done: { th: 'เสร็จสิ้น', zh: '完成' },
  Close: { th: 'ปิด', zh: '关闭' },
  'Book Now': { th: 'จองเลย', zh: '立即预订' },
  'Contact us': { th: 'ติดต่อเรา', zh: '联系我们' },
  'Close contact options': { th: 'ปิดช่องทางติดต่อ', zh: '关闭联系方式' },
  'Chat on LINE': { th: 'แชตทาง LINE', zh: '通过 LINE 咨询' },
  'How can we help?': { th: 'มีอะไรให้เราช่วยไหม', zh: '需要我们帮忙吗？' },

  // Cookie notice (client only, so the prerender check cannot see these keys)
  'Cookie notice': { th: 'ประกาศการใช้คุกกี้', zh: 'Cookie 声明' },
  'Close cookie notice': { th: 'ปิดประกาศการใช้คุกกี้', zh: '关闭 Cookie 声明' },
  'We use essential browser storage to run this website. With your permission we also use Google Analytics cookies to understand which pages guests find useful. We never use advertising cookies.': {
    th: 'เราใช้พื้นที่จัดเก็บข้อมูลของเบราว์เซอร์ที่จำเป็นเพื่อให้เว็บไซต์ทำงานได้ และหากคุณอนุญาต เราจะใช้คุกกี้ Google Analytics เพื่อดูว่าหน้าใดเป็นประโยชน์ต่อผู้เข้าพัก เราไม่ใช้คุกกี้เพื่อการโฆษณา',
    zh: '我们使用必要的浏览器存储来运行本网站。在您允许的情况下，我们还会使用 Google Analytics Cookie 来了解哪些页面对客人有帮助。我们从不使用广告 Cookie。',
  },
  'Accept analytics': { th: 'ยอมรับ', zh: '接受' },
  'Essential only': { th: 'เฉพาะที่จำเป็น', zh: '仅必要' },
  'Cookie settings': { th: 'ตั้งค่าคุกกี้', zh: 'Cookie 设置' },
  'With your permission, casadelipe.com uses Google Analytics to count visits and see which pages guests find useful. It sets cookies (_ga) holding a random ID for up to two years, and the usage data is processed by Google. You can change your choice at any time with Cookie settings at the bottom of every page. We never use advertising cookies.': {
    th: 'เมื่อได้รับอนุญาตจากคุณ casadelipe.com จะใช้ Google Analytics เพื่อนับจำนวนการเข้าชมและดูว่าหน้าใดเป็นประโยชน์ต่อผู้เข้าพัก โดยจะตั้งค่าคุกกี้ (_ga) ที่เก็บรหัสแบบสุ่มไว้ไม่เกินสองปี และข้อมูลการใช้งานจะถูกประมวลผลโดย Google คุณเปลี่ยนตัวเลือกได้ทุกเมื่อที่ "ตั้งค่าคุกกี้" ด้านล่างของทุกหน้า เราไม่ใช้คุกกี้เพื่อการโฆษณา',
    zh: '在您允许的情况下，casadelipe.com 会使用 Google Analytics 统计访问量，了解哪些页面对客人有帮助。它会设置 Cookie（_ga），其中保存一个随机 ID，最长保留两年，使用数据由 Google 处理。您可随时通过每个页面底部的"Cookie 设置"更改选择。我们从不使用广告 Cookie。',
  },
  Cookies: { th: 'คุกกี้', zh: 'Cookie' },
  'Your privacy at Casa De Lipe': { th: 'ความเป็นส่วนตัวของคุณที่ Casa De Lipe', zh: '您在 Casa De Lipe 的隐私' },
  'We use only essential browser storage to run this website and remember this notice. We do not use advertising or tracking cookies.': {
    th: 'เราใช้เพียงพื้นที่จัดเก็บข้อมูลในเบราว์เซอร์ที่จำเป็นต่อการทำงานของเว็บไซต์และจดจำการแจ้งเตือนนี้ เราไม่ใช้คุกกี้เพื่อการโฆษณาหรือการติดตาม',
    zh: '我们仅使用网站运行所必需的浏览器存储，并记住您已看过此通知。我们不使用广告或跟踪 Cookie。',
  },
  Accept: { th: 'ยอมรับ', zh: '接受' },
  'The only sunset-side pool villa residence on Koh Lipe.': {
    th: 'พูลวิลล่าแห่งเดียวบนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะ',
    zh: '丽贝岛唯一坐落于日落海岸的泳池别墅度假村。',
  },
  'An exclusive ten-villa retreat on the west shore of Lipe Island, where private luxury, a private beach, and the spirit of the Andaman come together.': {
    th: 'ที่พักพิเศษเพียง 10 วิลล่าบนชายฝั่งตะวันตกของเกาะหลีเป๊ะ ที่ซึ่งความหรูหราเป็นส่วนตัว หาดส่วนตัว และเสน่ห์แห่งทะเลอันดามันมาบรรจบกัน',
    zh: '位于丽贝岛西岸、仅有十栋别墅的私密度假村，私享奢华、私人海滩与安达曼海的风情在此交融。',
  },
  Explore: { th: 'สำรวจ', zh: '探索' },
  Weddings: { th: 'งานแต่งงาน', zh: '婚礼' },
  FAQ: { th: 'คำถามที่พบบ่อย', zh: '常见问题' },
  '88 M.8 Koh Lipe, T. Koh Sarai, Mueang Satun, Satun, 91000 Thailand': {
    th: '88 หมู่ 8 เกาะหลีเป๊ะ ต.เกาะสาหร่าย อ.เมืองสตูล จ.สตูล 91000',
  },
  '© {year} Casa De Lipe Pool Villa. All Rights Reserved.': {
    th: '© {year} Casa De Lipe Pool Villa สงวนลิขสิทธิ์',
    zh: '© {year} Casa De Lipe Pool Villa 版权所有。',
  },
  Legal: { th: 'ข้อกฎหมาย', zh: '法律信息' },
  'Terms & Conditions': { th: 'ข้อกำหนดและเงื่อนไข', zh: '条款与条件' },
  'Privacy Policy': { th: 'นโยบายความเป็นส่วนตัว', zh: '隐私政策' },
  'Hotel Website Design By': { th: 'ออกแบบเว็บไซต์โรงแรมโดย', zh: '酒店网站设计：' },
  'Koh Lipe, Satun, Thailand': { th: 'เกาะหลีเป๊ะ จ.สตูล ประเทศไทย', zh: '泰国沙敦府丽贝岛' },
  'Hero slides': { th: 'ภาพสไลด์หลัก', zh: '首页轮播图' },
  'Header slides': { th: 'ภาพสไลด์ส่วนหัว', zh: '页眉轮播图' },
  'Go to slide {n}': { th: 'ไปที่ภาพที่ {n}', zh: '切换到第 {n} 张' },
  'Open photo {n}': { th: 'เปิดภาพที่ {n}', zh: '打开第 {n} 张照片' },
  'Previous photo': { th: 'ภาพก่อนหน้า', zh: '上一张照片' },
  'Next photo': { th: 'ภาพถัดไป', zh: '下一张照片' },
  'Photo viewer': { th: 'หน้าต่างดูภาพ', zh: '照片查看器' },

  // Home
  'The Ultimate Sunset Pool Villa Residence on Koh Lipe': {
    th: 'สุดยอดพูลวิลล่าริมทะเลชมพระอาทิตย์ตกบนเกาะหลีเป๊ะ',
    zh: '丽贝岛极致日落泳池别墅度假村',
  },
  'PRIVATE BEACH · SUNSET VILLAS · ANDAMAN CALM': {
    th: 'หาดส่วนตัว · วิลล่าชมพระอาทิตย์ตก · ความสงบแห่งอันดามัน',
    zh: '私人海滩 · 日落别墅 · 安达曼的宁静',
  },
  'Private Beach Access': { th: 'เดินถึงหาดส่วนตัว', zh: '直达私人海滩' },
  'Step from the residence onto Casa De Lipe’s private west-coast beach. No roads to cross — just sand, sea, and the island’s most celebrated sunset outside your door.': {
    th: 'ก้าวจากที่พักลงสู่หาดส่วนตัวฝั่งตะวันตกของ Casa De Lipe ได้ทันที ไม่ต้องข้ามถนน มีเพียงผืนทราย ท้องทะเล และพระอาทิตย์ตกที่สวยที่สุดของเกาะอยู่หน้าประตูของคุณ',
    zh: '从住所步出即是 Casa De Lipe 西海岸的私人海滩。无需穿越马路，门外便是细沙、大海与岛上最负盛名的日落。',
  },
  'Ten Pool Villas Only': { th: 'เพียง 10 พูลวิลล่าเท่านั้น', zh: '仅十栋泳池别墅' },
  'Choose from a collection of honeymoon, deluxe, and family pool villas designed for couples and families seeking comfort, privacy, and style.': {
    th: 'เลือกพักได้ทั้งวิลล่าฮันนีมูน ดีลักซ์ และวิลล่าครอบครัวพร้อมสระส่วนตัว ออกแบบมาสำหรับคู่รักและครอบครัวที่มองหาความสะดวกสบาย ความเป็นส่วนตัว และความมีสไตล์',
    zh: '蜜月、豪华及家庭泳池别墅任您选择，专为追求舒适、私密与格调的情侣和家庭而设计。',
  },
  'Heart of Tarutao': { th: 'หัวใจของตะรุเตา', zh: '塔鲁陶的中心' },
  'Koh Lipe, the Maldives of Thailand, sits inside Tarutao National Park. Crystal Andaman water, island tours, and Walking Street are all within easy reach.': {
    th: 'เกาะหลีเป๊ะ มัลดีฟส์เมืองไทย ตั้งอยู่ในอุทยานแห่งชาติตะรุเตา น้ำทะเลอันดามันใสราวคริสตัล ทัวร์เที่ยวเกาะ และถนนคนเดิน ล้วนอยู่ไม่ไกล',
    zh: '丽贝岛被誉为“泰国的马尔代夫”，位于塔鲁陶国家公园内。清澈的安达曼海水、跳岛游和步行街都近在咫尺。',
  },
  Accommodation: { th: 'ห้องพัก', zh: '住宿' },
  'Ocean Pool Villas': { th: 'พูลวิลล่าวิวทะเล', zh: '海景泳池别墅' },
  'Clear kayak on the Koh Lipe shore': { th: 'เรือคายัคใสริมชายฝั่งเกาะหลีเป๊ะ', zh: '丽贝岛海岸边的透明皮划艇' },
  'Stay With Us': { th: 'พักกับเรา', zh: '入住我们' },
  'Book Direct For The Best Experience': { th: 'จองตรงเพื่อประสบการณ์ที่ดีที่สุด', zh: '官网直订，尊享最佳体验' },
  'Enjoy exclusive benefits and added peace of mind when booking directly through Casa De Lipe.': {
    th: 'รับสิทธิพิเศษและความมั่นใจมากยิ่งขึ้นเมื่อจองโดยตรงกับ Casa De Lipe',
    zh: '通过 Casa De Lipe 官网直接预订，尊享专属礼遇，更加安心。',
  },
  'Best Rate Guarantee': { th: 'รับประกันราคาดีที่สุด', zh: '最优价格保证' },
  'The most considered rates when you reserve your villa directly with the residence.': {
    th: 'ราคาที่คุ้มค่าที่สุดเมื่อคุณจองวิลล่าโดยตรงกับรีสอร์ต',
    zh: '直接向度假村预订别墅，即可享受最优惠的价格。',
  },
  'Exclusive Offers': { th: 'ข้อเสนอพิเศษเฉพาะ', zh: '专属优惠' },
  'Website-only seasonal packages, romantic dinners, and island experiences.': {
    th: 'แพ็กเกจตามฤดูกาล ดินเนอร์โรแมนติก และกิจกรรมบนเกาะ เฉพาะการจองผ่านเว็บไซต์',
    zh: '官网专享季节套餐、浪漫晚餐和海岛体验。',
  },
  'Priority Assistance': { th: 'บริการดูแลเป็นพิเศษ', zh: '优先协助' },
  'Airport limousines, ferry seats, kayaks, and spa hours arranged by our hosts.': {
    th: 'ทีมงานของเราช่วยจัดรถลีมูซีนรับส่งสนามบิน ที่นั่งเรือเฟอร์รี่ เรือคายัค และเวลานวดสปาให้คุณ',
    zh: '机场专车、渡轮座位、皮划艇和水疗时段，均由我们的团队为您安排。',
  },
  'The Casa De Lipe Experience': { th: 'ประสบการณ์ที่ Casa De Lipe', zh: 'Casa De Lipe 体验' },
  'A Curation of Senses': { th: 'คัดสรรเพื่อทุกประสาทสัมผัส', zh: '感官之旅' },
  'Guest Voices': { th: 'เสียงจากผู้เข้าพัก', zh: '住客心声' },
  'What Our Guests Say': { th: 'ความประทับใจจากผู้เข้าพัก', zh: '住客评价' },
  '{n} out of 5 stars': { th: '{n} จาก 5 ดาว', zh: '5 星中的 {n} 星' },
  'A literal sanctuary at the edge of the Andaman. The moment you step into Casa De Lipe, the island slows down and the sunset takes over.': {
    th: 'สถานที่พักใจที่ขอบทะเลอันดามันอย่างแท้จริง ทันทีที่ก้าวเข้าสู่ Casa De Lipe เวลาบนเกาะก็ดูช้าลง และพระอาทิตย์ตกก็เข้ามาแทนที่ทุกสิ่ง',
    zh: '安达曼海边名副其实的世外桃源。一踏入 Casa De Lipe，海岛的节奏便慢了下来，只剩下日落的美景。',
  },
  'Best sunset on Koh Lipe. We walked to the private beach every evening, then slept to the sound of the sea with Adang Island on the horizon.': {
    th: 'พระอาทิตย์ตกที่สวยที่สุดบนเกาะหลีเป๊ะ เราเดินไปหาดส่วนตัวทุกเย็น แล้วหลับไปพร้อมเสียงคลื่นโดยมีเกาะอาดังอยู่ที่ขอบฟ้า',
    zh: '丽贝岛最美的日落。我们每晚漫步到私人海滩，然后伴着海浪声入眠，远处的地平线上就是阿当岛。',
  },
  'Ten villas, private pools, and service that appears exactly when you need it. We will be back next season.': {
    th: 'เพียงสิบวิลล่า สระส่วนตัว และบริการที่มาถึงในเวลาที่คุณต้องการพอดี ฤดูกาลหน้าเราจะกลับมาอีกแน่นอน',
    zh: '十栋别墅、私人泳池，以及恰到好处、随叫随到的服务。下个季节我们还会再来。',
  },
  'Direct Guest': { th: 'ผู้เข้าพักที่จองตรง', zh: '直订住客' },
  'Resort Tour': { th: 'วิดีโอแนะนำรีสอร์ต', zh: '度假村导览' },
  'A Day at Casa De Lipe': { th: 'หนึ่งวันที่ Casa De Lipe', zh: 'Casa De Lipe 的一天' },
  'Take a short walk through our resort, from the private beach and pool villas to dinner by the sea as the sun goes down.':
    {
      th: 'ชวนคุณเดินชมรีสอร์ตของเรา ตั้งแต่หาดส่วนตัวและพูลวิลล่า ไปจนถึงมื้อค่ำริมทะเลยามพระอาทิตย์ตก',
      zh: '跟随镜头漫步度假村，从私人海滩、泳池别墅，一路到日落时分的海边晚餐。',
    },
  'Casa De Lipe resort tour video': { th: 'วิดีโอแนะนำรีสอร์ต Casa De Lipe', zh: 'Casa De Lipe 度假村导览视频' },
  'Play the Casa De Lipe resort tour video': {
    th: 'เล่นวิดีโอแนะนำรีสอร์ต Casa De Lipe',
    zh: '播放 Casa De Lipe 度假村导览视频',
  },
  'The video could not load. Tap to try again.': {
    th: 'โหลดวิดีโอไม่สำเร็จ แตะเพื่อลองอีกครั้ง',
    zh: '视频加载失败，请点击重试。',
  },
  'Video chapters': { th: 'ช่วงต่างๆ ในวิดีโอ', zh: '视频章节' },
  'The resort and private beach': { th: 'รีสอร์ตและหาดส่วนตัว', zh: '度假村与私人海滩' },
  'Pool villas and sea views': { th: 'พูลวิลล่าและวิวทะเล', zh: '泳池别墅与海景' },
  'Seaside dining and sunset': { th: 'มื้ออาหารริมทะเลและพระอาทิตย์ตก', zh: '海边美食与日落' },
  'Snorkelling and clear kayaks': { th: 'ดำน้ำตื้นและคายัคใส', zh: '浮潜与透明皮划艇' },
  'View all villas': { th: 'ดูวิลล่าทั้งหมด', zh: '查看所有别墅' },
  'Accommodation slides': { th: 'สไลด์ห้องพัก', zh: '住宿轮播' },
  'Show villas starting at {n}': { th: 'แสดงวิลล่าเริ่มจากหลังที่ {n}', zh: '从第 {n} 栋别墅开始显示' },
  'Explore More': { th: 'ดูเพิ่มเติม', zh: '了解更多' },
  'Experience slides': { th: 'สไลด์กิจกรรม', zh: '体验活动轮播' },
  'Show experiences starting at {n}': { th: 'แสดงกิจกรรมเริ่มจากรายการที่ {n}', zh: '从第 {n} 项活动开始显示' },
  'Island Hopping': { th: 'ทัวร์เที่ยวเกาะ', zh: '跳岛游' },
  'Private Island Tour': { th: 'ทัวร์เกาะแบบส่วนตัว', zh: '私人跳岛游' },
  'At the Edge of Everything': { th: 'ใกล้ทุกสิ่งที่ดีที่สุด', zh: '尽享一切精彩' },
  'Experience the best of Koh Lipe from the sunset shore.': {
    th: 'สัมผัสสิ่งที่ดีที่สุดของเกาะหลีเป๊ะจากชายฝั่งพระอาทิตย์ตก',
    zh: '在日落海岸，体验丽贝岛的精华。',
  },
  'Private Beach': { th: 'หาดส่วนตัว', zh: '私人海滩' },
  'On the property. Sunset shore.': { th: 'อยู่ในรีสอร์ต ชายฝั่งพระอาทิตย์ตก', zh: '就在度假村内，日落海岸。' },
  'Walking Street': { th: 'ถนนคนเดิน', zh: '步行街' },
  'A 10-minute walk to the island centre.': { th: 'เดิน 10 นาที ใจกลางเกาะ', zh: '步行 10 分钟，岛屿中心。' },
  'North Point Beach': { th: 'หาดนอร์ทพอยต์', zh: '北角海滩' },
  'A 35-minute walk from the hotel.': { th: 'เดิน 35 นาทีจากโรงแรม', zh: '距酒店步行 35 分钟。' },
  'Koh Kai': { th: 'เกาะไข่', zh: '蛋岛（Koh Kai）' },
  'Island day trip. Nearby islands.': { th: 'ทริปเที่ยวเกาะแบบวันเดียว เกาะใกล้เคียง', zh: '一日跳岛游，邻近岛屿。' },

  // Villas
  'Honeymoon Oceanfront Villa With Private Pool': {
    th: 'วิลล่าฮันนีมูนริมทะเลพร้อมสระส่วนตัว',
    zh: '蜜月海滨私人泳池别墅',
  },
  'Honeymoon Ocean View Villa With Private Pool': {
    th: 'วิลล่าฮันนีมูนวิวทะเลพร้อมสระส่วนตัว',
    zh: '蜜月海景私人泳池别墅',
  },
  'Deluxe Ocean View Villa With Private Pool': {
    th: 'วิลล่าดีลักซ์วิวทะเลพร้อมสระส่วนตัว',
    zh: '豪华海景私人泳池别墅',
  },
  'Family Ocean View Villa With Private Pool': {
    th: 'วิลล่าครอบครัววิวทะเลพร้อมสระส่วนตัว',
    zh: '家庭海景私人泳池别墅',
  },
  'Set apart in its own corner of Casa De Lipe, this villa offers the most secluded stay on the property.': {
    th: 'ตั้งอยู่ในมุมส่วนตัวของ Casa De Lipe วิลล่าประเภทนี้มอบความเป็นส่วนตัวที่สุดในรีสอร์ต',
    zh: '坐落于 Casa De Lipe 的私密一隅，是整个度假村最为幽静的角落。',
  },
  'Watch a mesmerising sunset from your private balcony as you relax in the villa’s plunge pool. Spend a romantic evening in the private indoor dining area, where our butler and chef create a memorable experience just for you.': {
    th: 'ชมพระอาทิตย์ตกอันน่าหลงใหลจากระเบียงส่วนตัวขณะแช่ตัวในสระของวิลล่า ใช้เวลาค่ำคืนโรแมนติกในมุมรับประทานอาหารส่วนตัวภายในวิลล่า โดยมีบัตเลอร์และเชฟของเราช่วยรังสรรค์ประสบการณ์ที่น่าจดจำให้คุณ',
    zh: '浸在别墅的私人泳池中，从私人阳台欣赏迷人的日落。在私密的室内用餐区度过浪漫夜晚，由我们的管家和厨师为您量身打造难忘体验。',
  },
  'Located near the resort’s swimming pool, a peaceful spot for everyone to unwind.': {
    th: 'ตั้งอยู่ใกล้สระว่ายน้ำของรีสอร์ต ให้ทุกคนได้ผ่อนคลายอย่างสงบ',
    zh: '邻近度假村泳池，让每个人都能享受宁静的放松时光。',
  },
  'These villas offer fantastic views across to Adang Island. Enjoy the vista as you soak in the pool on your private balcony, or admire it from bed through the well-appointed sliding doors.': {
    th: 'วิลล่าประเภทนี้มองเห็นวิวเกาะอาดังได้อย่างสวยงาม ชมทิวทัศน์จากระเบียงส่วนตัวขณะแช่ตัวในสระ ประตูบานเลื่อนที่ออกแบบมาอย่างดีทำให้คุณชมวิวได้แม้นอนอยู่บนเตียง',
    zh: '这类别墅可远眺阿当岛的绝美景色。在泳池中浸泡的同时，从私人阳台尽览美景；精心设计的推拉门让您躺在床上也能欣赏风景。',
  },
  'The Deluxe Ocean View Villa With Private Pool has a spacious private balcony overlooking its own pool, surrounded by lush tropical greenery, with ocean views from the top of the hill.': {
    th: 'วิลล่าดีลักซ์วิวทะเลพร้อมสระส่วนตัว มองเห็นสระส่วนตัวจากระเบียงกว้างที่รายล้อมด้วยพรรณไม้เขตร้อนอันเขียวขจี พร้อมวิวทะเลจากบนเนินเขา',
    zh: '豪华海景私人泳池别墅拥有宽敞的私人阳台，四周热带植物葱郁，可俯瞰私人泳池，并从山顶远眺大海。',
  },
  'Take a dip in the private pool on your terrace and admire unobstructed views of the lush landscape and shoreline, a scene of absolute tranquillity.': {
    th: 'ชื่นชมวิวที่ไม่มีสิ่งใดบดบังของแนวป่าเขียวขจีและชายฝั่งทะเลอันเงียบสงบ จากระเบียงส่วนตัวขณะแช่ตัวในสระส่วนตัวของคุณ',
    zh: '在私人露台上浸入专属泳池，尽情欣赏葱郁山景与海岸线一览无遗的绝对宁静。',
  },
  'King Bed': { th: 'เตียงคิงไซซ์', zh: '特大床' },
  'King or Twin': { th: 'เตียงคิงไซซ์หรือเตียงเดี่ยว 2 เตียง', zh: '特大床或双床' },
  'Two King Beds': { th: 'เตียงคิงไซซ์ 2 เตียง', zh: '两张特大床' },
  'One King Bed or Twin Beds': { th: 'เตียงคิงไซซ์ 1 เตียง หรือเตียงเดี่ยว 2 เตียง', zh: '一张特大床或两张单人床' },
  '42 sqm': { th: '42 ตร.ม.', zh: '42 平方米' },
  '44 sqm': { th: '44 ตร.ม.', zh: '44 平方米' },
  '50 sqm': { th: '50 ตร.ม.', zh: '50 平方米' },
  '2 Persons': { th: '2 ท่าน', zh: '2 人' },
  '4 Persons': { th: '4 ท่าน', zh: '4 人' },
  'Private Pool': { th: 'สระว่ายน้ำส่วนตัว', zh: '私人泳池' },
  Balcony: { th: 'ระเบียง', zh: '阳台' },
  'Sea View': { th: 'วิวทะเล', zh: '海景' },
  'Smart TV': { th: 'สมาร์ททีวี', zh: '智能电视' },
  'Mini Bar': { th: 'มินิบาร์', zh: '迷你吧' },
  'Hair Dryer': { th: 'ไดร์เป่าผม', zh: '吹风机' },
  'WiFi Internet Access': { th: 'อินเทอร์เน็ต WiFi', zh: 'WiFi 无线网络' },
  'Individually Controlled A/C': { th: 'เครื่องปรับอากาศปรับได้ในห้อง', zh: '独立控制空调' },
  'Pool Villa': { th: 'พูลวิลล่า', zh: '泳池别墅' },
  'Family Villa': { th: 'วิลล่าครอบครัว', zh: '家庭别墅' },
  'Private Pool Villas for Couples & Families': { th: 'พูลวิลล่าส่วนตัวสำหรับคู่รักและครอบครัว', zh: '为情侣与家庭打造的私人泳池别墅' },
  'Soak up the picturesque view of Adang Island from a stylish, modern pool villa. After a day of exploring local sights, unwind in comfort at the most beautiful sunset spot on Koh Lipe. With only ten villas, Casa De Lipe offers a truly exclusive stay.': {
    th: 'ดื่มด่ำกับวิวเกาะอาดังอันงดงามจากพูลวิลล่าสไตล์โมเดิร์น พักผ่อนอย่างสบายในจุดชมพระอาทิตย์ตกที่สวยที่สุดของเกาะหลีเป๊ะหลังจากออกไปเที่ยวมาทั้งวัน Casa De Lipe มีเพียง 10 วิลล่าเท่านั้น',
    zh: '在时尚现代的泳池别墅中，尽享阿当岛如画美景。白天探索岛上风光之后，在丽贝岛最美的日落观景点舒适放松。Casa De Lipe 仅有十栋别墅，尊享私密体验。',
  },
  'More Details': { th: 'ดูรายละเอียด', zh: '查看详情' },
  'Reserve this villa': { th: 'จองวิลล่านี้', zh: '预订此别墅' },
  'Other villas you may like': { th: 'วิลล่าอื่นที่คุณอาจสนใจ', zh: '您可能喜欢的其他别墅' },
  '{n} guests': { th: 'แขก {n} ท่าน', zh: '{n} 位宾客' },
  'Room amenities': { th: 'สิ่งอำนวยความสะดวกในห้อง', zh: '客房设施' },
  'Room features': { th: 'อุปกรณ์ในห้องพัก', zh: '客房配备' },

  // Dining
  'Taste of the Andaman': { th: 'รสชาติแห่งอันดามัน', zh: '安达曼风味' },
  'Poolside dining and sunset drinks': { th: 'อาหารริมสระและเครื่องดื่มยามพระอาทิตย์ตก', zh: '池畔美食与日落饮品' },
  'From all-day dining at The Deck to cocktails at The Red Bar, every meal at Casa De Lipe looks out to the west shore of Koh Lipe.': {
    th: 'ตั้งแต่ห้องอาหาร The Deck ที่เปิดตลอดวัน ไปจนถึงค็อกเทลที่ The Red Bar ทุกมื้อที่ Casa De Lipe มองออกไปเห็นชายฝั่งตะวันตกของเกาะหลีเป๊ะ',
    zh: '从全天候餐厅 The Deck 到 The Red Bar 的鸡尾酒，在 Casa De Lipe 的每一餐都能眺望丽贝岛西岸。',
  },
  'All-Day Dining Restaurant': { th: 'ห้องอาหารเปิดตลอดวัน', zh: '全天候餐厅' },
  'Sunset Drinks': { th: 'เครื่องดื่มยามพระอาทิตย์ตก', zh: '日落饮品' },
  'Opening Hours': { th: 'เวลาเปิดให้บริการ', zh: '营业时间' },
  Breakfast: { th: 'อาหารเช้า', zh: '早餐' },
  Lunch: { th: 'อาหารกลางวัน', zh: '午餐' },
  Dinner: { th: 'อาหารค่ำ', zh: '晚餐' },
  '7.00 AM – 10.30 AM': { th: '07.00 – 10.30 น.', zh: '上午 7:00 – 10:30' },
  '11.00 AM – 2.00 PM': { th: '11.00 – 14.00 น.', zh: '上午 11:00 – 下午 2:00' },
  '5.00 PM – 8.00 PM': { th: '17.00 – 20.00 น.', zh: '下午 5:00 – 晚上 8:00' },
  'Open-air dining beside the pool, serving breakfast, lunch and dinner with views of the west shore of Koh Lipe.': {
    th: 'ห้องอาหารกลางแจ้งริมสระว่ายน้ำ เสิร์ฟอาหารเช้า กลางวัน และค่ำ พร้อมวิวชายฝั่งตะวันตกของเกาะหลีเป๊ะ',
    zh: '泳池畔的露天餐厅，供应早餐、午餐和晚餐，可眺望丽贝岛西岸。',
  },
  'Start the day with breakfast on the terrace, then come back for Thai favourites and international dishes at lunch or dinner. Take a table by the pool and enjoy an unhurried meal in the sea breeze.': {
    th: 'เริ่มต้นวันใหม่ด้วยอาหารเช้าบนระเบียง แล้วกลับมาลิ้มรสอาหารไทยจานโปรดและอาหารนานาชาติในมื้อกลางวันหรือมื้อค่ำ เลือกโต๊ะริมสระและเพลิดเพลินกับมื้ออาหารแบบสบายๆ ท่ามกลางสายลมทะเล',
    zh: '在露台上用一顿早餐开启新的一天，午餐或晚餐再回来品尝经典泰式菜肴和国际美食。选一张池畔餐桌，迎着海风悠闲用餐。',
  },
  'Honeymoon Oceanfront Villa Deck': { th: 'ดาดฟ้าวิลล่าฮันนีมูนริมทะเล', zh: '蜜月海滨别墅观景台' },
  'Reserved exclusively for Honeymoon Oceanfront Villa With Private Pool guests, this spot offers a 180-degree panoramic view of Adang Island, the perfect setting for a romantic dinner.': {
    th: 'สงวนไว้สำหรับผู้เข้าพักวิลล่าฮันนีมูนริมทะเลพร้อมสระส่วนตัวเท่านั้น จุดนี้มองเห็นวิวพาโนรามา 180 องศาของเกาะอาดัง เหมาะอย่างยิ่งสำหรับดินเนอร์โรแมนติก',
    zh: '专为蜜月海滨私人泳池别墅的住客保留，可 180 度全景俯瞰阿当岛，是浪漫晚餐的完美场所。',
  },
  'Special Romantic Dinner': { th: 'ดินเนอร์โรแมนติกพิเศษ', zh: '特别浪漫晚餐' },
  'Indulge your culinary fantasies with the ultimate private dining experience, created by the Casa De Lipe team. Arrange the dinner of your dreams at the location of your choice: a romantic dinner for two can be set on the beach, on your balcony or privately on the deck.': {
    th: 'เติมเต็มจินตนาการด้านอาหารด้วยประสบการณ์รับประทานอาหารส่วนตัวสุดพิเศษจากทีม Casa De Lipe สร้างสรรค์มื้ออาหารในฝันในสถานที่ที่คุณเลือก ดินเนอร์โรแมนติกสำหรับสองท่านจัดได้ทั้งริมชายหาด บนระเบียงวิลล่า หรือบนดาดฟ้าแบบส่วนตัว',
    zh: '由 Casa De Lipe 团队为您打造极致的私人用餐体验，满足您对美食的一切想象。在您选择的地点安排梦想中的晚餐：双人浪漫晚餐可设于海滩、您的阳台或专属观景台。',
  },
  'Sip fresh juices and classic cocktails at this blissful beachfront alfresco bar. Curb afternoon hunger with delicious snacks served right to your lounger. Relax against the glowing backdrop of the sunset and savour a romantic moment, cocktail in hand, as the sun dips below the horizon.': {
    th: 'จิบน้ำผลไม้สดและค็อกเทลคลาสสิกที่บาร์กลางแจ้งริมชายหาดแห่งนี้ คลายหิวยามบ่ายด้วยของว่างแสนอร่อยที่เสิร์ฟถึงเก้าอี้อาบแดดของคุณ ผ่อนคลายโดยมีพระอาทิตย์ตกเป็นฉากหลัง และดื่มด่ำความโรแมนติกพร้อมค็อกเทลในมือขณะดวงอาทิตย์ลับขอบฟ้า',
    zh: '在这处海滨露天酒吧啜饮鲜榨果汁和经典鸡尾酒。美味小食直接送到您的躺椅旁，为午后解馋。以绚丽的日落为背景尽情放松，手持鸡尾酒，看夕阳沉入大海，沉浸在浪漫之中。',
  },
  'Beachfront alfresco bar for fresh juices, classic cocktails, and snacks as the sun drops into the Andaman.': {
    th: 'บาร์กลางแจ้งริมชายหาด เสิร์ฟน้ำผลไม้สด ค็อกเทลคลาสสิก และของว่าง ขณะพระอาทิตย์ลับลงสู่ทะเลอันดามัน',
    zh: '海滨露天酒吧，在夕阳沉入安达曼海时享用鲜榨果汁、经典鸡尾酒和小食。',
  },
  'View Menu': { th: 'ดูเมนู', zh: '查看菜单' },
  'Good to know': { th: 'ข้อมูลน่ารู้', zh: '温馨提示' },
  'Our hosts can reserve a table or arrange drinks to your lounger during your stay.': {
    th: 'ทีมงานของเรายินดีจองโต๊ะหรือจัดเครื่องดื่มเสิร์ฟถึงเก้าอี้อาบแดดของคุณระหว่างการเข้าพัก',
    zh: '入住期间，我们的团队可为您预订餐桌，或将饮品送到您的躺椅旁。',
  },

  // Experiences
  Kayaking: { th: 'พายเรือคายัค', zh: '皮划艇' },
  Massage: { th: 'นวดสปา', zh: '按摩' },
  'Island Tour Join Trip': { th: 'ทัวร์เที่ยวเกาะแบบจอยทริป', zh: '跳岛游（拼团）' },
  'Island Tour Private Trip': { th: 'ทัวร์เที่ยวเกาะแบบส่วนตัว', zh: '私人包船跳岛游' },
  'Sunset Catamaran Join Trip': { th: 'ล่องเรือคาตามารันชมพระอาทิตย์ตก (จอยทริป)', zh: '日落双体船之旅（拼团）' },
  '60 mins': { th: '60 นาที', zh: '60 分钟' },
  'Spa Treatment': { th: 'ทรีตเมนต์สปา', zh: '水疗护理' },
  '5–6 hours': { th: '5–6 ชั่วโมง', zh: '5–6 小时' },
  '5–6 hours · Private': { th: '5–6 ชั่วโมง · ส่วนตัว', zh: '5–6 小时 · 私人' },
  '2 hours': { th: '2 ชั่วโมง', zh: '2 小时' },
  'Create your own adventure! Explore the rich marine life of Koh Lipe in one of our clear kayaks and enjoy the amazing sight of coral and fish in the water beneath you.': {
    th: 'ออกผจญภัยในแบบของคุณ! สำรวจธรรมชาติทางทะเลอันอุดมสมบูรณ์ของเกาะหลีเป๊ะด้วยเรือคายัคใสของเรา เป็นประสบการณ์สุดว้าวที่ได้เห็นปะการังและฝูงปลาใต้ทะเลจากบนเรือคายัค!',
    zh: '开启属于您的冒险！乘坐我们的透明皮划艇，探索丽贝岛丰富的海洋生态。在艇上就能看到海底的珊瑚和鱼群，体验非常奇妙！',
  },
  'Duration: 60 minutes': { th: 'ระยะเวลา: 60 นาที', zh: '时长：60 分钟' },
  'Clear kayak over coral gardens': { th: 'พายเรือคายัคใสเหนือสวนปะการัง', zh: '乘透明皮划艇游览珊瑚花园' },
  'Best enjoyed in calm morning water': { th: 'เหมาะที่สุดในช่วงเช้าที่น้ำทะเลสงบ', zh: '最适合在风平浪静的早晨体验' },
  'Indulge in a rejuvenating spa treatment on your balcony or at our spa.': {
    th: 'ผ่อนคลายด้วยทรีตเมนต์สปาฟื้นฟูร่างกาย ที่ระเบียงวิลล่าของคุณหรือที่สปาของเรา',
    zh: '在您的阳台或我们的水疗中心，享受焕活身心的水疗护理。',
  },
  'Foot Massage: 60 mins': { th: 'นวดเท้า: 60 นาที', zh: '足部按摩：60 分钟' },
  'Traditional Thai Massage: 60 mins': { th: 'นวดแผนไทย: 60 นาที', zh: '传统泰式按摩：60 分钟' },
  'Traditional Thai Oil Massage: 60 mins': { th: 'นวดน้ำมันแผนไทย: 60 นาที', zh: '传统泰式精油按摩：60 分钟' },
  'Tension Reliever: 60 mins': { th: 'นวดคลายเส้น: 60 นาที', zh: '舒压按摩：60 分钟' },
  'Join fellow travellers on a shared boat trip to snorkel around the islands near Koh Lipe, with a guide, snorkelling gear and lunch included.': {
    th: 'ร่วมเดินทางไปกับนักท่องเที่ยวท่านอื่นในทริปล่องเรือแบบกรุ๊ป ไปดำน้ำตื้นรอบหมู่เกาะใกล้เกาะหลีเป๊ะ พร้อมไกด์ อุปกรณ์ดำน้ำตื้น และอาหารกลางวัน',
    zh: '与其他游客同乘一船，前往丽贝岛周边岛屿浮潜，费用包含导游、浮潜装备和午餐。',
  },
  'A relaxed way to see more of the Andaman in one day. We leave from our private beach in the morning and return in the afternoon.': {
    th: 'วิธีสบายๆ ที่จะได้เห็นทะเลอันดามันมากขึ้นในหนึ่งวัน ออกเดินทางจากหาดส่วนตัวของเราในตอนเช้าและกลับถึงรีสอร์ตในตอนบ่าย',
    zh: '轻松一日，领略更多安达曼海风光。上午从我们的私人海滩出发，下午返回度假村。',
  },
  'Explore the islands near Koh Lipe on your own private boat with a guide, snorkelling gear and lunch included.': {
    th: 'เที่ยวหมู่เกาะใกล้เกาะหลีเป๊ะด้วยเรือส่วนตัว พร้อมไกด์ อุปกรณ์ดำน้ำตื้น และอาหารกลางวัน',
    zh: '乘坐专属私人船只探索丽贝岛周边岛屿，费用包含导游、浮潜装备和午餐。',
  },
  'With the boat reserved for your party, this trip suits couples, families and friends who want a day at sea to themselves.': {
    th: 'เรือทั้งลำสงวนไว้สำหรับกลุ่มของคุณ จึงเหมาะกับคู่รัก ครอบครัว และกลุ่มเพื่อนที่อยากใช้เวลาหนึ่งวันกลางทะเลอย่างเป็นส่วนตัว',
    zh: '整艘船只为您一行人保留，适合想独享海上一日时光的情侣、家庭和朋友。',
  },
  'Duration: Approximately 5-6 hours, depending on the tides and weather conditions': {
    th: 'ระยะเวลา: ประมาณ 5–6 ชั่วโมง ขึ้นอยู่กับระดับน้ำขึ้นน้ำลงและสภาพอากาศ',
    zh: '时长：约 5–6 小时，视潮汐和天气情况而定',
  },
  'Programme Outline:': { th: 'กำหนดการ:', zh: '行程安排：' },
  '9.30 am Depart from Casa De Lipe’s private beach': {
    th: '09.30 น. ออกเดินทางจากหาดส่วนตัวของ Casa De Lipe',
    zh: '上午 9:30 从 Casa De Lipe 私人海滩出发',
  },
  '3.00 pm Arrive back at Casa De Lipe': { th: '15.00 น. เดินทางกลับถึง Casa De Lipe', zh: '下午 3:00 返回 Casa De Lipe' },
  'Included: Transportation, guide, water, snorkelling equipment and life jacket': {
    th: 'รวม: การเดินทาง ไกด์ น้ำดื่ม อุปกรณ์ดำน้ำตื้น เสื้อชูชีพ',
    zh: '包含：交通、导游、饮用水、浮潜装备、救生衣',
  },
  'Included: Lunch box': { th: 'รวม: อาหารกลางวันแบบกล่อง', zh: '包含：午餐盒饭' },
  '*Please reserve at least 1 day in advance.': {
    th: '*กรุณาจองล่วงหน้าอย่างน้อย 1 วัน',
    zh: '*需至少提前 1 天预订。',
  },
  'Trips depend on weather conditions.': { th: 'การออกทริปขึ้นอยู่กับสภาพอากาศ', zh: '行程视天气情况而定。' },
  'Enjoy an exciting yet relaxing outing at sea aboard a luxury catamaran, and watch a beautiful sunset in the middle of the Andaman Sea.': {
    th: 'สนุกและผ่อนคลายกลางทะเลบนเรือคาตามารันสุดหรู ชมพระอาทิตย์ตกอันงดงามกลางทะเลอันดามัน',
    zh: '乘坐豪华双体船出海，度过刺激又放松的时光，在安达曼海中央欣赏绝美日落。',
  },
  'Duration: Approximately 2 hours, depending on the tides and weather conditions': {
    th: 'ระยะเวลา: ประมาณ 2 ชั่วโมง ขึ้นอยู่กับระดับน้ำขึ้นน้ำลงและสภาพอากาศ',
    zh: '时长：约 2 小时，视潮汐和天气情况而定',
  },
  'Included: Snacks and transfer from the resort': { th: 'รวม: ของว่างและบริการรับส่งจากรีสอร์ต', zh: '包含：小食及度假村接送' },
  'Wellness and the Andaman': { th: 'สุขภาพและทะเลอันดามัน', zh: '身心健康与安达曼海' },
  'It is our great pleasure to introduce our wide range of carefully selected activities, designed to immerse you in Lipe’s fascinating surroundings. Whatever your interests, you will find something here to create lasting memories.': {
    th: 'เรายินดีอย่างยิ่งที่จะแนะนำกิจกรรมหลากหลายที่รีสอร์ตคัดสรรมาอย่างพิถีพิถัน เพื่อให้คุณได้ดื่มด่ำกับธรรมชาติอันน่าหลงใหลของเกาะหลีเป๊ะ ไม่ว่าคุณจะชื่นชอบสิ่งใด กิจกรรมของเราจะสร้างความทรงจำที่ไม่มีวันลืม',
    zh: '我们非常荣幸为您介绍度假村精心挑选的各类活动，让您沉浸于丽贝岛迷人的自然环境之中。无论您的兴趣是什么，我们的活动都将为您留下难忘的回忆。',
  },
  'Discover the unspoilt Andaman coast by boat. Enjoy snorkelling off the famous Koh Jabang, or take in the panoramic view as the sun sets from a yacht. After an adventurous day out, indulge in a rejuvenating treatment on your balcony or at our spa. Our Guest Experiences Team is on hand to help you create an unforgettable stay.': {
    th: 'ล่องเรือสำรวจชายฝั่งอันดามันที่ยังคงความบริสุทธิ์ ดำน้ำตื้นที่เกาะจาบังอันเลื่องชื่อ หรือชมวิวพาโนรามาขณะพระอาทิตย์ตกบนเรือยอชต์ หลังจากผจญภัยมาทั้งวัน ผ่อนคลายด้วยทรีตเมนต์สปาที่ระเบียงวิลล่าหรือที่สปาของเรา ทีมดูแลผู้เข้าพักของเราพร้อมช่วยให้การพักผ่อนของคุณน่าประทับใจ',
    zh: '乘船探索未经雕琢的安达曼海岸。在著名的加邦岛（Koh Jabang）浮潜，或在游艇上欣赏日落全景。冒险一天后，在您的阳台或我们的水疗中心享受焕活身心的护理。我们的住客体验团队随时为您效劳，助您打造难忘的假期。',
  },
  Enquire: { th: 'สอบถาม', zh: '咨询' },
  'Please reserve at least one day in advance. Sea trips depend on tides and weather. Our hosts can arrange the details during your stay.': {
    th: 'กรุณาจองล่วงหน้าอย่างน้อยหนึ่งวัน ทริปทางทะเลขึ้นอยู่กับระดับน้ำและสภาพอากาศ ทีมงานของเรายินดีจัดการรายละเอียดให้ระหว่างการเข้าพัก',
    zh: '请至少提前一天预订。出海行程视潮汐和天气而定，我们的团队可在您入住期间安排相关细节。',
  },

  // Weddings and events
  'Wedding package': { th: 'แพ็กเกจงานแต่งงาน', zh: '婚礼套餐' },
  'Romantic Western Wedding Package': { th: 'แพ็กเกจงานแต่งงานแบบตะวันตกสุดโรแมนติก', zh: '浪漫西式婚礼套餐' },
  'Thai Serenity Wedding Experience': { th: 'พิธีแต่งงานแบบไทย Thai Serenity', zh: '泰式宁静婚礼体验' },
  'Tailored Events and Ceremonies': { th: 'งานพิเศษและพิธีการที่ออกแบบเพื่อคุณ', zh: '量身定制的活动与仪式' },
  'Celebrate your union in paradise, where the white sand shore sets the scene for an ideal wedding. Make the day even more memorable with an indulgent dining experience tailored by our experienced chefs, while our events team takes care of every last detail.': {
    th: 'เฉลิมฉลองการเริ่มต้นชีวิตคู่บนหาดทรายขาวราวสรวงสวรรค์ ฉากงานแต่งงานในฝัน เติมเต็มวันสำคัญด้วยมื้ออาหารสุดพิเศษที่เชฟผู้มากประสบการณ์รังสรรค์เพื่อคุณ ขณะที่ทีมจัดงานของเราดูแลทุกรายละเอียดให้สมบูรณ์แบบ',
    zh: '在如天堂般的白沙海岸庆祝你们的结合，打造理想的婚礼场景。由经验丰富的厨师团队为您量身打造难忘的盛宴，我们的活动团队将照顾好每一个细节，确保一切完美。',
  },
  'Say “I do” on the white sand of Koh Lipe, with a beachfront canopy, floral aisle, and a celebrant by the Andaman.': {
    th: 'กล่าวคำสัญญารักบนหาดทรายขาวของเกาะหลีเป๊ะ พร้อมซุ้มริมชายหาด ทางเดินประดับดอกไม้ และผู้ประกอบพิธีริมทะเลอันดามัน',
    zh: '在丽贝岛的白色沙滩上许下誓言，海滨花亭、鲜花通道，以及安达曼海畔的证婚人，一应俱全。',
  },
  'A traditional Thai ceremony on Koh Lipe — monk blessing, Khan Mak procession, and Rod-Nam-Sang water blessing.': {
    th: 'พิธีแต่งงานแบบไทยดั้งเดิมบนเกาะหลีเป๊ะ ทั้งพิธีสงฆ์ ขบวนขันหมาก และพิธีรดน้ำสังข์',
    zh: '在丽贝岛举行的传统泰式婚礼：僧侣祈福、聘礼游行（Khan Mak）及洒圣水祝福仪式（Rod Nam Sang）。',
  },
  'Up to 30 guests · Package price includes service charge and applicable tax': {
    th: 'รองรับแขกสูงสุด 30 ท่าน · ราคาแพ็กเกจรวมค่าบริการและภาษีที่เกี่ยวข้อง',
    zh: '最多 30 位宾客 · 套餐价格已含服务费及相关税费',
  },
  'Celebrate your love amidst the stunning beauty of Koh Lipe. A wedding is a sacred union where two hearts become one — a momentous occasion filled with love, traditions, and cherished memories. This package blends the serenity of Koh Lipe’s beaches with the magic of your love story.': {
    th: 'เฉลิมฉลองความรักท่ามกลางความงดงามของเกาะหลีเป๊ะ งานแต่งงานคือการรวมใจสองดวงให้เป็นหนึ่งเดียว เป็นช่วงเวลาสำคัญที่เต็มไปด้วยความรัก ประเพณี และความทรงจำอันล้ำค่า แพ็กเกจนี้ผสานความสงบของชายหาดเกาะหลีเป๊ะเข้ากับเรื่องราวความรักอันมหัศจรรย์ของคุณ',
    zh: '在丽贝岛的绝美风光中庆祝你们的爱情。婚礼是两颗心合而为一的神圣结合，是充满爱、传统与珍贵回忆的重要时刻。本套餐将丽贝岛海滩的宁静与你们爱情故事的美好融为一体。',
  },
  'Discover the essence of Thai wedding traditions on Koh Lipe. A traditional Thai wedding comprises two distinct but equally important parts: the legal and ceremonial aspects. While legal formalities are handled separately, the heart of the ceremony lies in the sacred union witnessed by loved ones.': {
    th: 'สัมผัสแก่นแท้ของประเพณีการแต่งงานแบบไทยบนเกาะหลีเป๊ะ งานแต่งงานแบบไทยประกอบด้วยสองส่วนที่สำคัญเท่าเทียมกัน คือการจดทะเบียนสมรสตามกฎหมายและพิธีการ แม้การจดทะเบียนจะดำเนินการแยกต่างหาก แต่หัวใจของพิธีคือการรวมใจอันศักดิ์สิทธิ์ต่อหน้าคนที่คุณรัก',
    zh: '在丽贝岛探寻泰式婚礼传统的精髓。传统泰式婚礼包含两个同样重要的部分：法律手续与婚礼仪式。法律手续另行办理，而仪式的核心，是在亲友见证下的神圣结合。',
  },
  'Plan your wedding': { th: 'วางแผนงานแต่งงานของคุณ', zh: '策划您的婚礼' },
  'Package highlights': { th: 'ไฮไลต์ของแพ็กเกจ', zh: '套餐亮点' },
  'Ceremony inclusions': { th: 'สิ่งที่รวมในพิธี', zh: '仪式包含项目' },
  'Romantic bedroom setup on your wedding night': { th: 'ตกแต่งห้องนอนสุดโรแมนติกในคืนแต่งงาน', zh: '新婚之夜浪漫卧室布置' },
  'Personal wedding planner': { th: 'ผู้วางแผนงานแต่งงานส่วนตัว', zh: '私人婚礼策划师' },
  'Wedding celebrant for vows and rings': { th: 'ผู้ประกอบพิธีกล่าวคำสาบานและแลกแหวน', zh: '主持誓言与交换戒指的证婚人' },
  'Unity Sand Ceremony': { th: 'พิธีรวมทรายแห่งความรัก (Unity Sand)', zh: '合沙仪式' },
  'Resort wedding certificate (non-legal keepsake)': {
    th: 'ใบรับรองการแต่งงานจากรีสอร์ต (เป็นของที่ระลึก ไม่มีผลทางกฎหมาย)',
    zh: '度假村婚礼证书（纪念用，不具法律效力）',
  },
  'Beachfront wedding ceremony': { th: 'พิธีแต่งงานริมชายหาด', zh: '海滨婚礼仪式' },
  'Wedding canopy with floral decorations': { th: 'ซุ้มงานแต่งงานประดับดอกไม้', zh: '鲜花装饰的婚礼花亭' },
  'Ceremonial table with flower centrepiece': { th: 'โต๊ะพิธีพร้อมแจกันดอกไม้กลางโต๊ะ', zh: '配有中央花饰的仪式桌' },
  'Flower petals along the aisle': { th: 'โปรยกลีบดอกไม้ตลอดทางเดิน', zh: '通道两旁铺撒花瓣' },
  '4 flower stands, bridal bouquet, groom’s boutonniere, and 4 guest boutonnieres': {
    th: 'แท่นดอกไม้ 4 แท่น ช่อดอกไม้เจ้าสาว ดอกไม้ติดอกเจ้าบ่าว และดอกไม้ติดอกแขก 4 ท่าน',
    zh: '4 个花架、新娘手捧花、新郎胸花及 4 朵宾客胸花',
  },
  'Bridal toast with a bottle of sparkling wine': { th: 'ดื่มอวยพรคู่บ่าวสาวด้วยสปาร์กลิงไวน์ 1 ขวด', zh: '一瓶起泡酒用于新人祝酒' },
  'Seating for up to 30 guests': { th: 'ที่นั่งสำหรับแขกสูงสุด 30 ท่าน', zh: '最多可容纳 30 位宾客入座' },
  'Dedicated wedding planner': { th: 'ผู้วางแผนงานแต่งงานดูแลเฉพาะคุณ', zh: '专属婚礼策划师' },
  'Romantic floral decorations in your room on the wedding night': {
    th: 'ตกแต่งดอกไม้สุดโรแมนติกในห้องพักคืนแต่งงาน',
    zh: '新婚之夜客房浪漫鲜花布置',
  },
  'Resort exclusive wedding certificate (non-legal)': {
    th: 'ใบรับรองการแต่งงานพิเศษจากรีสอร์ต (ไม่มีผลทางกฎหมาย)',
    zh: '度假村专属婚礼证书（不具法律效力）',
  },
  'Monk Blessing Ceremony': { th: 'พิธีสงฆ์เจริญพระพุทธมนต์', zh: '僧侣祈福仪式' },
  'Khan Mak (engagement tray) procession': { th: 'ขบวนแห่ขันหมาก', zh: '聘礼游行（Khan Mak）' },
  'Rod-Nam-Sang water blessing with a conch shell': { th: 'พิธีรดน้ำสังข์', zh: '以海螺洒圣水祝福（Rod Nam Sang）' },
  'Buddhist altar with offerings': { th: 'โต๊ะหมู่บูชาพร้อมเครื่องสักการะ', zh: '配有供品的佛坛' },
  'Elegant fabric and floral designs at the ceremony station': {
    th: 'การตกแต่งผ้าและดอกไม้อย่างสวยงามในบริเวณพิธี',
    zh: '仪式区优雅的布艺与花艺布置',
  },
  'Water blessing altar adorned with flowers': { th: 'ตั่งรดน้ำสังข์ประดับดอกไม้', zh: '鲜花装饰的洒水祝福台' },
  'Wedding garlands for the bride and groom': { th: 'พวงมาลัยสำหรับเจ้าบ่าวและเจ้าสาว', zh: '新郎新娘花环' },
  'Corsages for the groom and special guests': { th: 'ดอกไม้ติดอกสำหรับเจ้าบ่าวและแขกคนสำคัญ', zh: '新郎及贵宾胸花' },

  // Offers, gallery, about, location, sales
  Promotion: { th: 'โปรโมชัน', zh: '促销' },
  'Book direct for seasonal offers': { th: 'จองตรงเพื่อรับข้อเสนอตามฤดูกาล', zh: '官网直订，享季节优惠' },
  'Website-only packages are released throughout the year, from long-stay villa rates to romantic dinners on the Oceanfront Deck. Contact our hosts for the latest availability and to tailor your stay around island tours, spa treatments and sunset catamaran cruises.': {
    th: 'เรามีแพ็กเกจเฉพาะเว็บไซต์ตลอดทั้งปี ตั้งแต่ราคาวิลล่าสำหรับพักระยะยาวไปจนถึงดินเนอร์โรแมนติกบนดาดฟ้าริมทะเล ติดต่อทีมงานของเราเพื่อสอบถามห้องว่างล่าสุด และออกแบบการพักผ่อนร่วมกับทัวร์เที่ยวเกาะ สปา และเรือคาตามารันชมพระอาทิตย์ตก',
    zh: '我们全年推出官网专享套餐，从长住别墅优惠到海滨观景台浪漫晚餐应有尽有。欢迎联系我们的团队了解最新空房，并结合跳岛游、水疗和日落双体船定制您的行程。',
  },
  'Current published promotions will appear here as they open. Until then, write to us with your dates and we will hold the best available villa.': {
    th: 'โปรโมชันล่าสุดจะแสดงที่นี่เมื่อเปิดให้จอง ระหว่างนี้ส่งวันที่ที่คุณต้องการมาหาเรา แล้วเราจะสำรองวิลล่าที่ดีที่สุดที่มีให้คุณ',
    zh: '最新促销一经推出将在此公布。在此之前，请将您的日期发给我们，我们将为您保留最好的可用别墅。',
  },
  'Request an offer': { th: 'ขอรับข้อเสนอ', zh: '索取优惠' },
  'The Casa De Lipe Gallery': { th: 'แกลเลอรี Casa De Lipe', zh: 'Casa De Lipe 图库' },
  Overview: { th: 'ภาพรวม', zh: '全景' },
  Resort: { th: 'รีสอร์ต', zh: '度假村' },
  'Around Koh Lipe': { th: 'รอบเกาะหลีเป๊ะ', zh: '丽贝岛周边' },
  'Welcome to our Casa': { th: 'ยินดีต้อนรับสู่ Casa ของเรา', zh: '欢迎来到我们的 Casa' },
  'A tropical beach paradise with contemporary, cosy architecture': {
    th: 'สวรรค์ริมหาดเขตร้อนกับสถาปัตยกรรมร่วมสมัยที่อบอุ่น',
    zh: '现代温馨建筑与热带海滩天堂的完美结合',
  },
  'Casa De Lipe sits on the sunset side of Lipe Island, 80 kilometres west of Satun Province. The island is known as the Maldives of Thailand for its crystal-clear Andaman waters and lies within Tarutao National Park, Thailand’s first national marine park.': {
    th: 'Casa De Lipe ตั้งอยู่บนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะ ห่างจากจังหวัดสตูลไปทางตะวันตก 80 กิโลเมตร เกาะแห่งนี้ได้ชื่อว่าเป็นมัลดีฟส์เมืองไทยด้วยน้ำทะเลอันดามันที่ใสราวคริสตัล หลีเป๊ะอยู่ในความดูแลของอุทยานแห่งชาติตะรุเตา อุทยานแห่งชาติทางทะเลแห่งแรกของประเทศไทย',
    zh: 'Casa De Lipe 坐落于丽贝岛的日落一侧，位于沙敦府以西 80 公里处。丽贝岛因清澈见底的安达曼海水而被誉为“泰国的马尔代夫”，隶属于泰国第一座国家海洋公园——塔鲁陶国家公园。',
  },
  'With only ten villas, the resort offers a truly exclusive stay. Breathe in the fresh air and dive into the tranquil waters of Lipe, home to one of Thailand’s most beautiful coastlines. Stroll along Casa De Lipe’s private beach and take a plunge in the open sea, greeted by the marine life of Tarutao.': {
    th: 'รีสอร์ตมีเพียง 10 วิลล่าเพื่อความเป็นส่วนตัว สูดอากาศบริสุทธิ์และดำดิ่งสู่ท้องทะเลอันสงบของหลีเป๊ะ หนึ่งในชายฝั่งที่สวยที่สุดของประเทศไทย เดินเล่นบนหาดส่วนตัวของ Casa De Lipe แล้วกระโดดลงสู่มหาสมุทรอันกว้างใหญ่ พบกับสัตว์ทะเลแห่งตะรุเตา',
    zh: '度假村仅设十栋别墅，尊享私密体验。呼吸清新空气，潜入宁静的丽贝岛海水——泰国最美的海岸线之一。漫步 Casa De Lipe 的私人海滩，投入无垠大海，与塔鲁陶的海洋生物相遇。',
  },
  'Getting here': { th: 'การเดินทาง', zh: '交通指南' },
  'Hat Yai or Trang, then the sea': { th: 'บินสู่หาดใหญ่หรือตรัง แล้วต่อเรือ', zh: '经合艾或董里，再乘船出海' },
  'Guests travel to Hat Yai International Airport or Trang Airport, then take the resort’s limousine for a seamless drive to Pakbara Pier, followed by the ferry to Koh Lipe. Surrounding islands such as Tarutao and Kai can be visited on the way.': {
    th: 'ผู้เข้าพักเดินทางมายังท่าอากาศยานนานาชาติหาดใหญ่หรือท่าอากาศยานตรัง จากนั้นนั่งรถลีมูซีนของรีสอร์ตไปยังท่าเรือปากบารา แล้วต่อเรือเฟอร์รี่ไปเกาะหลีเป๊ะ ระหว่างทางสามารถแวะเที่ยวเกาะใกล้เคียง เช่น เกาะตะรุเตาและเกาะไข่',
    zh: '住客可飞抵合艾国际机场或董里机场，再乘坐度假村专车直达巴卡拉码头（Pakbara），然后乘渡轮前往丽贝岛。途中还可游览塔鲁陶岛和蛋岛等周边岛屿。',
  },
  'View location': { th: 'ดูที่ตั้ง', zh: '查看位置' },
  'Koh Lipe, Satun': { th: 'เกาะหลีเป๊ะ จ.สตูล', zh: '沙敦府丽贝岛' },
  'On the sunset side of the island': { th: 'บนฝั่งพระอาทิตย์ตกของเกาะ', zh: '坐落于岛屿的日落一侧' },
  'Perched on the west shore of Lipe Island — queen of the Andaman Sea, north of the Malay Peninsula — Casa De Lipe is known for its unique, warm and homely beachfront living and for offering an unparalleled escape. All villas sit on a lush hillside facing the private beach, surrounded by tranquillity.': {
    th: 'Casa De Lipe ตั้งอยู่บนชายฝั่งตะวันตกของเกาะหลีเป๊ะ ราชินีแห่งทะเลอันดามันทางเหนือของคาบสมุทรมลายู โดดเด่นด้วยบรรยากาศการพักริมทะเลที่อบอุ่นเหมือนบ้าน และการหลีกหนีที่ไม่เหมือนใคร ทุกวิลล่าตั้งอยู่บนเนินเขาเขียวขจีหันหน้าสู่หาดส่วนตัวที่เต็มไปด้วยความสงบ',
    zh: 'Casa De Lipe 坐落于丽贝岛西岸——这座位于马来半岛以北的“安达曼海女王”。度假村以独特、温馨如家的海滨生活和无与伦比的避世体验而闻名。所有别墅都建在面朝私人海滩的葱郁山坡上，处处宁静。',
  },
  'Fly to Hat Yai or Trang, continue by resort limousine to Pakbara Pier, then take the ferry across Tarutao National Park to Koh Lipe.': {
    th: 'บินสู่หาดใหญ่หรือตรัง ต่อรถลีมูซีนของรีสอร์ตไปยังท่าเรือปากบารา แล้วนั่งเรือเฟอร์รี่ผ่านอุทยานแห่งชาติตะรุเตาสู่เกาะหลีเป๊ะ',
    zh: '飞抵合艾或董里，乘坐度假村专车前往巴卡拉码头，再乘渡轮穿越塔鲁陶国家公园抵达丽贝岛。',
  },
  'Open in Google Maps': { th: 'เปิดใน Google Maps', zh: '在 Google 地图中打开' },
  'Show map': { th: 'แสดงแผนที่', zh: '显示地图' },
  'Casa De Lipe map': { th: 'แผนที่ Casa De Lipe', zh: 'Casa De Lipe 地图' },
  'Let us arrange your transfer': { th: 'ให้เราจัดการการเดินทางให้คุณ', zh: '交给我们安排接送' },
  'Limousine, ferry, and villa arrival can be planned in one message.': {
    th: 'รถลีมูซีน เรือเฟอร์รี่ และการเดินทางถึงวิลล่า จัดการได้ในข้อความเดียว',
    zh: '专车、渡轮与抵达别墅，一条消息即可全部安排。',
  },
  'Contact the team': { th: 'ติดต่อทีมงาน', zh: '联系我们的团队' },
  'Andaman Paradise Getaway': { th: 'สวรรค์แห่งการพักผ่อนในอันดามัน', zh: '安达曼天堂度假地' },
  'Perched on the sunset side of Lipe Island, the queen of the Andaman Sea north of the Malay Peninsula, Casa De Lipe is known for its unique, warm and homely beachfront living and for offering an unparalleled escape.': {
    th: 'ตั้งอยู่บนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะ ราชินีแห่งทะเลอันดามันทางเหนือของคาบสมุทรมลายู Casa De Lipe โดดเด่นด้วยการพักอาศัยริมทะเลที่อบอุ่นเหมือนบ้านและประสบการณ์การพักผ่อนที่ไม่มีใครเหมือน',
    zh: '坐落于丽贝岛的日落一侧——这座位于马来半岛以北的“安达曼海女王”。Casa De Lipe 以独特、温馨如家的海滨生活和无与伦比的避世体验而闻名。',
  },
  'This ten-villa property sits on the west side of Lipe Island, where picturesque sunsets keep you dreaming. All the villas are set in lush surroundings facing the private beach, where tranquillity abounds.': {
    th: 'รีสอร์ตที่มีเพียง 10 วิลล่าบนฝั่งตะวันตกของเกาะหลีเป๊ะ ที่ซึ่งพระอาทิตย์ตกอันงดงามทำให้คุณเคลิ้มฝัน ทุกวิลล่าตั้งอยู่ท่ามกลางภูมิทัศน์เขียวขจีหันหน้าสู่หาดส่วนตัวที่เงียบสงบ',
    zh: '仅有十栋别墅的度假村坐落于丽贝岛西侧，如画的日落令人流连忘返。所有别墅都掩映在葱郁的景致中，面朝宁静的私人海滩。',
  },
  'For current availability and private viewings, please write to {email} or call {phone}.': {
    th: 'สอบถามวิลล่าที่มีขายและนัดชมโครงการ กรุณาอีเมลถึง {email} หรือโทร {phone}',
    zh: '如需了解在售别墅或预约私人看房，请发送邮件至 {email} 或致电 {phone}。',
  },
  'Download the residences brochure': { th: 'ดาวน์โหลดโบรชัวร์ที่พัก', zh: '下载住宅手册' },
  'Enquire to purchase': { th: 'สอบถามเพื่อซื้อ', zh: '咨询购买' },
  'Casa De Lipe villas for sale': { th: 'วิลล่า Casa De Lipe สำหรับขาย', zh: 'Casa De Lipe 别墅出售' },

  // Contact and FAQ
  'Write to the residence': { th: 'ส่งข้อความถึงรีสอร์ต', zh: '给度假村留言' },
  'We will hold your villa and arrange the rest': { th: 'เราจะสำรองวิลล่าและจัดการทุกอย่างให้คุณ', zh: '我们为您保留别墅，并安排好一切' },
  'Tell us your dates, preferred villa, and any dinners, tours, or transfers. Our hosts reply directly from Casa De Lipe.': {
    th: 'แจ้งวันที่เข้าพัก วิลล่าที่ต้องการ และดินเนอร์ ทัวร์ หรือการรับส่งที่ต้องการ ทีมงานของ Casa De Lipe จะตอบกลับคุณโดยตรง',
    zh: '请告诉我们您的日期、心仪的别墅，以及需要的晚餐、行程或接送服务。Casa De Lipe 的团队会直接回复您。',
  },
  Address: { th: 'ที่อยู่', zh: '地址' },
  Phone: { th: 'โทรศัพท์', zh: '电话' },
  Email: { th: 'อีเมล', zh: '电子邮件' },
  Follow: { th: 'ติดตามเรา', zh: '关注我们' },
  'Thank you. Your enquiry has been sent and our hosts will reply to you by email soon.': {
    th: 'ขอบคุณที่ติดต่อเรา ข้อความสอบถามของคุณถูกส่งเรียบร้อยแล้ว ทีมงานจะตอบกลับทางอีเมลโดยเร็ว',
    zh: '谢谢！您的咨询已发送，我们的团队将尽快通过电子邮件回复您。',
  },
  'We could not send your enquiry just now.': {
    th: 'ขออภัย ระบบไม่สามารถส่งข้อความได้ในขณะนี้',
    zh: '抱歉，暂时无法发送您的咨询。',
  },
  'Send it from your email app instead': {
    th: 'ส่งผ่านแอปอีเมลของคุณแทน',
    zh: '改用您的邮件应用发送',
  },
  'or call us on {phone}.': {
    th: 'หรือโทรหาเราที่ {phone}',
    zh: '或致电 {phone}。',
  },
  'Sending…': { th: 'กำลังส่ง…', zh: '发送中…' },
  'Enquiry type': { th: 'เรื่องที่ต้องการสอบถาม', zh: '咨询类型' },
  'Full name': { th: 'ชื่อ-นามสกุล', zh: '姓名' },
  Telephone: { th: 'เบอร์โทรศัพท์', zh: '电话号码' },
  Villa: { th: 'วิลล่า', zh: '别墅' },
  'Any villa': { th: 'วิลล่าใดก็ได้', zh: '任意别墅' },
  'Villa reservation': { th: 'จองวิลล่า', zh: '预订别墅' },
  'Special offer': { th: 'ข้อเสนอพิเศษ', zh: '特别优惠' },
  'Villa for sale': { th: 'วิลล่าขาย', zh: '别墅出售' },
  'Tell us about your stay': { th: 'เล่าให้เราฟังเกี่ยวกับการเข้าพักของคุณ', zh: '请介绍您的入住需求' },
  'Send enquiry': { th: 'ส่งข้อความสอบถาม', zh: '发送咨询' },
  'Find us on the sunset shore': { th: 'พบเราได้ที่ชายฝั่งพระอาทิตย์ตก', zh: '我们在日落海岸等您' },
  'Casa De Lipe sits on the north-west coast of Koh Lipe near Sunset Beach.': {
    th: 'Casa De Lipe ตั้งอยู่บนชายฝั่งตะวันตกเฉียงเหนือของเกาะหลีเป๊ะ ใกล้หาดซันเซ็ต',
    zh: 'Casa De Lipe 位于丽贝岛西北海岸，靠近日落海滩。',
  },
  'Casa De Lipe Google Map': { th: 'แผนที่ Google ของ Casa De Lipe', zh: 'Casa De Lipe 谷歌地图' },
  'Questions before you arrive': { th: 'คำถามก่อนการเดินทาง', zh: '抵达前的常见问题' },
  'Where is Casa De Lipe?': { th: 'Casa De Lipe ตั้งอยู่ที่ไหน', zh: 'Casa De Lipe 在哪里？' },
  'Casa De Lipe sits on the sunset (west) side of Koh Lipe, Satun — often called the Maldives of Thailand — inside Tarutao National Park, Thailand’s first national marine park. The address is 88 M.8 Koh Lipe, T. Koh Sarai, Mueang Satun, Satun 91000.': {
    th: 'Casa De Lipe ตั้งอยู่ฝั่งพระอาทิตย์ตก (ฝั่งตะวันตก) ของเกาะหลีเป๊ะ จังหวัดสตูล ซึ่งมักได้รับการขนานนามว่าเป็นมัลดีฟส์เมืองไทย อยู่ภายในอุทยานแห่งชาติตะรุเตา อุทยานแห่งชาติทางทะเลแห่งแรกของประเทศไทย ที่อยู่คือ 88 หมู่ 8 เกาะหลีเป๊ะ ต.เกาะสาหร่าย อ.เมืองสตูล จ.สตูล 91000',
    zh: 'Casa De Lipe 位于沙敦府丽贝岛的日落（西）侧。丽贝岛常被誉为“泰国的马尔代夫”，位于泰国第一座国家海洋公园——塔鲁陶国家公园内。地址：88 M.8 Koh Lipe, T. Koh Sarai, Mueang Satun, Satun 91000。',
  },
  'What time is check-in and check-out?': { th: 'เช็กอินและเช็กเอาต์กี่โมง', zh: '入住和退房时间是几点？' },
  'Check-in is from 2:00 PM to 8:00 PM. Check-out is from 6:00 AM to 11:00 AM. Please tell us your arrival time if you expect to reach the island later in the afternoon.': {
    th: 'เช็กอินได้ตั้งแต่ 14:00 ถึง 20:00 น. และเช็กเอาต์ได้ตั้งแต่ 06:00 ถึง 11:00 น. หากคาดว่าจะถึงเกาะช่วงบ่ายแก่ ๆ กรุณาแจ้งเวลาที่มาถึงให้เราทราบ',
    zh: '入住时间为下午 2:00 至晚上 8:00，退房时间为早上 6:00 至上午 11:00。如预计下午较晚抵达岛上，请告知我们到达时间。',
  },
  'How do I get to the resort?': { th: 'เดินทางไปรีสอร์ตอย่างไร', zh: '如何前往度假村？' },
  'Fly into Hat Yai International Airport or Trang Airport, then take the resort limousine to Pakbara Pier and the ferry to Koh Lipe. Surrounding islands such as Tarutao and Kai can be seen on the way. Our team can arrange the full transfer.': {
    th: 'บินมาลงที่ท่าอากาศยานนานาชาติหาดใหญ่หรือท่าอากาศยานตรัง จากนั้นนั่งรถลีมูซีนของรีสอร์ตไปท่าเรือปากบารา แล้วต่อเรือเฟอร์รี่ไปเกาะหลีเป๊ะ ระหว่างทางจะได้เห็นเกาะใกล้เคียงอย่างเกาะตะรุเตาและเกาะไข่ ทีมงานของเราช่วยจัดการการเดินทางให้ได้ทั้งหมด',
    zh: '飞抵合艾国际机场或董里机场，乘坐度假村专车前往巴卡拉码头，再乘渡轮前往丽贝岛。途中可看到塔鲁陶岛和蛋岛等周边岛屿。我们的团队可为您安排全程接送。',
  },
  'How many villas are there?': { th: 'มีวิลล่าทั้งหมดกี่หลัง', zh: '共有多少栋别墅？' },
  'There are just 10 villas: Honeymoon Oceanfront, Honeymoon Ocean View, Deluxe Ocean View and Family Ocean View, each with a private pool, balcony and sea view.': {
    th: 'รีสอร์ตมีเพียง 10 วิลล่าเท่านั้น ได้แก่ วิลล่าฮันนีมูนริมทะเล วิลล่าฮันนีมูนวิวทะเล วิลล่าดีลักซ์วิวทะเล และวิลล่าครอบครัววิวทะเล ทุกหลังมีสระว่ายน้ำส่วนตัว ระเบียง และวิวทะเล',
    zh: '度假村仅有十栋别墅，包括蜜月海滨、蜜月海景、豪华海景和家庭海景别墅，每栋均配有私人泳池、阳台和海景。',
  },
  'Is there a private beach?': { th: 'มีหาดส่วนตัวหรือไม่', zh: '有私人海滩吗？' },
  'Yes. Casa De Lipe has its own private beach on the sunset side of the island. Guests can walk from villa to sand without leaving the property.': {
    th: 'มี Casa De Lipe มีหาดส่วนตัวบนฝั่งพระอาทิตย์ตกของเกาะ ผู้เข้าพักเดินจากวิลล่าลงหาดได้โดยไม่ต้องออกนอกรีสอร์ต',
    zh: '有。Casa De Lipe 在岛屿日落一侧拥有专属私人海滩，住客无需离开度假村即可从别墅步行至沙滩。',
  },
  'What time is breakfast, lunch, and dinner?': { th: 'อาหารเช้า กลางวัน และค่ำ เสิร์ฟกี่โมง', zh: '早餐、午餐和晚餐时间是几点？' },
  'Breakfast is served 7.00–10.30 AM, lunch 11.00 AM–2.00 PM, and dinner 5.00–8.00 PM.': {
    th: 'อาหารเช้าเสิร์ฟเวลา 07.00–10.30 น. อาหารกลางวัน 11.00–14.00 น. และอาหารค่ำ 17.00–20.00 น.',
    zh: '早餐供应时间为上午 7:00–10:30，午餐为上午 11:00–下午 2:00，晚餐为下午 5:00–晚上 8:00。',
  },
  'Can you arrange island tours and kayaking?': { th: 'รีสอร์ตจัดทัวร์เที่ยวเกาะและพายเรือคายัคได้ไหม', zh: '可以安排跳岛游和皮划艇吗？' },
  'Yes. Clear-kayak sessions, shared or private island tours, sunset catamaran trips, and in-villa or spa massage can be booked through the resort. Tours require reservation at least one day in advance and depend on weather and tides.': {
    th: 'ได้ คุณสามารถจองเรือคายัคใส ทัวร์เที่ยวเกาะแบบจอยหรือแบบส่วนตัว ทริปเรือคาตามารันชมพระอาทิตย์ตก และนวดในวิลล่าหรือที่สปา ผ่านรีสอร์ตได้ ทัวร์ต้องจองล่วงหน้าอย่างน้อยหนึ่งวัน และขึ้นอยู่กับสภาพอากาศและระดับน้ำ',
    zh: '可以。透明皮划艇、拼团或私人跳岛游、日落双体船之旅，以及别墅内或水疗中心按摩，均可通过度假村预订。行程需至少提前一天预订，并视天气和潮汐而定。',
  },
  'Do you host weddings?': { th: 'รีสอร์ตรับจัดงานแต่งงานหรือไม่', zh: '可以举办婚礼吗？' },
  'Yes. We host western beachfront ceremonies and traditional Thai serenity weddings for up to 30 guests, with a planner, floral décor, and a commemorative resort certificate.': {
    th: 'รับจัด เรามีพิธีแต่งงานริมชายหาดแบบตะวันตกและพิธีแต่งงานแบบไทยดั้งเดิม รองรับแขกได้สูงสุด 30 ท่าน พร้อมผู้วางแผนงาน การตกแต่งดอกไม้ และใบรับรองที่ระลึกจากรีสอร์ต',
    zh: '可以。我们承办西式海滨婚礼和传统泰式宁静婚礼，最多可容纳 30 位宾客，并提供婚礼策划、鲜花布置和度假村纪念证书。',
  },
  'Are the villas for sale?': { th: 'มีวิลล่าขายหรือไม่', zh: '别墅出售吗？' },
  'Selected residences on the sunset side of Lipe Island may be available. Please contact the team for current villa-for-sale details.': {
    th: 'อาจมีวิลล่าบางหลังบนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะที่เปิดขาย กรุณาติดต่อทีมงานเพื่อสอบถามรายละเอียดล่าสุด',
    zh: '丽贝岛日落一侧的部分别墅可能在售。请联系我们的团队了解最新出售详情。',
  },

  // Legal
  'These terms apply to the use of casadelipe.com and to reservations made directly with Casa De Lipe Pool Villa, Koh Lipe, Satun, Thailand.': {
    th: 'ข้อกำหนดนี้ใช้กับการใช้งานเว็บไซต์ casadelipe.com และการจองโดยตรงกับ Casa De Lipe Pool Villa เกาะหลีเป๊ะ จังหวัดสตูล ประเทศไทย',
    zh: '本条款适用于 casadelipe.com 网站的使用，以及直接向泰国沙敦府丽贝岛 Casa De Lipe Pool Villa 进行的预订。',
  },
  Reservations: { th: 'การจองห้องพัก', zh: '预订' },
  'Online reservations are processed through our secure booking engine operated by Hoteliers.Guru. Rates, inclusions and cancellation conditions shown at the time of booking form part of your reservation.': {
    th: 'การจองออนไลน์ดำเนินการผ่านระบบจองที่ปลอดภัยของเรา ซึ่งให้บริการโดย Hoteliers.Guru ราคา สิ่งที่รวมในแพ็กเกจ และเงื่อนไขการยกเลิกที่แสดงขณะจอง ถือเป็นส่วนหนึ่งของการจองของคุณ',
    zh: '在线预订通过由 Hoteliers.Guru 运营的安全预订系统处理。预订时显示的价格、所含项目及取消条件均构成您预订的一部分。',
  },
  'Reservations made by email, telephone or LINE are confirmed only once you receive a written confirmation from the resort.': {
    th: 'การจองทางอีเมล โทรศัพท์ หรือ LINE จะได้รับการยืนยันเมื่อคุณได้รับการยืนยันเป็นลายลักษณ์อักษรจากรีสอร์ตแล้วเท่านั้น',
    zh: '通过电子邮件、电话或 LINE 进行的预订，仅在您收到度假村的书面确认后方为有效。',
  },
  'Check-in, cancellations and changes': { th: 'การเช็กอิน การยกเลิก และการเปลี่ยนแปลง', zh: '入住、取消与变更' },
  'Cancellation, deposit and no-show conditions depend on the rate you book and are stated in your booking confirmation. Please contact us as early as possible if your plans change.': {
    th: 'เงื่อนไขการยกเลิก เงินมัดจำ และการไม่มาเข้าพัก ขึ้นอยู่กับราคาที่คุณจองและระบุไว้ในอีเมลยืนยันการจอง หากแผนการเดินทางเปลี่ยนแปลง กรุณาติดต่อเราโดยเร็วที่สุด',
    zh: '取消、订金及未入住条件取决于您所预订的价格，并在预订确认中注明。如行程有变，请尽早与我们联系。',
  },
  'Island tours, catamaran trips and kayaking depend on tides and weather. The resort may reschedule or cancel an activity for safety reasons.': {
    th: 'ทัวร์เที่ยวเกาะ ทริปเรือคาตามารัน และการพายเรือคายัค ขึ้นอยู่กับระดับน้ำและสภาพอากาศ รีสอร์ตอาจเลื่อนหรือยกเลิกกิจกรรมเพื่อความปลอดภัย',
    zh: '跳岛游、双体船之旅和皮划艇活动视潮汐和天气而定。出于安全考虑，度假村可能改期或取消活动。',
  },
  'Website content': { th: 'เนื้อหาบนเว็บไซต์', zh: '网站内容' },
  'Photographs, text and logos on this website belong to Casa De Lipe Pool Villa or their respective owners and may not be reused commercially without permission. Search engines may index this content; use for AI model training is not permitted (see robots.txt).': {
    th: 'ภาพถ่าย ข้อความ และโลโก้บนเว็บไซต์นี้เป็นของ Casa De Lipe Pool Villa หรือเจ้าของที่เกี่ยวข้อง ห้ามนำไปใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาต เครื่องมือค้นหาสามารถจัดทำดัชนีเนื้อหานี้ได้ แต่ไม่อนุญาตให้ใช้เพื่อฝึกโมเดล AI (ดู robots.txt)',
    zh: '本网站上的照片、文字和标志归 Casa De Lipe Pool Villa 或其各自所有者所有，未经许可不得用于商业用途。搜索引擎可以索引这些内容，但不得用于训练 AI 模型（见 robots.txt）。',
  },
  'We keep the information on this website accurate, but villa features, menus, opening hours and prices may change without notice.': {
    th: 'เราดูแลข้อมูลบนเว็บไซต์ให้ถูกต้องอยู่เสมอ แต่รายละเอียดวิลล่า เมนู เวลาเปิดบริการ และราคา อาจเปลี่ยนแปลงได้โดยไม่ต้องแจ้งให้ทราบล่วงหน้า',
    zh: '我们力求网站信息准确，但别墅设施、菜单、营业时间和价格可能会在不另行通知的情况下变更。',
  },
  'Governing law': { th: 'กฎหมายที่ใช้บังคับ', zh: '适用法律' },
  'These terms are governed by the laws of the Kingdom of Thailand.': {
    th: 'ข้อกำหนดนี้อยู่ภายใต้กฎหมายแห่งราชอาณาจักรไทย',
    zh: '本条款受泰王国法律管辖。',
  },
  'The Thai and Chinese versions of this website are translations for convenience. If they differ from the English version, the English version applies.': {
    th: 'เว็บไซต์ฉบับภาษาไทยและภาษาจีนเป็นคำแปลเพื่อความสะดวก หากมีความแตกต่างจากฉบับภาษาอังกฤษ ให้ยึดตามฉบับภาษาอังกฤษ',
    zh: '本网站的泰文和中文版本仅为方便阅读而提供的译文。如与英文版本有任何不一致，以英文版本为准。',
  },
  'contact page': { th: 'หน้าติดต่อเรา', zh: '联系页面' },
  'Casa De Lipe Pool Villa, {address}. Telephone {phone}, email {email}. See also our {contact}.': {
    th: 'Casa De Lipe Pool Villa {address} โทรศัพท์ {phone} อีเมล {email} ดูเพิ่มเติมที่{contact}',
    zh: 'Casa De Lipe Pool Villa，{address}。电话 {phone}，电子邮件 {email}。另请参阅我们的{contact}。',
  },
  'This policy explains what personal information Casa De Lipe Pool Villa collects through casadelipe.com and how it is used.': {
    th: 'นโยบายนี้อธิบายว่า Casa De Lipe Pool Villa เก็บรวบรวมข้อมูลส่วนบุคคลใดผ่าน casadelipe.com และนำไปใช้อย่างไร',
    zh: '本政策说明 Casa De Lipe Pool Villa 通过 casadelipe.com 收集哪些个人信息以及如何使用这些信息。',
  },
  'Information we collect': { th: 'ข้อมูลที่เราเก็บรวบรวม', zh: '我们收集的信息' },
  'When you send an enquiry, the details you enter (name, email, telephone, dates and message) are sent securely from our website to the residence by email. We use them only to answer your enquiry and arrange your stay, and delete them when they are no longer needed.': {
    th: 'เมื่อคุณส่งข้อความสอบถาม ข้อมูลที่คุณกรอก (ชื่อ อีเมล โทรศัพท์ วันที่ และข้อความ) จะถูกส่งจากเว็บไซต์ถึงรีสอร์ตทางอีเมลอย่างปลอดภัย เราใช้ข้อมูลนี้เพื่อตอบคำถามและจัดเตรียมการเข้าพักของคุณเท่านั้น และจะลบเมื่อไม่จำเป็นต้องใช้อีกต่อไป',
    zh: '当您发送咨询时，您填写的信息（姓名、电子邮件、电话、日期和留言）会通过我们的网站以电子邮件方式安全发送给度假村。我们仅将其用于回复您的咨询和安排您的入住，并在不再需要时删除。',
  },
  'Reservations are handled by our booking engine provider, Hoteliers.Guru, which processes guest and payment details under its own privacy policy.': {
    th: 'การจองดำเนินการโดย Hoteliers.Guru ผู้ให้บริการระบบจองของเรา ซึ่งประมวลผลข้อมูลผู้เข้าพักและการชำระเงินภายใต้นโยบายความเป็นส่วนตัวของตนเอง',
    zh: '预订由我们的预订系统提供商 Hoteliers.Guru 处理，其依据自身的隐私政策处理住客和付款信息。',
  },
  'The language you choose is part of the page address (for example /th for Thai), so no cookie or browser storage is needed to remember it. We do not sell personal information.': {
    th: 'ภาษาที่คุณเลือกเป็นส่วนหนึ่งของที่อยู่หน้าเว็บ (เช่น /th สำหรับภาษาไทย) จึงไม่ต้องใช้คุกกี้หรือพื้นที่เก็บข้อมูลของเบราว์เซอร์เพื่อจดจำ เราไม่ขายข้อมูลส่วนบุคคล',
    zh: '您选择的语言是网页地址的一部分（例如中文为 /zh），因此无需使用 Cookie 或浏览器存储来记住它。我们不会出售个人信息。',
  },
  'Cookies and browser storage': { th: 'คุกกี้และการจัดเก็บข้อมูลในเบราว์เซอร์', zh: 'Cookie 与浏览器存储' },
  'casadelipe.com does not use advertising, analytics or tracking cookies.': {
    th: 'casadelipe.com ไม่ใช้คุกกี้เพื่อการโฆษณา การวิเคราะห์ หรือการติดตาม',
    zh: 'casadelipe.com 不使用广告、分析或跟踪 Cookie。',
  },
  'When you accept or close the cookie notice, your browser stores one small item (casa-cookie-consent) so the notice is not shown again. It holds only your choice and the date, and you can remove it at any time by clearing your browser data.': {
    th: 'เมื่อคุณกดยอมรับหรือปิดประกาศการใช้คุกกี้ เบราว์เซอร์ของคุณจะจัดเก็บข้อมูลขนาดเล็กหนึ่งรายการ (casa-cookie-consent) เพื่อไม่ให้แสดงประกาศซ้ำ ข้อมูลนี้มีเพียงตัวเลือกของคุณและวันที่ และคุณลบได้ทุกเมื่อด้วยการล้างข้อมูลเบราว์เซอร์',
    zh: '当您接受或关闭 Cookie 声明时，浏览器会保存一项小数据（casa-cookie-consent），以免再次显示该声明。其中仅包含您的选择和日期，您可随时通过清除浏览器数据将其删除。',
  },
  'Fonts are loaded from Google Fonts, which receives your IP address in order to deliver them. Our booking engine (Hoteliers.Guru), Google Maps, LINE, Facebook and Instagram may set their own cookies when you open them, under their own privacy policies.': {
    th: 'ฟอนต์ของเว็บไซต์โหลดจาก Google Fonts ซึ่งจะได้รับหมายเลข IP ของคุณเพื่อส่งฟอนต์ ระบบจองห้องพัก (Hoteliers.Guru), Google Maps, LINE, Facebook และ Instagram อาจตั้งค่าคุกกี้ของตนเองเมื่อคุณเปิดใช้งาน ภายใต้นโยบายความเป็นส่วนตัวของแต่ละบริการ',
    zh: '网站字体由 Google Fonts 加载，Google 会因此获得您的 IP 地址。当您打开我们的预订引擎（Hoteliers.Guru）、Google 地图、LINE、Facebook 和 Instagram 时，这些服务可能会依据其各自的隐私政策设置自己的 Cookie。',
  },
  'Your rights': { th: 'สิทธิของคุณ', zh: '您的权利' },
  'You may ask us to access, correct or delete the personal information we hold about you, in line with the Thai Personal Data Protection Act (PDPA). Email us and we will respond promptly.': {
    th: 'คุณสามารถขอเข้าถึง แก้ไข หรือลบข้อมูลส่วนบุคคลที่เราเก็บไว้ได้ ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล (PDPA) ส่งอีเมลถึงเราแล้วเราจะตอบกลับโดยเร็ว',
    zh: '根据泰国《个人数据保护法》（PDPA），您可以要求查阅、更正或删除我们持有的您的个人信息。请发邮件给我们，我们会尽快回复。',
  },

  // Not found
  'Page Not Found': { th: 'ไม่พบหน้าที่ต้องการ', zh: '页面未找到' },
  'The page you are looking for does not exist or has moved. Start again from the {home}, browse our {villas}, or {contact}.': {
    th: 'ไม่พบหน้าที่คุณต้องการ หรือหน้านี้ถูกย้ายแล้ว เริ่มใหม่ที่{home} ดู{villas}ของเรา หรือ{contact}',
    zh: '您要找的页面不存在或已移动。请返回{home}、浏览我们的{villas}，或{contact}。',
  },
  homepage: { th: 'หน้าแรก', zh: '首页' },
  'Taking you to the homepage in {seconds} seconds.': {
    th: 'กำลังพาคุณกลับไปยังหน้าแรกใน {seconds} วินาที',
    zh: '{seconds} 秒后将自动返回首页。',
  },
  'Automatic redirect cancelled.': { th: 'ยกเลิกการพากลับหน้าแรกอัตโนมัติแล้ว', zh: '已取消自动跳转。' },
  'Go to homepage': { th: 'กลับหน้าแรก', zh: '返回首页' },
  'Stay on this page': { th: 'อยู่หน้านี้ต่อ', zh: '留在此页' },
  villas: { th: 'วิลล่า', zh: '别墅' },
  'contact us': { th: 'ติดต่อเรา', zh: '联系我们' },
  'Page Not Found | Casa De Lipe Pool Villa': {
    th: 'ไม่พบหน้าที่ต้องการ | Casa De Lipe Pool Villa',
    zh: '页面未找到 | Casa De Lipe Pool Villa',
  },
  'This page does not exist on casadelipe.com.': {
    th: 'ไม่มีหน้านี้บน casadelipe.com',
    zh: 'casadelipe.com 上不存在此页面。',
  },

  // JSON-LD only
  'An exclusive ten-villa pool resort on the sunset (west) side of Koh Lipe inside Tarutao National Park, Thailand, with a private beach and ocean-view pool villas facing Adang Island.': {
    th: 'รีสอร์ตพูลวิลล่าเพียง 10 หลังบนฝั่งพระอาทิตย์ตก (ฝั่งตะวันตก) ของเกาะหลีเป๊ะ ในอุทยานแห่งชาติตะรุเตา ประเทศไทย พร้อมหาดส่วนตัวและพูลวิลล่าวิวทะเลหันหน้าสู่เกาะอาดัง',
    zh: '位于泰国塔鲁陶国家公园内丽贝岛日落（西）侧、仅有十栋别墅的泳池度假村，拥有私人海滩和面朝阿当岛的海景泳池别墅。',
  },
  'Private beach': { th: 'หาดส่วนตัว', zh: '私人海滩' },
  'Private pool villas': { th: 'พูลวิลล่าส่วนตัว', zh: '私人泳池别墅' },
  Restaurant: { th: 'ห้องอาหาร', zh: '餐厅' },
  Bar: { th: 'บาร์', zh: '酒吧' },
  'Free WiFi': { th: 'WiFi ฟรี', zh: '免费 WiFi' },
  'Spa massage': { th: 'นวดสปา', zh: '水疗按摩' },
  'Airport transfer': { th: 'บริการรับส่งสนามบิน', zh: '机场接送' },

  // Search titles and descriptions
  'Casa De Lipe | Private Pool Villas on Koh Lipe': {
    th: 'Casa De Lipe | พูลวิลล่าส่วนตัวบนเกาะหลีเป๊ะ',
    zh: 'Casa De Lipe | 丽贝岛私人泳池别墅',
  },
  'Casa De Lipe is an exclusive 10-villa pool resort on the sunset side of Koh Lipe, Thailand. Private beach, oceanfront villas, and Andaman views of Adang Island.': {
    th: 'Casa De Lipe รีสอร์ตพูลวิลล่าเพียง 10 หลังบนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะ จ.สตูล มีหาดส่วนตัว วิลล่าริมทะเล และวิวทะเลอันดามันมองเห็นเกาะอาดัง',
    zh: 'Casa De Lipe 是泰国丽贝岛日落海岸仅有十栋别墅的泳池度假村，拥有私人海滩、海滨别墅，可远眺安达曼海与阿当岛。',
  },
  'Ocean Pool Villas | Casa De Lipe Pool Villa, Koh Lipe': {
    th: 'พูลวิลล่าวิวทะเล เกาะหลีเป๊ะ | Casa De Lipe Pool Villa',
    zh: '丽贝岛海景泳池别墅 | Casa De Lipe Pool Villa',
  },
  'Four types of private pool villas on the sunset side of Koh Lipe: Honeymoon Oceanfront, Honeymoon Ocean View, Deluxe Ocean View and Family Ocean View villas.': {
    th: 'พูลวิลล่าส่วนตัว 4 ประเภทบนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะ ได้แก่ วิลล่าฮันนีมูนริมทะเล ฮันนีมูนวิวทะเล ดีลักซ์วิวทะเล และวิลล่าครอบครัววิวทะเล',
    zh: '丽贝岛日落海岸的四种私人泳池别墅：蜜月海滨别墅、蜜月海景别墅、豪华海景别墅和家庭海景别墅。',
  },
  'Honeymoon Oceanfront Pool Villa | Casa De Lipe Koh Lipe': {
    th: 'วิลล่าฮันนีมูนริมทะเลพร้อมสระ | Casa De Lipe หลีเป๊ะ',
    zh: '蜜月海滨泳池别墅 | Casa De Lipe 丽贝岛',
  },
  '42 sqm oceanfront villa for two with a private plunge pool, king bed and sunset balcony on the most secluded corner of Casa De Lipe, Koh Lipe.': {
    th: 'วิลล่าริมทะเล 42 ตร.ม. สำหรับ 2 ท่าน มีสระส่วนตัว เตียงคิงไซซ์ และระเบียงชมพระอาทิตย์ตก ในมุมที่เป็นส่วนตัวที่สุดของ Casa De Lipe เกาะหลีเป๊ะ',
    zh: '42 平方米双人海滨别墅，配私人泳池、特大床和日落阳台，位于丽贝岛 Casa De Lipe 最幽静的角落。',
  },
  'Honeymoon Ocean View Pool Villa | Casa De Lipe Koh Lipe': {
    th: 'วิลล่าฮันนีมูนวิวทะเลพร้อมสระ | Casa De Lipe หลีเป๊ะ',
    zh: '蜜月海景泳池别墅 | Casa De Lipe 丽贝岛',
  },
  '44 sqm ocean-view villa for two near the resort pool, with a private pool, king bed and views across to Adang Island. Book direct at Casa De Lipe.': {
    th: 'วิลล่าวิวทะเล 44 ตร.ม. สำหรับ 2 ท่าน ใกล้สระว่ายน้ำรีสอร์ต มีสระส่วนตัว เตียงคิงไซซ์ และวิวเกาะอาดัง จองตรงกับ Casa De Lipe',
    zh: '44 平方米双人海景别墅，邻近度假村泳池，配私人泳池和特大床，可远眺阿当岛。官网直订 Casa De Lipe。',
  },
  'Deluxe Ocean View Pool Villa | Casa De Lipe Koh Lipe': {
    th: 'วิลล่าดีลักซ์วิวทะเลพร้อมสระ | Casa De Lipe หลีเป๊ะ',
    zh: '豪华海景泳池别墅 | Casa De Lipe 丽贝岛',
  },
  '42 sqm hilltop villa with a private pool, spacious balcony, king or twin beds and ocean views over tropical gardens at Casa De Lipe, Koh Lipe.': {
    th: 'วิลล่าบนเนินเขา 42 ตร.ม. มีสระส่วนตัว ระเบียงกว้าง เตียงคิงไซซ์หรือเตียงเดี่ยว 2 เตียง และวิวทะเลเหนือสวนเขตร้อน ที่ Casa De Lipe เกาะหลีเป๊ะ',
    zh: '42 平方米山顶别墅，配私人泳池、宽敞阳台、特大床或双床，越过热带花园远眺大海。丽贝岛 Casa De Lipe。',
  },
  'Family Ocean View Pool Villa for 4 | Casa De Lipe Koh Lipe': {
    th: 'วิลล่าครอบครัววิวทะเลสำหรับ 4 ท่าน | Casa De Lipe หลีเป๊ะ',
    zh: '四人家庭海景泳池别墅 | Casa De Lipe 丽贝岛',
  },
  "50 sqm family villa for four with two king beds, a private pool and a terrace overlooking the shoreline on Koh Lipe's sunset side.": {
    th: 'วิลล่าครอบครัว 50 ตร.ม. สำหรับ 4 ท่าน มีเตียงคิงไซซ์ 2 เตียง สระส่วนตัว และระเบียงมองเห็นชายฝั่งด้านพระอาทิตย์ตกของเกาะหลีเป๊ะ',
    zh: '50 平方米四人家庭别墅，配两张特大床、私人泳池和可俯瞰丽贝岛日落海岸线的露台。',
  },
  'Dining at The Deck & The Red Bar | Casa De Lipe Koh Lipe': {
    th: 'ห้องอาหาร The Deck และ The Red Bar | Casa De Lipe หลีเป๊ะ',
    zh: 'The Deck 餐厅与 The Red Bar | Casa De Lipe 丽贝岛',
  },
  'All-day dining at The Deck and sunset cocktails at The Red Bar, beachfront on Koh Lipe. Breakfast, lunch, dinner and private romantic dinners.': {
    th: 'ห้องอาหาร The Deck เปิดตลอดวัน และค็อกเทลยามพระอาทิตย์ตกที่ The Red Bar ริมหาดเกาะหลีเป๊ะ มีอาหารเช้า กลางวัน ค่ำ และดินเนอร์โรแมนติกส่วนตัว',
    zh: '丽贝岛海滨的全天候餐厅 The Deck 与日落鸡尾酒吧 The Red Bar，提供早餐、午餐、晚餐及私人浪漫晚餐。',
  },
  'The Deck All-Day Dining Restaurant | Casa De Lipe Koh Lipe': {
    th: 'The Deck ห้องอาหารเปิดตลอดวัน | Casa De Lipe หลีเป๊ะ',
    zh: 'The Deck 全天候餐厅 | Casa De Lipe 丽贝岛',
  },
  "Breakfast, lunch and dinner by the pool at The Deck, Casa De Lipe's all-day restaurant on Koh Lipe, plus private romantic dinners for two.": {
    th: 'อาหารเช้า กลางวัน และค่ำริมสระที่ The Deck ห้องอาหารเปิดตลอดวันของ Casa De Lipe เกาะหลีเป๊ะ พร้อมดินเนอร์โรแมนติกส่วนตัวสำหรับสองท่าน',
    zh: '在丽贝岛 Casa De Lipe 的全天候餐厅 The Deck 池畔享用早餐、午餐和晚餐，还可安排私人双人浪漫晚餐。',
  },
  'The Red Bar Sunset Cocktails | Casa De Lipe Koh Lipe': {
    th: 'The Red Bar ค็อกเทลยามพระอาทิตย์ตก | Casa De Lipe หลีเป๊ะ',
    zh: 'The Red Bar 日落鸡尾酒 | Casa De Lipe 丽贝岛',
  },
  'Beachfront alfresco bar on Koh Lipe for fresh juices, classic cocktails and snacks served to your lounger as the sun sets into the Andaman Sea.': {
    th: 'บาร์กลางแจ้งริมหาดบนเกาะหลีเป๊ะ เสิร์ฟน้ำผลไม้สด ค็อกเทลคลาสสิก และของว่างถึงเก้าอี้อาบแดด ขณะพระอาทิตย์ลับลงสู่ทะเลอันดามัน',
    zh: '丽贝岛海滨露天酒吧，在夕阳沉入安达曼海时，将鲜榨果汁、经典鸡尾酒和小食送到您的躺椅旁。',
  },
  'Koh Lipe Tours, Kayaking & Spa | Casa De Lipe': {
    th: 'ทัวร์เกาะหลีเป๊ะ พายเรือคายัค และสปา | Casa De Lipe',
    zh: '丽贝岛跳岛游、皮划艇与水疗 | Casa De Lipe',
  },
  'Clear kayaking, island hopping tours, private boat trips, sunset catamaran cruises and Thai massage arranged by Casa De Lipe on Koh Lipe.': {
    th: 'พายเรือคายัคใส ทัวร์เที่ยวเกาะ เรือส่วนตัว ล่องเรือคาตามารันชมพระอาทิตย์ตก และนวดแผนไทย จัดโดย Casa De Lipe เกาะหลีเป๊ะ',
    zh: '透明皮划艇、跳岛游、私人包船、日落双体船巡游和泰式按摩，由丽贝岛 Casa De Lipe 为您安排。',
  },
  'Clear Kayaking on Koh Lipe | Casa De Lipe Experiences': {
    th: 'พายเรือคายัคใสบนเกาะหลีเป๊ะ | กิจกรรม Casa De Lipe',
    zh: '丽贝岛透明皮划艇 | Casa De Lipe 体验活动',
  },
  "Paddle a clear kayak over Koh Lipe's coral gardens for 60 minutes, straight from Casa De Lipe's private beach. Best in calm morning water.": {
    th: 'พายเรือคายัคใสเหนือแนวปะการังของเกาะหลีเป๊ะ 60 นาที ออกจากหาดส่วนตัวของ Casa De Lipe ได้ทันที เหมาะที่สุดช่วงเช้าที่น้ำทะเลสงบ',
    zh: '从 Casa De Lipe 私人海滩直接出发，乘透明皮划艇在丽贝岛珊瑚花园上方畅游 60 分钟，最适合风平浪静的早晨。',
  },
  'Thai Massage & Spa Treatments | Casa De Lipe Koh Lipe': {
    th: 'นวดแผนไทยและสปา | Casa De Lipe เกาะหลีเป๊ะ',
    zh: '泰式按摩与水疗 | Casa De Lipe 丽贝岛',
  },
  'Traditional Thai, oil and foot massage for 60 minutes, on your villa balcony or in the spa at Casa De Lipe, Koh Lipe.': {
    th: 'นวดแผนไทย นวดน้ำมัน และนวดเท้า 60 นาที ที่ระเบียงวิลล่าของคุณหรือที่สปาของ Casa De Lipe เกาะหลีเป๊ะ',
    zh: '传统泰式按摩、精油按摩和足部按摩 60 分钟，可在您的别墅阳台或丽贝岛 Casa De Lipe 水疗中心进行。',
  },
  'Koh Lipe Island Hopping Tour (Join Trip) | Casa De Lipe': {
    th: 'ทัวร์เที่ยวเกาะหลีเป๊ะแบบจอยทริป | Casa De Lipe',
    zh: '丽贝岛跳岛游（拼团） | Casa De Lipe',
  },
  "5–6 hour snorkelling trip around Koh Lipe's islands with guide, gear and lunch box, departing Casa De Lipe's private beach at 9.30 am.": {
    th: 'ทริปดำน้ำตื้นรอบเกาะหลีเป๊ะ 5–6 ชั่วโมง พร้อมไกด์ อุปกรณ์ และอาหารกลางวัน ออกเดินทางจากหาดส่วนตัวของ Casa De Lipe เวลา 09.30 น.',
    zh: '5–6 小时丽贝岛周边浮潜之旅，含导游、装备和午餐盒饭，上午 9:30 从 Casa De Lipe 私人海滩出发。',
  },
  'Private Island Tour by Longtail Boat | Casa De Lipe': {
    th: 'ทัวร์เที่ยวเกาะส่วนตัวด้วยเรือหางยาว | Casa De Lipe',
    zh: '长尾船私人跳岛游 | Casa De Lipe',
  },
  'Your own boat and guide for a 5–6 hour private snorkelling tour around Koh Lipe, with gear and lunch box. Reserve a day ahead with Casa De Lipe.': {
    th: 'เรือและไกด์ส่วนตัวสำหรับทริปดำน้ำตื้นรอบเกาะหลีเป๊ะ 5–6 ชั่วโมง พร้อมอุปกรณ์และอาหารกลางวัน จองล่วงหน้า 1 วันกับ Casa De Lipe',
    zh: '专属船只和导游，带您环丽贝岛进行 5–6 小时私人浮潜之旅，含装备和午餐盒饭。请提前一天向 Casa De Lipe 预订。',
  },
  'Sunset Catamaran Cruise, Koh Lipe | Casa De Lipe': {
    th: 'ล่องเรือคาตามารันชมพระอาทิตย์ตก เกาะหลีเป๊ะ | Casa De Lipe',
    zh: '丽贝岛日落双体船巡游 | Casa De Lipe',
  },
  'A 2-hour join trip on a luxury catamaran to watch the sunset over the Andaman Sea, with snacks and resort transfer arranged by Casa De Lipe.': {
    th: 'จอยทริป 2 ชั่วโมงบนเรือคาตามารันสุดหรู ชมพระอาทิตย์ตกเหนือทะเลอันดามัน พร้อมของว่างและบริการรับส่งจากรีสอร์ต จัดโดย Casa De Lipe',
    zh: '乘坐豪华双体船拼团出海 2 小时，欣赏安达曼海日落，含小食及度假村接送，由 Casa De Lipe 安排。',
  },
  'Koh Lipe Beach Weddings & Special Events | Casa De Lipe': {
    th: 'แต่งงานริมหาดเกาะหลีเป๊ะและงานพิเศษ | Casa De Lipe',
    zh: '丽贝岛海滩婚礼与特别活动 | Casa De Lipe',
  },
  'Western beachfront weddings and traditional Thai serenity weddings for up to 30 guests at Casa De Lipe, Koh Lipe.': {
    th: 'งานแต่งงานริมหาดแบบตะวันตกและพิธีแต่งงานแบบไทยดั้งเดิม รองรับแขกสูงสุด 30 ท่าน ที่ Casa De Lipe เกาะหลีเป๊ะ',
    zh: '在丽贝岛 Casa De Lipe 举办西式海滨婚礼或传统泰式宁静婚礼，最多可容纳 30 位宾客。',
  },
  'Romantic Western Beach Wedding, Koh Lipe | Casa De Lipe': {
    th: 'แต่งงานริมหาดแบบตะวันตก เกาะหลีเป๊ะ | Casa De Lipe',
    zh: '丽贝岛浪漫西式海滩婚礼 | Casa De Lipe',
  },
  "Say \u201cI do\u201d on Koh Lipe's white sand with a beachfront canopy, floral aisle and celebrant by the Andaman Sea. Up to 30 guests at Casa De Lipe.": {
    th: 'กล่าวคำสัญญารักบนหาดทรายขาวของเกาะหลีเป๊ะ พร้อมซุ้มริมหาด ทางเดินประดับดอกไม้ และผู้ประกอบพิธีริมทะเลอันดามัน รองรับแขกสูงสุด 30 ท่าน',
    zh: '在丽贝岛白色沙滩上许下誓言，海滨花亭、鲜花通道和证婚人一应俱全。Casa De Lipe 最多可容纳 30 位宾客。',
  },
  'Thai Serenity Wedding on Koh Lipe | Casa De Lipe': {
    th: 'พิธีแต่งงานแบบไทยบนเกาะหลีเป๊ะ | Casa De Lipe',
    zh: '丽贝岛泰式宁静婚礼 | Casa De Lipe',
  },
  'A traditional Thai wedding with monk blessing, Khan Mak procession and Rod-Nam-Sang water blessing for up to 30 guests at Casa De Lipe, Koh Lipe.': {
    th: 'งานแต่งงานแบบไทยดั้งเดิม มีพิธีสงฆ์ ขบวนขันหมาก และพิธีรดน้ำสังข์ รองรับแขกสูงสุด 30 ท่าน ที่ Casa De Lipe เกาะหลีเป๊ะ',
    zh: '传统泰式婚礼，包括僧侣祈福、聘礼游行和洒圣水祝福仪式，最多可容纳 30 位宾客。丽贝岛 Casa De Lipe。',
  },
  'Special Offers – Book Direct | Casa De Lipe Pool Villa': {
    th: 'ข้อเสนอพิเศษ จองตรงราคาดีที่สุด | Casa De Lipe Pool Villa',
    zh: '特别优惠 · 官网直订 | Casa De Lipe Pool Villa',
  },
  'Website-only seasonal packages, long-stay villa rates and romantic dinners when you book directly with Casa De Lipe, Koh Lipe.': {
    th: 'แพ็กเกจตามฤดูกาลเฉพาะเว็บไซต์ ราคาพิเศษสำหรับพักระยะยาว และดินเนอร์โรแมนติก เมื่อจองตรงกับ Casa De Lipe เกาะหลีเป๊ะ',
    zh: '直接向丽贝岛 Casa De Lipe 预订，尊享官网专属季节套餐、长住别墅优惠和浪漫晚餐。',
  },
  'Photo Gallery | Casa De Lipe Pool Villa, Koh Lipe': {
    th: 'แกลเลอรีภาพ | Casa De Lipe Pool Villa เกาะหลีเป๊ะ',
    zh: '相册 | 丽贝岛 Casa De Lipe Pool Villa',
  },
  'Photos of Casa De Lipe: pool villas, the private sunset beach, dining at The Deck and The Red Bar, and the resort on Koh Lipe.': {
    th: 'ภาพของ Casa De Lipe ทั้งพูลวิลล่า หาดส่วนตัวชมพระอาทิตย์ตก ห้องอาหาร The Deck และ The Red Bar และบรรยากาศรีสอร์ตบนเกาะหลีเป๊ะ',
    zh: 'Casa De Lipe 图片：泳池别墅、日落私人海滩、The Deck 餐厅与 The Red Bar，以及丽贝岛度假村风光。',
  },
  'About Us – Our Story | Casa De Lipe Pool Villa': {
    th: 'เกี่ยวกับเรา เรื่องราวของเรา | Casa De Lipe Pool Villa',
    zh: '关于我们 · 我们的故事 | Casa De Lipe Pool Villa',
  },
  'Casa De Lipe is a ten-villa retreat on the sunset side of Lipe Island inside Tarutao National Park, Satun, Thailand. Read our story and how to get here.': {
    th: 'Casa De Lipe ที่พักเพียง 10 วิลล่าบนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะ ในอุทยานแห่งชาติตะรุเตา จ.สตูล อ่านเรื่องราวของเราและวิธีการเดินทาง',
    zh: 'Casa De Lipe 是位于泰国沙敦府塔鲁陶国家公园内、丽贝岛日落一侧的十栋别墅度假村。了解我们的故事及交通方式。',
  },
  'Location & Getting to Koh Lipe | Casa De Lipe': {
    th: 'ที่ตั้งและการเดินทางไปเกาะหลีเป๊ะ | Casa De Lipe',
    zh: '位置与丽贝岛交通指南 | Casa De Lipe',
  },
  "Find Casa De Lipe on Koh Lipe's west coast. Travel via Hat Yai or Trang airport, Pakbara Pier and ferry; see distances to Walking Street and beaches.": {
    th: 'Casa De Lipe ตั้งอยู่ชายฝั่งตะวันตกของเกาะหลีเป๊ะ เดินทางผ่านสนามบินหาดใหญ่หรือตรัง ท่าเรือปากบารา และเรือเฟอร์รี่ ดูระยะทางไปถนนคนเดินและชายหาด',
    zh: 'Casa De Lipe 位于丽贝岛西海岸。经合艾或董里机场、巴卡拉码头转乘渡轮即可抵达，并可查看到步行街和各海滩的距离。',
  },
  'Villas For Sale on Koh Lipe | Casa De Lipe Pool Villa': {
    th: 'วิลล่าขายบนเกาะหลีเป๊ะ | Casa De Lipe Pool Villa',
    zh: '丽贝岛别墅出售 | Casa De Lipe Pool Villa',
  },
  'Selected Casa De Lipe residences on the sunset side of Lipe Island may be available for purchase. Download the brochure and contact our team.': {
    th: 'วิลล่าบางหลังของ Casa De Lipe บนฝั่งพระอาทิตย์ตกของเกาะหลีเป๊ะอาจเปิดขาย ดาวน์โหลดโบรชัวร์และติดต่อทีมงานของเรา',
    zh: 'Casa De Lipe 位于丽贝岛日落一侧的部分别墅可能在售。下载宣传册并联系我们的团队。',
  },
  'Contact & FAQ | Casa De Lipe Pool Villa, Koh Lipe': {
    th: 'ติดต่อเราและคำถามที่พบบ่อย | Casa De Lipe เกาะหลีเป๊ะ',
    zh: '联系我们与常见问题 | 丽贝岛 Casa De Lipe',
  },
  'Contact Casa De Lipe on Koh Lipe by phone {phone} or email {email}, and find answers to common questions before you arrive.': {
    th: 'ติดต่อ Casa De Lipe เกาะหลีเป๊ะ โทร {phone} หรืออีเมล {email} และอ่านคำตอบของคำถามที่พบบ่อยก่อนการเดินทาง',
    zh: '致电 {phone} 或发送邮件至 {email} 联系丽贝岛 Casa De Lipe，并在出发前查看常见问题解答。',
  },
  'Terms & Conditions | Casa De Lipe Pool Villa': {
    th: 'ข้อกำหนดและเงื่อนไข | Casa De Lipe Pool Villa',
    zh: '条款与条件 | Casa De Lipe Pool Villa',
  },
  'Terms and conditions for reservations and use of the Casa De Lipe Pool Villa website.': {
    th: 'ข้อกำหนดและเงื่อนไขสำหรับการจองและการใช้งานเว็บไซต์ Casa De Lipe Pool Villa',
    zh: 'Casa De Lipe Pool Villa 预订及网站使用的条款与条件。',
  },
  'Privacy Policy | Casa De Lipe Pool Villa': {
    th: 'นโยบายความเป็นส่วนตัว | Casa De Lipe Pool Villa',
    zh: '隐私政策 | Casa De Lipe Pool Villa',
  },
  'How Casa De Lipe Pool Villa collects and uses personal information through casadelipe.com.': {
    th: 'วิธีที่ Casa De Lipe Pool Villa เก็บรวบรวมและใช้ข้อมูลส่วนบุคคลผ่าน casadelipe.com',
    zh: 'Casa De Lipe Pool Villa 如何通过 casadelipe.com 收集和使用个人信息。',
  },
}
