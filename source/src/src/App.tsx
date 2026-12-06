import React, { useEffect } from 'react';
import station from './assets/station.jpg';

const SERVICES = [
  'طب الأسنان التجميلي',
  'غرس وزراعة الأسنان',
  'تجميل الوجه',
  'تقويم الأسنان',
  'إعادة تصميم الابتسامة',
  'طب أسنان الأطفال',
  'طب أسنان كبار السن',
  'حشو وتجميل الأسنان',
  'التركيبات المتحركة والثابتة',
  'علاج وحشو العصب',
  'علاج اللثة',
];

const AFTER = [
  'التبييض',
  'فينير ولومينير',
  'الخلع والجراحة',
  'الحشو المعدني (الأملجم)',
  'تيجان وجسور',
  'الحشوات التجميلية',
  'غرس الأسنان',
  'الطوارئ والصدمات',
  'علاج العصب وحشو الجذور',
  'الأطقم والتركيبات المتحركة',
  'نصائح التغذية',
];

export function App() {
  useEffect(() => {
    document.documentElement.classList.add('t-js');
    const els = Array.from(document.querySelectorAll('.t-rv'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('t-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('t-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="t" dir="rtl" lang="ar">
      <a className="t-skip" href="#serv">
        تخطَّ إلى الخدمات
      </a>

      <header className="t-top">
        <div className="t-wrap t-top-in">
          <p className="t-brand">عيادة د. محمود شلبي</p>
          <p className="t-top-mid">طنطا — شارع المديرية</p>
          <p className="t-top-tels">
            <a href="tel:+201006023237" dir="ltr">
              0100 602 3237
            </a>
            <span aria-hidden="true">·</span>
            <a href="tel:+20403333550" dir="ltr">
              040 333 3550
            </a>
          </p>
        </div>
      </header>

      <section className="t-hero">
        <div className="t-hero-txt">
          <p className="t-eye">أسنان — طنطا</p>
          <h1 className="t-name">د. محمود شلبي</h1>
          <p className="t-desc">علاج وغرس وتركيب وتجميل وتبييض الأسنان</p>
          <p className="t-lead">
            عيادة د. محمود شلبي مركز من التميز في قلب مدينة طنطا، وفريق العمل فيها يشرفه تقديم
            خدمات طب الأسنان والرعاية الطبية والصحية التي يتمناها الجميع.
          </p>
          <p className="t-addr">
            عمارة الست مباركة (أ) — شارع المديرية، أمام المحطة، طنطا
          </p>
          <p className="t-book">
            <span className="t-book-lab">الحجز والتليفون</span>
            <a className="t-book-tel" href="tel:+201006023237" dir="ltr">
              0100 602 3237
            </a>
          </p>
        </div>

        <figure className="t-plate t-rv">
          <img
            src={station}
            alt="محطة قطارات طنطا: المبنى ذو القبة والساعة، والحافلات أمامه في الميدان."
            width={760}
            height={950}
          />
          <figcaption>
            محطة قطارات طنطا — العيادة أمام المحطة كما يقول العنوان. صورة من ويكيميديا كومنز
            برخصة CC BY-SA 4.0 للمصور Faris knight، وليست من العيادة.
          </figcaption>
        </figure>
      </section>

      <section className="t-serv" id="serv">
        <div className="t-wrap">
          <div className="t-head t-rv">
            <h2>الخدمات</h2>
            <p>أحد عشر خدمة، كما وردت في موقع العيادة القديم</p>
          </div>
          <ul className="t-slist t-rv">
            {SERVICES.map((s) => (
              <li key={s}>{s}</li>
            ))}
            <li className="t-scall">
              <span>الحجز على التليفون</span>
              <a href="tel:+201006023237" dir="ltr">
                0100 602 3237
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="t-fear">
        <div className="t-wrap">
          <p className="t-eye t-eye-light">من قائمة الخدمات</p>
          <p className="t-fear-line">التعامل مع الخوف المفرط من عيادات الأسنان</p>
          <p className="t-fear-note">
            مذكورة كما هي في قائمة خدمات العيادة على موقعها القديم، بلا شرح ولا وعد.
          </p>
        </div>
      </section>

      <section className="t-after">
        <div className="t-wrap">
          <div className="t-head t-rv">
            <h2>تعليمات ما بعد العلاج</h2>
            <p>
              صفحة لكل موضوع على الموقع القديم، وفيه أيضا صفحة أسئلة متكررة عن تسوس الأسنان
              وأمراض اللثة
            </p>
          </div>
          <ul className="t-alist t-rv">
            {AFTER.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="t-foot">
        <div className="t-wrap">
          <div className="t-foot-grid">
            <div className="t-fcol">
              <p className="t-eye">العنوان</p>
              <p className="t-foot-addr">
                عمارة الست مباركة (أ)
                <br />
                شارع المديرية، أمام المحطة
                <br />
                طنطا — الغربية
              </p>
            </div>
            <div className="t-fcol">
              <p className="t-eye">التليفون</p>
              <a className="t-tel" href="tel:+201006023237" dir="ltr">
                0100 602 3237
              </a>
              <a className="t-tel" href="tel:+20403333550" dir="ltr">
                040 333 3550
              </a>
              <p className="t-fine">
                المواعيد غير منشورة على الموقع القديم — اسأل على التليفون.
              </p>
            </div>
            <div className="t-fcol">
              <p className="t-eye">روابط</p>
              <p className="t-flink">
                <a
                  href="https://www.facebook.com/dr.mahmoud.shalaby.denta.clinic"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  صفحة العيادة على فيسبوك
                </a>
              </p>
            </div>
          </div>

          <div className="t-end">
            <p className="t-end-name">Dr. Mahmoud Shalaby Dental Clinic — Tanta</p>
            <p className="t-fine">
              تصميم عرض غير رسمي. النصوص والبيانات من الموقع القديم للعيادة، وصورة المحطة من
              ويكيميديا كومنز برخصة CC BY-SA 4.0.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
