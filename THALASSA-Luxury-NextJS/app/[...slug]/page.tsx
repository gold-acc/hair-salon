
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import Reveal from "../components/Reveal";

type Lang = "ar" | "en";

type Service = {
  id: string;
  name: string;
  ar: string;
  sub: string;
  arSub: string;
  price: number;
  duration: number;
  img: string;
  desc: string;
  arDesc: string;
  category: "hair" | "nails" | "makeup";
  categoryAr: string;
  categoryEn: string;
};

type Product = {
  id: string;
  name: string;
  ar: string;
  category: string;
  price: number;
  image: string;
  desc: string;
  arDesc: string;
  stock: number;
};

const products: Product[] = [
  {
    id: "oil",
    name: "Aegean Glow Face Oil",
    ar: "زيت إشراقة بحر إيجه",
    category: "Skin care",
    price: 38,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    desc: "A nourishing botanical blend for a luminous daily ritual.",
    arDesc: "مزيج نباتي مغذٍ لطقوس عناية يومية تمنح البشرة إشراقة.",
    stock: 12
  },
  {
    id: "polish",
    name: "Sea Salt Body Polish",
    ar: "مقشر ملح البحر",
    category: "Body",
    price: 29,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
    desc: "A mineral-rich polish that leaves skin feeling soft.",
    arDesc: "مقشر غني بالمعادن يمنح البشرة ملمساً ناعماً.",
    stock: 8
  },
  {
    id: "cream",
    name: "Olive Silk Hand Cream",
    ar: "كريم اليدين بزيت الزيتون",
    category: "Body",
    price: 22,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85",
    desc: "Everyday comfort with a silky, lightweight finish.",
    arDesc: "راحة يومية بتركيبة حريرية خفيفة.",
    stock: 0
  },
  {
    id: "mist",
    name: "Santorini Hair Mist",
    ar: "رذاذ شعر سانتوريني",
    category: "Hair",
    price: 32,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85",
    desc: "A light finishing mist for soft, luminous hair.",
    arDesc: "رذاذ نهائي خفيف لشعر ناعم ومشرق.",
    stock: 15
  },
  {
    id: "mask",
    name: "Aegean Repair Mask",
    ar: "ماسك ترميم إيجه",
    category: "Hair",
    price: 34,
    image: "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?auto=format&fit=crop&w=900&q=85",
    desc: "A rich weekly treatment for beautifully conditioned hair.",
    arDesc: "عناية أسبوعية غنية لشعر أكثر نعومة وترطيباً.",
    stock: 6
  },
  {
    id: "serum",
    name: "Olive Dew Serum",
    ar: "سيروم ندى الزيتون",
    category: "Skin care",
    price: 41,
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&q=85",
    desc: "A considered addition to your evening skincare ritual.",
    arDesc: "إضافة مدروسة لروتين العناية المسائي.",
    stock: 9
  }
];

