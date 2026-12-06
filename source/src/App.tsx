import React, { useEffect, useRef } from 'react';
import { FileCard } from '@instinct/files';
import logoImg from './photos/logo.jpg';
import smileImg from './photos/smile.jpg';

const WA = '201006023237';
const WA_DISPLAY = '0100 602 3237';
const TEL = '+20403333550';
const TEL_DISPLAY = '040 333 3550';
const ADDRESS = 'عمارة الست مباركة (أ)، شارع المديرية، طنطا';
const MAPS = 'https://maps.google.com/?q=' + encodeURIComponent(ADDRESS + '، الغربية');

const BOOK = 'السلام عليكم، عايز أحجز ميعاد في عيادة د. محمود شلبي.';
const wa = (m: string) => `https://wa.me/${WA}?text=${encodeURIComponent(m)}`;

const SERVICES: { ar: string; en: string; note: string }[] = [
    { ar: 'طب الأسنان التجميلي', en: 'Cosmetic dentistry', note: 'تجميل شكل الأسنان الأمامية ولونها.' },
    { ar: 'زراعة الأسنان', en: 'Dental implants', note: 'تعويض الضرس المفقود بجذر صناعي.' },
    { ar: 'تجميل الوجه', en: 'Facial aesthetics', note: 'إجراءات تجميلية للوجه ضمن خدمات العيادة.' },
    { ar: 'تقويم الأسنان', en: 'Orthodontics', note: 'ترتيب الأسنان وتصحيح الإطباق.' },
    { ar: 'إعادة تصميم الابتسامة', en: 'Smile design', note: 'خطة تجميلية للابتسامة كوحدة واحدة.' },
    { ar: 'أسنان الأطفال', en: 'Pediatric dentistry', note: 'متابعة أسنان الطفل من سن مبكرة.' },
    { ar: 'أسنان كبار السن', en: 'Geriatric dentistry', note: 'رعاية الأسنان مع التقدّم في العمر.' },
    { ar: 'حشو وتجميل', en: 'Fillings', note: 'حشوات تجميلية بلون الأسنان.' },
    { ar: 'تركيبات متحركة وثابتة', en: 'Prosthetics', note: 'أطقم وتيجان وجسور.' },
    { ar: 'علاج وحشو العصب', en: 'Root canal', note: 'علاج العصب لإنقاذ الضرس.' },
    { ar: 'علاج اللثة', en: 'Gum treatment', note: 'علاج التهابات اللثة.' },
];

const PAGES = [
    'تعليمات ما بعد العلاج',
    'الخلع والجراحة',
    'فينير ولمينير',
    'التبييض',
    'الحشوات التجميلية',
    'حشو الأملجم',
    'علاج العصب',
    'الطوارئ والصدمات',
    'الأطقم',
    'التيجان والجسور',
    'نصائح تغذية',
    'سؤال وجواب',
    'معرض الصور',
    'عن العيادة',
];

