import { Product } from '../types/store';

export const PRODUCTS: Product[] = [
  {
    id: 'khal-mohammadi-rug',
    artisanName: 'Aqcha Turkmen Guild',
    category: 'carpets',
    name: {
      en: 'Khal Mohammadi Hand-Knotted Wool Rug',
      fa: 'قالین دست‌باف خال‌محمدی',
    },
    origin: {
      en: 'Aqcha & Mazar-i-Sharif',
      fa: 'آقچه و مزارشریف',
    },
    material: {
      en: 'Highland Ghazni Wool · Natural Madder & Indigo Dye',
      fa: 'پشم خالص غزنی · رنگ گیاهی روناس و نیل',
    },
    dimensions: {
      en: '180 × 120 cm (6 × 4 ft)',
      fa: '۱۸۰ × ۱۲۰ سانتی‌متر',
    },
    craftNote: {
      en: 'Hand-knotted at 240 knots per square inch over four months using natural pomegranate-rind and madder-root dyes.',
      fa: 'بافته‌شده طی چهار ماه با تراکم ۲۴۰ گره در اینچ مربع و رنگرزی کاملاً گیاهی با روناس و پوست انار.',
    },
    fullStory: {
      en: 'Woven by master Turkmen-Afghan families in northern Afghanistan, this Khal Mohammadi rug balances deep oxblood crimson with lapis indigo Tekke medallions. Double-washed in mountain water for a supple, heirloom luster.',
      fa: 'این قالین اصیل خال‌محمدی توسط خانواده‌های استادکار شمال افغانستان بافته شده و نقش‌های هندسی تکه و بخارا را در ترکیب رنگ لاجوردی و لاکی عمیق به نمایش می‌گذارد.',
    },
    priceUsd: 480,
    stockCount: 3,
    imageUrl: '/src/assets/images/product_carpet_khalmohammadi_1796371361390.jpg',
    availability: {
      en: 'Ready for Dispatch',
      fa: 'آماده ارسال',
    },
    status: 'approved',
    isDefaultShowcase: true,
  },
  {
    id: 'bamyan-natural-kilim',
    artisanName: 'Bamyan Women Weavers',
    category: 'carpets',
    name: {
      en: 'Bamyan Flatweave Geometric Kilim',
      fa: 'گلیم دست‌باف هندسی بامیان',
    },
    origin: {
      en: 'Bamyan Highlands',
      fa: 'مرتفعات بامیان',
    },
    material: {
      en: 'Hand-Spun Sheep Wool · Saffron & Walnut Husk Dye',
      fa: 'پشم دست‌ریس · رنگ طبیعی زعفران و پوست گردو',
    },
    dimensions: {
      en: '200 × 135 cm (6.5 × 4.4 ft)',
      fa: '۲۰۰ × ۱۳۵ سانتی‌متر',
    },
    craftNote: {
      en: 'Reversible slit-weave tapestry loomed by a women’s cooperative in Bamyan with indigo, saffron, and raw ivory wool.',
      fa: 'گلیم دورو با بافت سنتی توسط تعاونی بانوان بامیان با ترکیب رنگ نیلی، زعفرانی و کرم طبیعی.',
    },
    fullStory: {
      en: 'Lightweight yet extraordinarily durable, Bamyan kilims are woven on horizontal ground looms using unbleached highland fleece tinted with saffron, walnut husks, and wild indigo.',
      fa: 'این گلیم سبک و بسیار بادوام بر روی دارهای افقی سنتی بافته شده و تمام نقوش لوزی آن روایت‌گر میراث کوهستان‌های مرکزی افغانستان است.',
    },
    priceUsd: 320,
    stockCount: 4,
    imageUrl: '/src/assets/images/product_kilim_bamyan_1796371360840.jpg',
    availability: {
      en: 'Ready for Dispatch',
      fa: 'آماده ارسال',
    },
    status: 'approved',
    isDefaultShowcase: true,
  },
  {
    id: 'kandahari-khamak-shawl',
    artisanName: 'Kandahar Khamak Cooperative',
    category: 'embroidery',
    name: {
      en: 'Kandahari Khamak-Dozi Silk Shawl & Trim',
      fa: 'شال ابریشمی خامک‌دوزی قندهاری',
    },
    origin: {
      en: 'Kandahar Artisan Guild',
      fa: 'کارگاه بانوان قندهار',
    },
    material: {
      en: 'Unbleached Raw Silk · Fine Hand-Stitched Silk Thread',
      fa: 'ابریشم خام طبیعی · نخ‌دوزی ظریف ابریشم',
    },
    dimensions: {
      en: '215 × 78 cm',
      fa: '۲۱۵ × ۷۸ سانتی‌متر',
    },
    craftNote: {
      en: 'Over 300 hours of microscopic cross-stitch embroidery in lapis blue and muted gold on hand-loomed raw silk.',
      fa: 'بیش از ۳۰۰ ساعت سوزن‌دوزی ظریف خامک با نخ‌های لاجوردی و طلایی روی پارچه ابریشم خام دست‌باف.',
    },
    fullStory: {
      en: 'Khamak-dozi is one of Afghanistan’s rarest needlework traditions. Executed entirely freehand without printed patterns, every geometric rosette is counted thread by thread.',
      fa: 'خامک‌دوزی از نفیس‌ترین هنرهای سوزن‌دوزی افغانستان است که بدون هیچ الگوی چاپی و تنها با شمارش دقیق تار و پود ابریشم دوخته می‌شود.',
    },
    priceUsd: 265,
    stockCount: 2,
    imageUrl: '/src/assets/images/product_embroidery_kandahari_1796371361209.jpg',
    availability: {
      en: 'Limited Edition',
      fa: 'تعداد محدود',
    },
    status: 'approved',
    isDefaultShowcase: true,
  },
  {
    id: 'badakhshan-lapis-silver-set',
    artisanName: 'Kabul & Badakhshan Silversmiths',
    category: 'jewelry',
    name: {
      en: 'Badakhshan Lapis & Filigree Silver Set',
      fa: 'ست نقره قلم‌زنی و سنگ لاجورد بدخشان',
    },
    origin: {
      en: 'Badakhshan & Kabul Silversmiths',
      fa: 'بدخشان و زرگران کابل',
    },
    material: {
      en: '925 Sterling Silver · AAA Sar-e-Sang Lapis Lazuli',
      fa: 'نقره عیار ۹۲۵ · سنگ لاجورد اصل سرِ سنگ بدخشان',
    },
    dimensions: {
      en: 'Pendant 4.8 cm · Adjustable Engraved Cuff',
      fa: 'آویز ۴.۸ سانتی‌متر · دستبند قابل تنظیم',
    },
    craftNote: {
      en: 'Deep royal blue Badakhshan lapis lazuli flecked with natural pyrite, bezel-set in hand-engraved sterling silver filigree.',
      fa: 'سنگ لاجورد اصیل بدخشان با رگه‌های طبیعی پیریت طلایی، کارشده بر روی نقره دست‌ساز قلم‌زنی‌شده.',
    },
    fullStory: {
      en: 'Mined high in the Hindu Kush peaks of Badakhshan—the historic source of lapis lazuli for over 6,000 years—each cabochon is hand-cut and framed in delicate Kabul filigree silverwork.',
      fa: 'این سنگ‌های لاجورد از معادن باستانی سرِ سنگ بدخشان استخراج شده و توسط استادکاران نقره‌ساز با هنر شبکه‌کاری و قلم‌زنی سنتی قاب گرفته شده‌اند.',
    },
    priceUsd: 390,
    stockCount: 3,
    imageUrl: '/src/assets/images/product_jewelry_lapis_silver_1796371362661.jpg',
    availability: {
      en: 'Ready for Dispatch',
      fa: 'آماده ارسال',
    },
    status: 'approved',
    isDefaultShowcase: true,
  },
  {
    id: 'istalif-pottery-walnut-set',
    artisanName: 'Istalif & Nuristan Guild',
    category: 'pottery',
    name: {
      en: 'Istalif Turquoise Pitcher & Nuristani Walnut Bowl',
      fa: 'کوزه فیروزه‌ای استالف و کاسه چوب گردوی نورستان',
    },
    origin: {
      en: 'Istalif & Nuristan',
      fa: 'استالف و نورستان',
    },
    material: {
      en: 'Lead-Free Turquoise Quartz Glaze · Hand-Carved Walnut',
      fa: 'لعاب کوارتز فیروزه‌ای بدون سرب · چوب گردوی منبت‌کاری‌شده',
    },
    dimensions: {
      en: 'Pitcher 24 cm H · Bowl 21 cm Ø',
      fa: 'ارتفاع کوزه ۲۴ سانتی‌متر · قطر کاسه ۲۱ سانتی‌متر',
    },
    craftNote: {
      en: 'Wheel-thrown Istalif clay glazed in natural copper-ash turquoise, paired with a hand-chiseled Nuristani walnut bowl.',
      fa: 'کوزه سفالی چرخ‌ساز استالف با لعاب فیروزه‌ای طبیعی در کنار کاسه چوب گردو با کنده‌کاری سنتی نورستان.',
    },
    fullStory: {
      en: 'Istalif potters have fired their signature turquoise Ishkor glaze for seven generations. Paired here with a single-block Nuristani walnut bowl carved with geometric star motifs.',
      fa: 'سفالگران استالف هفت نسل است که لعاب منحصربه‌فرد فیروزه‌ای اشکور را می‌سازند. این مجموعه همراه با کاسه چوب گردوی یک‌تکه نورستانی عرضه می‌شود.',
    },
    priceUsd: 195,
    stockCount: 5,
    imageUrl: '/src/assets/images/product_pottery_istalif_wood_1796371362423.jpg',
    availability: {
      en: 'Ready for Dispatch',
      fa: 'آماده ارسال',
    },
    status: 'approved',
    isDefaultShowcase: true,
  },
];