const serviceGroups = [
  {
    category: "hair" as const,
    categoryAr: "الشعر",
    categoryEn: "Hair Studio",
    items: [
      ["haircut", "Haircut & Styling", "قص وتصفيف الشعر", "قصات تناسب ملامحك مع تصفيف احترافي.", "A personalised haircut with professional styling.", 55, 60],
      ["blowdry", "Signature Blow Dry", "سشوار احترافي", "تصفيف ناعم أو مموج بإطلالة أنيقة.", "A polished, long-lasting blow dry.", 35, 40],
      ["hair-color", "Full Hair Colour", "صبغة شعر كاملة", "لون متناسق ومخصص حسب لون بشرتك.", "A customised full-colour service.", 95, 120],
      ["roots", "Root Touch Up", "صبغة جذور", "تجديد لون الجذور وتغطية الشيب.", "Root colour refresh and grey coverage.", 55, 75],
      ["highlights", "Highlights", "هايلايت", "خصل مضيئة تمنح الشعر أبعاداً طبيعية.", "Dimensional highlights for natural-looking brightness.", 120, 150],
      ["balayage", "Balayage", "بالياج", "تدرجات لونية ناعمة ومضيئة.", "Soft, blended balayage colour.", 150, 180],
      ["toner", "Hair Toner", "توحيد لون الشعر", "تصحيح الانعكاسات وتوحيد درجة اللون.", "A toner to refine and balance your hair colour.", 45, 45],
      ["hair-treatment", "Deep Hair Treatment", "علاج ترميم الشعر", "جلسة عناية مكثفة للشعر الجاف والمتعب.", "An intensive treatment for dry, stressed hair.", 50, 60],
      ["keratin", "Keratin Smoothing", "كيراتين وتنعيم", "جلسة تنعيم لتقليل النفشة وتحسين الملمس.", "A smoothing treatment to reduce frizz.", 160, 180],
      ["hair-mask", "Luxury Hair Mask", "ماسك شعر فاخر", "ترطيب عميق ولمعان ونعومة.", "A luxurious moisture and shine treatment.", 35, 35],
      ["updo", "Evening Updo", "تسريحة سهرات", "تسريحة مناسبة للمناسبات والسهرات.", "An elegant updo for special occasions.", 75, 75],
      ["bridal-hair", "Bridal Hairstyling", "تسريحة عروس", "تسريحة عروس مصممة حسب إطلالتك.", "A personalised bridal hairstyle.", 150, 120],
      ["hair-consultation", "Hair Consultation", "استشارة شعر", "تقييم الشعر واختيار اللون أو العلاج المناسب.", "A professional hair and colour consultation.", 20, 20],
      ["extensions", "Hair Extensions Styling", "تركيب وتصفيف وصلات", "تصفيف ودمج الوصلات مع الشعر الطبيعي.", "Styling and blending hair extensions.", 90, 90],
      ["scalp-care", "Scalp Care Ritual", "طقوس العناية بالفروة", "تنظيف وعناية مخصصة لفروة الرأس.", "A refreshing scalp cleansing ritual.", 45, 45]
    ]
  },
  {
    category: "nails" as const,
    categoryAr: "الأظافر",
    categoryEn: "Nail Atelier",
    items: [
      ["classic-manicure", "Classic Manicure", "مانيكير كلاسيكي", "ترتيب الأظافر والعناية بالجلد المحيط.", "Nail shaping and cuticle care.", 25, 30],
      ["classic-pedicure", "Classic Pedicure", "باديكير كلاسيكي", "عناية متكاملة بأظافر القدمين.", "A complete classic foot care treatment.", 35, 45],
      ["gel-manicure", "Gel Manicure", "مانيكير جل", "لون جل ثابت ولمعان يدوم.", "Long-lasting gel colour and shine.", 40, 50],
      ["gel-pedicure", "Gel Pedicure", "باديكير جل", "عناية بالقدمين مع طلاء جل.", "Foot care finished with gel polish.", 50, 60],
      ["gel-removal", "Gel Removal", "إزالة الجل", "إزالة آمنة للطلاء القديم.", "Careful removal of existing gel polish.", 15, 20],
      ["gel-extension", "Gel Extensions", "تمديد أظافر جل", "تمديد الأظافر بشكل أنيق وطبيعي.", "Elegant gel nail extensions.", 65, 90],
      ["acrylic", "Acrylic Extensions", "أظافر أكريليك", "تمديد أكريليك مع تشكيل حسب رغبتك.", "Custom-shaped acrylic nail extensions.", 70, 100],
      ["refill", "Nail Refill", "تعبئة الأظافر", "تجديد وتعبئة الأظافر الصناعية.", "A refill and refresh for extensions.", 45, 60],
      ["french", "French Manicure", "فرنش مانيكير", "إطلالة فرنسية كلاسيكية وناعمة.", "A timeless French nail finish.", 40, 45],
      ["nail-art", "Nail Art", "رسومات الأظافر", "تصاميم فنية وتفاصيل مخصصة.", "Custom nail art and detailed designs.", 15, 30],
      ["chrome", "Chrome Nails", "أظافر كروم", "لمعة كروم عصرية ومميزة.", "A modern, reflective chrome finish.", 50, 60],
      ["cat-eye", "Cat Eye Nails", "أظافر كات آي", "تأثير مغناطيسي أنيق على الأظافر.", "A magnetic cat-eye nail effect.", 50, 60],
      ["nail-repair", "Nail Repair", "إصلاح ظفر", "إصلاح ظفر مكسور أو متضرر.", "Repair for a broken or damaged nail.", 10, 20],
      ["spa-manicure", "Luxury Spa Manicure", "سبا مانيكير", "تقشير وترطيب وتدليك لليدين.", "Exfoliation, hydration and hand massage.", 45, 50],
      ["spa-pedicure", "Luxury Spa Pedicure", "سبا باديكير", "طقوس استرخاء وعناية فاخرة للقدمين.", "A relaxing luxury foot care ritual.", 60, 70]
    ]
  },
  {
    category: "makeup" as const,
    categoryAr: "المكياج والجمال",
    categoryEn: "Makeup & Beauty",
    items: [
      ["soft-makeup", "Soft Glam Makeup", "مكياج ناعم", "إطلالة ناعمة تبرز جمال ملامحك.", "A soft look that enhances your features.", 65, 60],
      ["full-glam", "Full Glam Makeup", "مكياج كامل", "مكياج متكامل بإطلالة ملفتة.", "A complete, statement-making glam look.", 85, 90],
      ["bridal-makeup", "Bridal Makeup", "مكياج عروس", "إطلالة عروس مخصصة وفاخرة.", "A personalised luxury bridal makeup look.", 180, 120],
      ["event-makeup", "Event Makeup", "مكياج مناسبات", "مكياج أنيق للمناسبات الخاصة.", "Elegant makeup for special occasions.", 80, 75],
      ["evening-makeup", "Evening Makeup", "مكياج سهرة", "إطلالة مسائية جذابة.", "A glamorous evening makeup look.", 75, 75],
      ["natural-makeup", "Natural Makeup", "مكياج طبيعي", "مظهر طبيعي وخفيف ومشرق.", "A fresh and natural makeup finish.", 55, 50],
      ["eyelashes", "Lash Extensions", "تركيب رموش", "إضافة رموش تمنح العين كثافة وجمالاً.", "Lash extensions for added definition.", 75, 90],
      ["lash-lift", "Lash Lift", "رفع الرموش", "رفع الرموش الطبيعية وإبرازها.", "A lift to enhance your natural lashes.", 55, 60],
      ["lash-tint", "Lash Tint", "صبغة رموش", "تعزيز لون الرموش الطبيعية.", "A tint to deepen natural lash colour.", 25, 25],
      ["brow-shaping", "Eyebrow Shaping", "تنسيق الحواجب", "تحديد شكل الحواجب بما يناسب الوجه.", "Brow shaping tailored to your face.", 20, 20],
      ["brow-lamination", "Brow Lamination", "لامينيشن الحواجب", "ترتيب ورفع شعيرات الحواجب.", "A lifted and defined brow finish.", 55, 45],
      ["brow-tint", "Eyebrow Tint", "صبغة حواجب", "تعزيز لون الحواجب وتحديدها.", "A tint for fuller-looking brows.", 25, 20],
      ["makeup-lesson", "Makeup Lesson", "تعليم المكياج", "جلسة تعليم شخصية لأساسيات المكياج.", "A personal lesson in makeup techniques.", 90, 90],
      ["skin-prep", "Luxury Skin Prep", "تحضير البشرة للمكياج", "تحضير وترطيب البشرة قبل المكياج.", "Hydrating skin preparation before makeup.", 40, 35],
      ["makeup-trial", "Bridal Makeup Trial", "تجربة مكياج العروس", "تجربة الإطلالة قبل يوم الزفاف.", "A bridal makeup preview before the big day.", 75, 75]
    ]
  }
];