export function App() {
    const pageRef = useRef<HTMLDivElement>(null);
    const orbRef = useRef<HTMLDivElement>(null);
    const barRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        document.documentElement.classList.add('js');
        const page = pageRef.current;
        if (!page) return;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-in');
                        io.unobserve(e.target);
                    }
                });
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
        );
        page.querySelectorAll('.ms-rv').forEach((el) => io.observe(el));

        const orb = orbRef.current;
        const onMove = (ev: PointerEvent) => {
            if (!orb) return;
            const r = orb.getBoundingClientRect();
            const dx = (ev.clientX - (r.left + r.width / 2)) / r.width;
            const dy = (ev.clientY - (r.top + r.height / 2)) / r.height;
            orb.style.transform = `rotateY(${dx * 14}deg) rotateX(${-dy * 10}deg)`;
        };
        const hero = page.querySelector('.ms-hero');
        hero?.addEventListener('pointermove', onMove as EventListener);

        const logoCard = page.querySelector('.ms-band__logo') as HTMLElement | null;
        const onLogoMove = (ev: PointerEvent) => {
            if (!logoCard) return;
            const r = logoCard.getBoundingClientRect();
            const dx = (ev.clientX - (r.left + r.width / 2)) / r.width;
            const dy = (ev.clientY - (r.top + r.height / 2)) / r.height;
            logoCard.style.transform = `perspective(900px) rotateY(${-dx * 16}deg) rotateX(${dy * 12}deg) translateY(-4px)`;
        };
        const onLogoOut = () => {
            if (logoCard) logoCard.style.transform = '';
        };
        logoCard?.addEventListener('pointermove', onLogoMove);
        logoCard?.addEventListener('pointerleave', onLogoOut);

        const onScroll = () => {
            const h = document.documentElement;
            const max = h.scrollHeight - h.clientHeight;
            const p = max > 0 ? h.scrollTop / max : 0;
            if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
            page.classList.toggle('is-scrolled', h.scrollTop > 220);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        return () => {
            io.disconnect();
            hero?.removeEventListener('pointermove', onMove as EventListener);
            window.removeEventListener('scroll', onScroll);
            logoCard?.removeEventListener('pointermove', onLogoMove);
            logoCard?.removeEventListener('pointerleave', onLogoOut);
        };
    }, []);

    return (
        <FileCard>
            <div className="ms-page" ref={pageRef} dir="rtl" lang="ar">
                <span className="ms-progress" aria-hidden="true">
                    <span className="ms-progress__bar" ref={barRef} />
                </span>

                <header className="ms-top">
                    <div className="ms-top__inner">
                        <a className="ms-brand" href="#top">
                            <span className="ms-brand__mark" aria-hidden="true">
                                <img src={logoImg} alt="" />
                            </span>
                            <span className="ms-brand__txt">
                                عيادة د. محمود شلبي
                                <em>أسنان · طنطا</em>
                            </span>
                        </a>
                        <nav className="ms-nav">
                            <a href="#services">الخدمات</a>
                            <a href="#pages">من الموقع</a>
                            <a href="#contact">العنوان</a>
                        </nav>
                        <a className="ms-call" href={`tel:${TEL}`}>
                            <span dir="ltr">{TEL_DISPLAY}</span>
                        </a>
                    </div>
                </header>

                <main id="top">
                    <section className="ms-hero">
                        <div className="ms-hero__grid" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                            <span />
                        </div>

                        <div className="ms-hero__text">
                            <p className="ms-eyebrow">
                                <span className="ms-dot" aria-hidden="true" />
                                طنطا · شارع المديرية
                            </p>
                            <h1 className="ms-h1">
                                <span className="ms-h1__small">عيادة</span>
                                <span className="ms-h1__big">د. محمود شلبي</span>
                            </h1>
                            <p className="ms-lede">
                                عيادة أسنان في طنطا، عنوانها منشور على صفحتها: عمارة الست مباركة (أ)، شارع
                                المديرية. الحجز على رقم الواتساب المنشور على الصفحة نفسها.
                            </p>
                            <div className="ms-actions">
                                <a className="ms-btn ms-btn--solid" href={wa(BOOK)} target="_blank" rel="noopener">
                                    احجز على واتساب
                                </a>
                                <a className="ms-btn ms-btn--ghost" href={`tel:${TEL}`}>
                                    اتصل: <span dir="ltr">{TEL_DISPLAY}</span>
                                </a>
                            </div>
                            <p className="ms-fine">
                                الصفحة دي تصميم تجريبي مش الصفحة الرسمية للعيادة، ومفيش بيانات بتتخزن هنا.
                            </p>
                        </div>

                        <div className="ms-orb" aria-hidden="true">
                            <div className="ms-orb__stage" ref={orbRef}>
                                <div className="ms-orb__ring">
                                    {Array.from({ length: 24 }).map((_, i) => (
                                        <span
                                            key={i}
                                            className="ms-orb__blade"
                                            style={{ transform: `rotateY(${i * 15}deg) translateZ(148px)` }}
                                        />
                                    ))}
                                </div>
                                <div className="ms-orb__dots">
                                    {Array.from({ length: 18 }).map((_, i) => (
                                        <span
                                            key={i}
                                            className="ms-orb__dot"
                                            style={{
                                                transform: `rotateY(${i * 20}deg) translateZ(196px) rotateX(-72deg)`,
                                            }}
                                        />
                                    ))}
                                </div>
                                <div className="ms-orb__seal">
                                    <img src={logoImg} alt="" />
                                </div>
                                <div className="ms-orb__floor" />
                            </div>
                        </div>

                        <a className="ms-scroll" href="#services">
                            <span>اتفرج على الخدمات</span>
                            <i aria-hidden="true" />
                        </a>
                    </section>

                    <div className="ms-ticker" aria-hidden="true">
                        <div className="ms-ticker__track">
                            {[0, 1].map((k) => (
                                <span key={k}>
                                    زراعة · تقويم · تبييض · علاج عصب · لثة · تيجان وجسور · أسنان أطفال ·
                                    تجميل ابتسامة · أطقم ·
                                </span>
                            ))}
                        </div>
                    </div>

                    <section className="ms-sec" id="services">
                        <div className="ms-sec__head ms-rv">
                            <h2>
                                الخدمات اللي مكتوبة
                                <br />
                                على صفحة العيادة
                            </h2>
                            <p>
                                الأحد عشر خدمة اللي منشورة على موقع العيادة الأصلي، من غير إضافات. التفاصيل
                                والسعر بيتقالوا في العيادة أو على واتساب.
                            </p>
                        </div>

                        <ul className="ms-svc">
                            {SERVICES.map((s, i) => (
                                <li className="ms-svc__row ms-rv" key={s.ar} style={{ transitionDelay: `${i * 40}ms` }}>
                                    <span className="ms-svc__ar">{s.ar}</span>
                                    <span className="ms-svc__note">{s.note}</span>
                                    <span className="ms-svc__en">{s.en}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="ms-sec ms-sec--pages" id="pages">
                        <div className="ms-sec__head ms-rv">
                            <h2>صفحات موجودة على الموقع الأصلي</h2>
                            <p>
                                دي عناوين صفحات العيادة على موقعها القديم، مش منشورة هنا. لو محتاج تفاصيل
                                خدمة معيّنة، اسأل عليها على واتساب.
                            </p>
                        </div>
                        <ul className="ms-chips">
                            {PAGES.map((p) => (
                                <li key={p} className="ms-chip ms-rv">
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="ms-band">
                        <div className="ms-band__logo ms-rv">
                            <img src={logoImg} alt="شعار عيادة د. محمود شلبي" />
                        </div>
                        <figure className="ms-band__fig ms-rv">
                            <img src={smileImg} alt="صورة توضيحية (Stock) لابتسامة — ليست من داخل العيادة" />
                            <figcaption>
                                صورة توضيحية (Stock) من مكتبة Pexels — مش من داخل العيادة ومش لحالة
                                علاج.
                            </figcaption>
                        </figure>
                        <div className="ms-band__note ms-rv">
                            <p>
                                الصفحة الأصلية منشورة من ٢٠١٤، وفيها نصوص إنجليزية جاهزة من قالب Wix. هنا
                                اتحفظت المعلومات بس: الاسم، العنوان، الأرقام، وقائمة الخدمات.
                            </p>
                        </div>
                    </section>

                    <section className="ms-sec ms-contact" id="contact">
                        <div className="ms-contact__head ms-rv">
                            <h2>العنوان والأرقام</h2>
                            <p>الأرقام والعنوان منقولين زي ما هما على صفحة العيادة.</p>
                        </div>

                        <div className="ms-contact__body">
                            <a className="ms-card ms-card--wa ms-rv" href={wa(BOOK)} target="_blank" rel="noopener">
                                <span className="ms-card__k">واتساب</span>
                                <strong dir="ltr">{WA_DISPLAY}</strong>
                                <span className="ms-card__go">افتح المحادثة ↗</span>
                            </a>
                            <a className="ms-card ms-rv" href={`tel:${TEL}`}>
                                <span className="ms-card__k">تليفون العيادة</span>
                                <strong dir="ltr">{TEL_DISPLAY}</strong>
                                <span className="ms-card__go">اتصل ↗</span>
                            </a>
                            <a className="ms-card ms-card--wide ms-rv" href={MAPS} target="_blank" rel="noopener">
                                <span className="ms-card__k">العنوان</span>
                                <strong>{ADDRESS}</strong>
                                <span className="ms-card__go">افتح على الخريطة ↗</span>
                            </a>
                        </div>
                    </section>
                </main>

                <footer className="ms-foot">
                    <p>تصميم تجريبي غير رسمي · الشعار والصورة من الموقع الرسمي للعيادة</p>
                </footer>

                <a className="ms-sticky" href={wa(BOOK)} target="_blank" rel="noopener">
                    احجز على واتساب
                </a>
            </div>
        </FileCard>
    );
}