const services: Service[] = serviceGroups.flatMap(group =>
  group.items.map(item => ({
    id: item[0] as string,
    name: item[1] as string,
    ar: item[2] as string,
    arDesc: item[3] as string,
    desc: item[4] as string,
    price: item[5] as number,
    duration: item[6] as number,
    category: group.category,
    categoryAr: group.categoryAr,
    categoryEn: group.categoryEn,
    sub: group.categoryEn,
    arSub: group.categoryAr,
    img:
      group.category === "hair"
        ? "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85"
        : group.category === "nails"
        ? "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1100&q=85"
        : "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1100&q=85"
  }))
);

const money = (n: number) => `€${n.toFixed(2)}`;

export default function InnerPage() {
  const pathname = usePathname();
  const route = pathname.split("/").filter(Boolean);
  const page = route[0] || "";
  const detail = route[1] || "";

  const [lang, setLang] = useState<Lang>("ar");
  const ar = lang === "ar";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [notice, setNotice] = useState("");
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("thalassa-cart");
      if (saved) setCart(JSON.parse(saved));

      const savedLang = localStorage.getItem("thalassa-lang");
      if (savedLang === "en" || savedLang === "ar") {
        setLang(savedLang);
      }
    } catch {}
    setCartLoaded(true);
  }, []);

  useEffect(() => {
    if (cartLoaded) {
      try {
        localStorage.setItem("thalassa-cart", JSON.stringify(cart));
      } catch {}
    }
  }, [cart, cartLoaded]);

  useEffect(() => {
    try {
      localStorage.setItem("thalassa-lang", lang);
    } catch {}
  }, [lang]);

  const t = (a: string, e: string) => ar ? a : e;

  const cartCount = Object.values(cart).reduce<number>(
    (a, b) => a + Number(b),
    0
  );

  const cartItems = products.filter(p => cart[p.id]);

  const total = cartItems.reduce(
    (s, p) => s + p.price * cart[p.id],
    0
  );

  const add = (id: string) => {
    setCart(c => ({
      ...c,
      [id]: Math.min(
        (c[id] || 0) + 1,
        products.find(p => p.id === id)?.stock || 0
      )
    }));

    setNotice(t("تمت إضافة المنتج إلى السلة", "Added to your bag"));
  };

  const filtered = useMemo(
    () =>
      products
        .filter(
          p =>
            (category === "All" || p.category === category) &&
            `${p.name} ${p.ar} ${p.category}`
              .toLowerCase()
              .includes(query.toLowerCase())
        )
        .sort((a, b) =>
          sort === "price-low"
            ? a.price - b.price
            : sort === "price-high"
            ? b.price - a.price
            : 0
        ),
    [category, query, sort]
  );

  const nav = [
    ["/", "الرئيسية", "Home"],
    ["/services", "الخدمات", "Services"],
    ["/shop", "المتجر", "Boutique"],
    ["/about", "قصتنا", "About"],
    ["/gallery", "المعرض", "Gallery"],
    ["/contact", "تواصل", "Contact"]
  ];

  const titleMap: Record<string, [string, string]> = {
    services: ["خدماتنا", "Our Services"],
    booking: ["حجز موعد", "Book an Appointment"],
    shop: ["متجر THALASSA", "The THALASSA Boutique"],
    cart: ["سلة المشتريات", "Shopping Bag"],
    checkout: ["إتمام الطلب", "Checkout"],
    about: ["قصتنا", "Our Story"],
    gallery: ["معرض الأعمال", "The Gallery"],
    contact: ["تواصل معنا", "Get in Touch"],
    account: ["حسابي", "My Account"],
    admin: ["لوحة الإدارة", "Admin Dashboard"],
    service: ["تفاصيل الخدمة", "Service Details"],
    product: ["تفاصيل المنتج", "Product Details"]
  };

  const heading = titleMap[page] || ["THALASSA", "THALASSA"];

  const shell = (content: React.ReactNode) => (
    <div className="inner-shell" dir={ar ? "rtl" : "ltr"}>
      <header className="inner-nav">
        <Link className="inner-logo" href="/">
          THALASSA<span>BEAUTY STUDIO</span>
        </Link>

        <nav>
          {nav.map(([url, a, e]) => (
            <Link key={url} href={url}>
              {t(a, e)}
            </Link>
          ))}
        </nav>

        <div className="inner-actions">
          <button
            onClick={() => setLang(ar ? "en" : "ar")}
            className="lang-pill"
          >
            {ar ? "EN" : "عربي"}
          </button>

          <Link href="/cart" className="bag-link">
            ♧ <span>{t("السلة", "Bag")} ({cartCount})</span>
          </Link>

          <Link href="/booking" className="inner-book">
            {t("احجزي الآن", "Book now")} ↗
          </Link>
        </div>
      </header>

      {content}

      <footer className="inner-footer">
        <div>
          <Link className="inner-logo light-logo" href="/">
            THALASSA<span>BEAUTY STUDIO</span>
          </Link>

          <p>
            {t(
              "لجمالكِ، نختار أرقى مستويات العناية.",
              "For Your Beauty, We Choose the Finest Care."
            )}
          </p>
        </div>

        <div>
          <b>{t("استكشفي", "Explore")}</b>
          <Link href="/services">{t("الخدمات", "Services")}</Link>
          <Link href="/shop">{t("المتجر", "Boutique")}</Link>
          <Link href="/booking">{t("الحجز", "Booking")}</Link>
        </div>

        <div>
          <b>{t("تواصلي معنا", "Contact")}</b>
          <a href="mailto:hello@thalassa.studio">
            hello@thalassa.studio
          </a>
          <span>{t("بموعد مسبق", "By appointment")}</span>
        </div>

        <small>
          © 2026 THALASSA · {t("جميع الحقوق محفوظة", "All rights reserved")}
        </small>
      </footer>

      {notice && (
        <button className="toast" onClick={() => setNotice("")}>
          {notice}　×
        </button>
      )}
    </div>
  );

  const pageHead = (
    <div className="inner-heading">
      <span className="eyebrow-line">
        THALASSA · {ar ? "طقوس الجمال" : "BEAUTY RITUALS"}
      </span>

      <h1>{t(...heading)}</h1>

      <p>
        {t(
          "تفاصيل مدروسة، خبرة احترافية، وتجربة تستحق وقتك.",
          "Thoughtful details, expert hands and an experience worth your time."
        )}
      </p>
    </div>
  );

  const productCard = (p: Product) => (
    <article className="catalog-card" key={p.id}>
      <Link href={`/product/${p.id}`} className="catalog-photo">
        <img src={p.image} alt={ar ? p.ar : p.name} />
        <span>
          {p.stock
            ? t("اكتشفي المنتج", "Discover")
            : t("نفد المخزون", "Sold out")}
        </span>
      </Link>

      <div className="catalog-info">
        <small>{p.category}</small>

        <Link href={`/product/${p.id}`}>
          <h3>{ar ? p.ar : p.name}</h3>
        </Link>

        <p>{ar ? p.arDesc : p.desc}</p>

        <div className="catalog-buy">
          <b>{money(p.price)}</b>

          <button disabled={!p.stock} onClick={() => add(p.id)}>
            {t("أضيفي للسلة +", "Add to bag +")}
          </button>
        </div>
      </div>
    </article>
  );

  let content: React.ReactNode;

  if (page === "services") {
    content = (
      <>
        {pageHead}

        <section className="inner-section">
          <div className="inner-service-grid">
            {services.map(s => (
              <article className="inner-service" key={s.id}>
                <Link href={`/service/${s.id}`}>
                  <img src={s.img} alt={ar ? s.ar : s.name} />
                </Link>

                <div>
                  <small>{ar ? s.arSub : s.sub}</small>
                  <h2>{ar ? s.ar : s.name}</h2>
                  <p>{ar ? s.arDesc : s.desc}</p>

                  <footer>
                    <b>{t("ابتداءً من", "From")} {money(s.price)}</b>
                    <span>{s.duration} {t("دقيقة", "min")}</span>
                  </footer>

                  <Link className="outline-action" href={`/service/${s.id}`}>
                    {t("تفاصيل الخدمة", "Service details")} ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  } else if (page === "service") {
    const s = services.find(x => x.id === detail) || services[0];

    content = (
      <>
        <div className="detail-layout">
          <img src={s.img} alt={s.name} />

          <div>
            <span className="eyebrow-line">
              THALASSA RITUAL · 0{services.indexOf(s) + 1}
            </span>

            <h1>{ar ? s.ar : s.name}</h1>
            <p>{ar ? s.arDesc : s.desc}</p>

            <div className="detail-facts">
              <span>
                {t("السعر يبدأ من", "Starting from")} <b>{money(s.price)}</b>
              </span>

              <span>
                {t("المدة المتوقعة", "Estimated duration")}{" "}
                <b>{s.duration} {t("دقيقة", "min")}</b>
              </span>
            </div>

            <p>
              {t(
                "قد يختلف السعر النهائي حسب طول الشعر أو تفاصيل الخدمة. يتم تأكيد التفاصيل قبل الموعد.",
                "Final pricing may vary depending on hair length or treatment details. We confirm all details before your appointment."
              )}
            </p>

            <Link className="primary-action" href={`/booking?service=${s.id}`}>
              {t("احجزي هذه الخدمة", "Book this service")} ↗
            </Link>
          </div>
        </div>

        <section className="inner-section">
          <h2>{t("قد تعجبك أيضاً", "You may also like")}</h2>

          <div className="inner-service-grid compact">
            {services
              .filter(x => x.id !== s.id)
              .map(x => (
                <Link href={`/service/${x.id}`} key={x.id}>
                  {ar ? x.ar : x.name} ↗
                </Link>
              ))}
          </div>
        </section>
      </>
    );
  } else if (page === "shop") {
    content = (
      <>
        {pageHead}

        <section className="inner-section">
          <div className="shop-tools">
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={t("ابحثي عن منتج...", "Search products...")}
            />

            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="All">{t("كل التصنيفات", "All categories")}</option>
              <option>Hair</option>
              <option>Body</option>
              <option>Skin care</option>
            </select>

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">{t("المميزة", "Featured")}</option>
              <option value="price-low">
                {t("السعر: الأقل أولاً", "Price: low to high")}
              </option>
              <option value="price-high">
                {t("السعر: الأعلى أولاً", "Price: high to low")}
              </option>
            </select>
          </div>

          <div className="catalog-grid">
            {filtered.map(productCard)}
          </div>

          {!filtered.length && (
            <p className="empty-state">
              {t(
                "لا توجد منتجات مطابقة لبحثك.",
                "No products match your search."
              )}
            </p>
          )}
        </section>
      </>
    );
  } else if (page === "product") {
    const p = products.find(x => x.id === detail) || products[0];

    content = (
      <>
        <div className="detail-layout product-detail">
          <img src={p.image} alt={p.name} />

          <div>
            <span className="eyebrow-line">THE THALASSA EDIT</span>
            <h1>{ar ? p.ar : p.name}</h1>
            <b className="detail-price">{money(p.price)}</b>
            <p>{ar ? p.arDesc : p.desc}</p>

            <p>
              {t("المخزون المتاح:", "Available stock:")} {p.stock}
            </p>

            <div className="detail-facts">
              <span>
                {t("التصنيف", "Category")} <b>{p.category}</b>
              </span>

              <span>
                {t("الشحن", "Shipping")}{" "}
                <b>{t("يُحسب عند الدفع", "Calculated at checkout")}</b>
              </span>
            </div>

            <button
              className="primary-action"
              disabled={!p.stock}
              onClick={() => add(p.id)}
            >
              {p.stock
                ? t("أضيفي إلى السلة", "Add to bag")
                : t("غير متوفر حالياً", "Currently unavailable")} +
            </button>

            <p className="fine-print">
              {t(
                "المكونات وتعليمات الاستخدام التفصيلية تضاف من إدارة المتجر قبل النشر.",
                "Full ingredients and usage instructions should be added by the store administrator before launch."
              )}
            </p>
          </div>
        </div>

        <section className="inner-section">
          <h2>{t("منتجات أخرى", "More from the boutique")}</h2>

          <div className="other-products-marquee">
            <div className="other-products-moving">
              {[1, 2].map(copy => (
                <div className="other-products-group" key={copy} dir="ltr">
                  {products
                    .filter(x => x.id !== p.id)
                    .slice(0, 3)
                    .map(productCard)}
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  } else if (page === "booking") {
    content = (
      <>
        {pageHead}
        <BookingForm ar={ar} services={services} />
      </>
    );
  } else if (page === "cart") {
    content = (
      <>
        {pageHead}

        <section className="inner-section cart-layout">
          <div>
            {cartItems.length ? (
              cartItems.map(p => (
                <div className="cart-row" key={p.id}>
                  <img src={p.image} alt="" />

                  <div>
                    <b>{ar ? p.ar : p.name}</b>
                    <small>{money(p.price)}</small>
                  </div>

                  <div className="quantity">
                    <button
                      onClick={() =>
                        setCart(c => ({
                          ...c,
                          [p.id]: Math.max(0, (c[p.id] || 0) - 1)
                        }))
                      }
                    >
                      −
                    </button>

                    <span>{cart[p.id]}</span>

                    <button
                      disabled={cart[p.id] >= p.stock}
                      onClick={() =>
                        setCart(c => ({
                          ...c,
                          [p.id]: c[p.id] + 1
                        }))
                      }
                    >
                      +
                    </button>
                  </div>

                  <b>{money(p.price * cart[p.id])}</b>

                  <button
                    className="remove-item"
                    onClick={() =>
                      setCart(c => ({
                        ...c,
                        [p.id]: 0
                      }))
                    }
                  >
                    ×
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-state">
                {t("سلتك فارغة حالياً.", "Your bag is currently empty.")}{" "}
                <Link href="/shop">
                  {t("ابدئي التسوق", "Explore the boutique")} ↗
                </Link>
              </div>
            )}
          </div>

          <aside className="summary-card">
            <h2>{t("ملخص الطلب", "Order summary")}</h2>

            <p>
              <span>{t("المجموع الفرعي", "Subtotal")}</span>
              <b>{money(total)}</b>
            </p>

            <p>
              <span>{t("الشحن", "Shipping")}</span>
              <span>{t("يحدد لاحقاً", "Calculated later")}</span>
            </p>

            <hr />

            <p>
              <b>{t("الإجمالي", "Total")}</b>
              <strong>{money(total)}</strong>
            </p>

            <Link
              className="primary-action"
              href={cartItems.length ? "/checkout" : "/shop"}
            >
              {t("متابعة إلى الدفع", "Continue to checkout")} ↗
            </Link>

            <small>
              {t(
                "لا يتم تحصيل أي مبلغ في هذه النسخة التجريبية.",
                "No payment is collected in this demo version."
              )}
            </small>
          </aside>
        </section>
      </>
    );
  } else if (page === "checkout") {
    content = (
      <>
        {pageHead}
        <CheckoutForm
          ar={ar}
          total={total}
          hasItems={cartItems.length > 0}
        />
      </>
    );
  } else if (page === "about") {
    content = (
      <>
        {pageHead}

        <section className="story-layout">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85"
            alt="Mediterranean studio"
          />

          <div>
            <span className="eyebrow-line">OUR PHILOSOPHY</span>

            <h2>
              {t(
                "من وحي البحر. صُممت لأجلك.",
                "Inspired by the sea. Made for you."
              )}
            </h2>

            <p>
              {t(
                "استُلهم اسم THALASSA من الكلمة اليونانية التي تعني البحر؛ رمز التجدد والحرية والجمال الذي لا يزول. نحمل هذه الروح في كل تفصيل: الخامات، والعناية، والأجواء التي نصنعها.",
                "THALASSA takes its name from the Greek word for sea — a symbol of renewal, freedom and timeless beauty. We bring that spirit into every detail: our textures, our care and the atmosphere we create."
              )}
            </p>

            <p>
              {t(
                "رؤيتنا أن نقدم تجربة جمال شخصية تجمع الخبرة الحديثة والضيافة الهادئة.",
                "Our vision is to create a personal beauty experience where modern expertise meets considered hospitality."
              )}
            </p>
          </div>
        </section>

        <section className="values-row">
          <div>
            <b>01</b>
            <h3>{t("عناية شخصية", "Personal care")}</h3>
            <p>
              {t(
                "كل تجربة تبدأ بالاستماع إليك.",
                "Every experience begins by listening."
              )}
            </p>
          </div>

          <div>
            <b>02</b>
            <h3>{t("خبرة مدروسة", "Considered expertise")}</h3>
            <p>
              {t(
                "تفاصيل دقيقة ومعايير مهنية.",
                "Thoughtful details and professional standards."
              )}
            </p>
          </div>

          <div>
            <b>03</b>
            <h3>{t("هدوء المتوسط", "Aegean calm")}</h3>
            <p>
              {t(
                "مساحة تمنحك وقتاً لنفسك.",
                "A space that gives you time for yourself."
              )}
            </p>
          </div>
        </section>
      </>
    );
  } else if (page === "gallery") {
    content = (
      <>
        {pageHead}

        <section className="inner-section">
          <div className="gallery-filters">
            <Link href="/gallery?category=all">{t("الكل", "All")}</Link>
            <a href="#hair">{t("الشعر", "Hair")}</a>
            <a href="#nails">{t("الأظافر", "Nails")}</a>
            <a href="#beauty">{t("الجمال", "Beauty")}</a>
          </div>

          <div className="expanded-gallery">
            <figure id="hair">
              <img
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1100&q=85"
                alt="Hair studio"
              />
              <figcaption>01 / HAIR STUDIO</figcaption>
            </figure>

            <figure id="nails">
              <img
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85"
                alt="Nail care"
              />
              <figcaption>02 / NAIL ATELIER</figcaption>
            </figure>

            <figure id="beauty">
              <img
                src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85"
                alt="Beauty"
              />
              <figcaption>03 / BEAUTY RITUALS</figcaption>
            </figure>

            <figure>
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85"
                alt="Mediterranean interior"
              />
              <figcaption>04 / AEGEAN MOOD</figcaption>
            </figure>
          </div>
        </section>
      </>
    );
  } else if (page === "contact") {
    content = (
      <>
        {pageHead}

        <section className="contact-layout">
          <div>
            <h2>{t("يسعدنا سماعك.", "We would love to hear from you.")}</h2>

            <p>
              {t(
                "للاستفسارات والحجوزات، أرسلي لنا رسالة وسنعود إليك.",
                "For enquiries and appointments, send us a note and our team will be in touch."
              )}
            </p>

            <a href="mailto:hello@thalassa.studio">
              hello@thalassa.studio ↗
            </a>

            <p>{t("العنوان: يضاف قبل الإطلاق", "Address: to be added before launch")}</p>
            <p>{t("ساعات العمل: حسب الموعد", "Opening hours: by appointment")}</p>
          </div>

          <ContactForm ar={ar} />
        </section>
      </>
    );
  } else if (page === "account") {
    content = (
      <>
        {pageHead}

        <section className="form-card narrow">
          <h2>{t("مرحباً بعودتك", "Welcome back")}</h2>

          <p>
            {t(
              "واجهة الحساب جاهزة للتكامل مع نظام تسجيل دخول آمن.",
              "The account interface is ready to connect to a secure authentication provider."
            )}
          </p>

          <label>
            {t("البريد الإلكتروني", "Email address")}
            <input type="email" placeholder="name@example.com" />
          </label>

          <label>
            {t("كلمة المرور", "Password")}
            <input type="password" placeholder="••••••••" />
          </label>

          <button
            className="primary-action"
            onClick={() =>
              setNotice(
                t(
                  "يلزم ربط خدمة المصادقة لتفعيل تسجيل الدخول.",
                  "Connect an authentication provider to enable sign in."
                )
              )
            }
          >
            {t("تسجيل الدخول", "Sign in")}
          </button>

          <small>
            {t(
              "الحجوزات والطلبات والعناوين المفضلة ستظهر هنا بعد تفعيل الحسابات.",
              "Bookings, orders and saved addresses will appear here once accounts are enabled."
            )}
          </small>
        </section>
      </>
    );
  } else if (page === "admin") {
    content = (
      <>
        {pageHead}

        <section className="admin-grid">
          <div className="admin-stat">
            <small>{t("إجمالي المبيعات", "Total sales")}</small>
            <b>€4,820</b>
            <span>+12.8%</span>
          </div>

          <div className="admin-stat">
            <small>{t("الحجوزات", "Bookings")}</small>
            <b>48</b>
            <span>+8 this week</span>
          </div>

          <div className="admin-stat">
            <small>{t("الطلبات", "Orders")}</small>
            <b>32</b>
            <span>6 pending</span>
          </div>

          <div className="admin-stat">
            <small>{t("العملاء", "Customers")}</small>
            <b>126</b>
            <span>+14 new</span>
          </div>

          <div className="admin-panel">
            <h2>{t("إدارة المنصة", "Platform management")}</h2>

            {[
              "Services Management",
              "Products & Inventory",
              "Booking Management",
              "Orders Management",
              "Customers Management",
              "Employees & Schedule",
              "Offers & Discounts",
              "Content Management",
              "Reports & Analytics"
            ].map((x, i) => (
              <div key={x}>
                <span>
                  {ar
                    ? [
                        "إدارة الخدمات",
                        "المنتجات والمخزون",
                        "إدارة الحجوزات",
                        "إدارة الطلبات",
                        "إدارة العملاء",
                        "الموظفات والجدول",
                        "العروض والخصومات",
                        "إدارة المحتوى",
                        "التقارير والتحليلات"
                      ][i]
                    : x}
                </span>
                <b>→</b>
              </div>
            ))}
          </div>

          <div className="admin-panel">
            <h2>{t("آخر النشاطات", "Recent activity")}</h2>

            <p>• {t("حجز جديد بانتظار التأكيد", "New booking awaiting confirmation")}</p>
            <p>• {t("منتج منخفض المخزون", "Product running low on stock")}</p>
            <p>• {t("طلب جديد قيد المعالجة", "New order being processed")}</p>

            <small>
              {t(
                "هذه بيانات عرض توضيحي وليست بيانات تشغيل فعلية.",
                "These are sample figures, not live operational data."
              )}
            </small>
          </div>
        </section>
      </>
    );
  } else {
    content = (
      <>
        {pageHead}

        <section className="inner-section">
          <p>
            {t("الصفحة غير موجودة.", "Page not found.")}{" "}
            <Link href="/">{t("العودة للرئيسية", "Back home")}</Link>
          </p>
        </section>
      </>
    );
  }

  return shell(
    <main key={pathname} className="inner-main page-transition">
      <Reveal key={pathname}>
        {content}
      </Reveal>
    </main>
  );
}

function BookingForm({
  ar,
  services
}: {
  ar: boolean;
  services: Service[];
}) {
  const [service, setService] = useState(services[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [staff, setStaff] = useState("Any available specialist");

  const s = services.find(x => x.id === service)!;

  const subject = encodeURIComponent(
    ar ? "طلب حجز موعد - THALASSA" : "Appointment request - THALASSA"
  );

  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nService: ${s.name}\nStaff: ${staff}\nDate: ${date}\nTime: ${time}`
  );

  return (
    <form
      className="form-card booking-form"
      onSubmit={e => {
        e.preventDefault();
        window.location.href = `mailto:hello@thalassa.studio?subject=${subject}&body=${body}`;
      }}
    >
      <div className="form-steps">
        <span>01 {ar ? "الخدمة" : "Service"}</span>
        <span>02 {ar ? "الموعد" : "Time"}</span>
        <span>03 {ar ? "بياناتك" : "Your details"}</span>
      </div>

      <div className="form-grid">
        <label>
          {ar ? "اختاري الخدمة" : "Choose a service"}
          <select
            value={service}
            onChange={e => setService(e.target.value)}
          >
            {services.map(x => (
              <option key={x.id} value={x.id}>
                {ar ? x.ar : x.name} · €{x.price}
              </option>
            ))}
          </select>
        </label>

        <label>
          {ar ? "الموظفة المفضلة" : "Preferred specialist"}
          <select
            value={staff}
            onChange={e => setStaff(e.target.value)}
          >
            <option>Any available specialist</option>
            <option>First available</option>
            <option>Request a consultation</option>
          </select>
        </label>

        <label>
          {ar ? "التاريخ المطلوب" : "Preferred date"}
          <input
            required
            type="date"
            min={new Date().toISOString().slice(0, 10)}
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </label>

        <label>
          {ar ? "الوقت المفضل" : "Preferred time"}
          <select
            value={time}
            onChange={e => setTime(e.target.value)}
          >
            {[
              "09:00",
              "10:00",
              "11:00",
              "12:00",
              "13:00",
              "14:00",
              "15:00",
              "16:00",
              "17:00"
            ].map(x => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>

        <label>
          {ar ? "الاسم الكامل" : "Full name"}
          <input
            required
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </label>

        <label>
          {ar ? "البريد الإلكتروني" : "Email"}
          <input
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </label>
      </div>

      <div className="booking-summary">
        <span>
          {ar ? "المدة التقديرية" : "Estimated duration"}{" "}
          <b>{s.duration} {ar ? "دقيقة" : "min"}</b>
        </span>

        <span>
          {ar ? "السعر الابتدائي" : "Starting price"}{" "}
          <b>€{s.price}</b>
        </span>
      </div>

      <button className="primary-action" type="submit">
        {ar ? "إرسال طلب الحجز" : "Send booking request"} ↗
      </button>

      <small>
        {ar
          ? "هذا نموذج طلب؛ لا يتم تأكيد الموعد تلقائياً قبل ربط نظام توفر المواعيد. سيتم فتح البريد لإرسال الطلب."
          : "This is a booking request, not an instant confirmation. Live availability and double-booking prevention require a booking backend. Your email app will open to send the request."}
      </small>
    </form>
  );
}

function CheckoutForm({
  ar,
  total,
  hasItems
}: {
  ar: boolean;
  total: number;
  hasItems: boolean;
}) {
  return (
    <form
      className="form-card narrow"
      onSubmit={e => {
        e.preventDefault();

        alert(
          ar
            ? "هذه نسخة تجريبية. يلزم ربط بوابة دفع آمنة قبل تنفيذ الطلب."
            : "Demo checkout. A secure payment gateway must be connected before placing real orders."
        );
      }}
    >
      <h2>{ar ? "بيانات التوصيل" : "Delivery details"}</h2>

      {!hasItems && (
        <p>
          {ar
            ? "سلتك فارغة. أضيفي منتجات قبل المتابعة."
            : "Your bag is empty. Add products before continuing."}
        </p>
      )}

      <label>
        {ar ? "الاسم الكامل" : "Full name"}
        <input required />
      </label>

      <label>
        {ar ? "البريد الإلكتروني" : "Email"}
        <input required type="email" />
      </label>

      <label>
        {ar ? "العنوان" : "Address"}
        <input required />
      </label>

      <label>
        {ar ? "المدينة والرمز البريدي" : "City & postal code"}
        <input required />
      </label>

      <label>
        {ar ? "ملاحظات التوصيل" : "Delivery notes"}
        <textarea rows={3} />
      </label>

      <div className="booking-summary">
        <b>{ar ? "الإجمالي المبدئي" : "Estimated total"}</b>
        <strong>{money(total)}</strong>
      </div>

      <button className="primary-action" disabled={!hasItems}>
        {ar
          ? "متابعة للدفع الآمن (غير مفعّل)"
          : "Continue to secure payment (not enabled)"}
      </button>

      <small>
        {ar
          ? "لن يتم تحصيل أي مبلغ. يجب ربط Stripe أو مزود دفع معتمد وإضافة تحقق من المخزون على الخادم."
          : "No payment will be collected. Connect Stripe or an approved provider and add server-side stock validation before launch."}
      </small>
    </form>
  );
}

function ContactForm({ ar }: { ar: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className="form-card"
      onSubmit={e => {
        e.preventDefault();

        window.location.href = `mailto:hello@thalassa.studio?subject=${encodeURIComponent(
          "THALASSA enquiry"
        )}&body=${encodeURIComponent(`${name}\n${email}\n\n${message}`)}`;
      }}
    >
      <label>
        {ar ? "الاسم" : "Name"}
        <input
          required
          value={name}
          onChange={e => setName(e.target.value)}
        />
      </label>

      <label>
        {ar ? "البريد الإلكتروني" : "Email"}
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
      </label>

      <label>
        {ar ? "رسالتك" : "Your message"}
        <textarea
          rows={5}
          required
          value={message}
          onChange={e => setMessage(e.target.value)}
        />
      </label>

      <button className="primary-action">
        {ar ? "إرسال الرسالة" : "Send message"} ↗
      </button>
    </form>
  );
}
