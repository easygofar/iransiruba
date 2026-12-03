'use client';

import { useMemo, useState } from 'react';

export type HistoryItem = { year: string; value: string };

type HistoryProps = {
  history: readonly HistoryItem[];
  imageSrc?: string;
};

// Only recognize emphasis tags. Other markup stays escaped by React.
// Also accepts the </em > spelling present in the supplied data.
function EventText({ value }: { value: string }) {
  return <>{value.split(/(<em\s*>[\s\S]*?<\/em\s*>)/gi).map((part, index) => {
    if (/^<em\s*>/i.test(part)) {
      return <em key={index}>{part.replace(/^<em\s*>|<\/em\s*>$/gi, '')}</em>;
    }
    return part;
  })}</>;
}

export default function History({ history, imageSrc = '/images/siruba-history.jpg' }: HistoryProps) {
  const [decade, setDecade] = useState<number | null>(null);
  const [oldestFirst, setOldestFirst] = useState(false);

  const entries = useMemo(() => history.map((item, index) => ({ ...item, id: index }))
    .sort((a, b) => Number(b.year) - Number(a.year)), [history]);
  const decades = useMemo(() => [...new Set(entries.map(item => Math.floor(Number(item.year) / 10) * 10))]
    .sort((a, b) => b - a), [entries]);
  const visible = useMemo(() => {
    const filtered = entries.filter(item => decade === null || Math.floor(Number(item.year) / 10) * 10 === decade);
    return oldestFirst ? [...filtered].reverse() : filtered;
  }, [entries, decade, oldestFirst]);
  const earliest = entries.at(-1)?.year ?? '—';
  const latest = entries[0]?.year ?? '—';

  return (
    <div className="bg-[#faf9f6] pb-px leading-relaxed text-[#292d25] [&_button]:cursor-pointer [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-[#ec552b] [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-[#ec552b]" dir="rtl" lang="fa">
      <div className="mx-auto max-w-[1200px] px-5 md:px-9 2xl:max-w-[1320px]">
        <nav className="flex flex-wrap items-center gap-3.5 py-6 text-[11px] text-[#85897c] [&_strong]:font-medium [&_strong]:text-[#505647]" aria-label="مسیر صفحه">
          <a href="/">خانه</a><span aria-hidden="true">‹</span><span>درباره سیروبا</span><span aria-hidden="true">‹</span><strong>تاریخچه</strong>
        </nav>

        <section className="pt-3 pb-12 md:pt-5 md:pb-16" aria-labelledby="history-title">
          <figure className="m-0 w-full">
            {/* Show the entire image at its natural aspect ratio, without cropping or overlays. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageSrc} width={1600} height={500} className="block h-auto w-full rounded-md" alt="تیم سیروبا در مرکز تولید، تحقیق و توسعه و اتوماسیون دوخت تائویوان" fetchPriority="high" />
            <figcaption className="mt-3 text-right text-[10px] text-[#888e7e]">سیروبا · مرکز تائویوان، تایوان</figcaption>
          </figure>
          <div className="me-auto mt-8 w-full max-w-2xl text-right md:mt-10">
            <p className="flex items-center gap-2.5 text-[11px] tracking-wide text-[#da4e27] before:h-0.5 before:w-6 before:shrink-0 before:bg-[#ec552b] before:content-['']">داستان یک مسیر ماندگار</p>
            <h1 id="history-title" className="my-4 text-[43px] leading-[1.6] font-bold tracking-[-1.6px] lg:text-[52px] [&_span]:text-[#ec552b]">بیش از نیم قرن،<br /><span>دوختنِ آینده.</span></h1>
            <p className="siruba-lead max-w-xl text-[13px] leading-[2.3] text-[#7c8272] md:text-sm">از نخستین گام در سال ۱۹۶۵ تا توسعه در بازارهای جهانی؛ تاریخ سیروبا، روایت حرکت پیوسته در مسیر صنعت دوخت است.</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a className="siruba-label inline-flex items-center gap-7 rounded bg-[#ec552b] px-5 py-3.5 text-xs text-white transition-colors hover:bg-[#d94720] motion-reduce:transition-none" href="#history-timeline">کشف تاریخچه سیروبا <span aria-hidden="true">↓</span></a>
              <span className="font-sans text-[10px] tracking-[2px] text-[#818677]" dir="ltr">SINCE 1965</span>
            </div>
          </div>
        </section>

        <div className="mb-12 grid grid-cols-3 border-y border-[#e0e3d8] py-6 md:mb-18 [&>div]:flex [&>div]:flex-col [&>div]:items-center [&>div]:justify-center [&>div]:gap-2 [&>div]:border-e [&>div]:border-[#e0e3d8] [&>div]:text-center [&>div:last-child]:border-0 md:[&>div]:flex-row md:[&>div]:gap-5 [&_strong]:font-sans [&_strong]:text-[28px] [&_strong]:font-normal [&_strong]:tracking-tight md:[&_strong]:text-[34px] [&_span]:text-[10px] [&_span]:leading-loose [&_span]:text-[#7c8272] md:[&_span]:text-xs" aria-label="تاریخچه در یک نگاه">
          <div><strong className="siruba-number" dir="ltr">{earliest}</strong><span>نخستین سال<br />در این تاریخچه</span></div>
          <div><strong className="siruba-number" dir="ltr">50+</strong><span>سال تجربه<br />در صنعت دوخت</span></div>
          <div><strong className="siruba-number" dir="ltr">{latest}</strong><span>آخرین رویداد<br />در این آرشیو</span></div>
        </div>

        <section className="scroll-mt-8" id="history-timeline" aria-labelledby="timeline-title">
          <div className="mb-7 flex items-center justify-between gap-5 [&_h2]:my-2.5 [&_h2]:text-[26px] [&_h2]:font-bold md:[&_h2]:text-3xl">
            <div><p className="flex items-center gap-2.5 text-[11px] tracking-wide text-[#da4e27] before:h-0.5 before:w-6 before:shrink-0 before:bg-[#ec552b] before:content-['']">گام‌به‌گام، در مسیر پیشرفت</p><h2 id="timeline-title">تاریخچه شرکت سیروبا</h2><p className="text-xs text-[#7c8272]">نگاهی به رویدادهایی که مسیر ما را شکل داده‌اند.</p></div>
            <span className="hidden whitespace-nowrap font-sans text-[10px] tracking-[2px] text-[#858a7b] lg:block" dir="ltr">OUR JOURNEY / {earliest} — {latest}</span>
          </div>
          <div className="mb-8 flex flex-col gap-1 rounded-md border border-[#e0e3d8] bg-[#f0f1eb] p-1.5 lg:mb-10 lg:flex-row lg:items-center lg:gap-3">
            <div className="flex max-w-full flex-1 gap-1 overflow-x-auto pb-2 md:flex-wrap md:pb-0 [&_button]:shrink-0 [&_button]:rounded [&_button]:px-3.5 [&_button]:py-2.5 [&_button]:text-[11px] [&_button]:whitespace-nowrap [&_button]:text-[#737a67] [&_button:hover]:bg-white/60 [&_button[aria-pressed=true]]:bg-white [&_button[aria-pressed=true]]:text-[#dd4a23] [&_button[aria-pressed=true]]:shadow-sm" role="group" aria-label="فیلتر بر اساس دهه">
              <button type="button" aria-pressed={decade === null} onClick={() => setDecade(null)}>همه سال‌ها</button>
              {decades.map(year => <button type="button" key={year} aria-pressed={decade === year} onClick={() => setDecade(year)}>دهه <bdi>{year}</bdi></button>)}
            </div>
            <button className="self-end px-3 py-2 text-[10px] whitespace-nowrap text-[#767f68] lg:self-auto lg:border-s lg:border-[#dce0d2] [&_span]:ms-2" type="button" onClick={() => setOldestFirst(value => !value)} aria-label={oldestFirst ? 'مرتب‌سازی از جدیدترین' : 'مرتب‌سازی از قدیمی‌ترین'}>{oldestFirst ? 'قدیمی‌ترین اول' : 'جدیدترین اول'} <span aria-hidden="true">⇅</span></button>
          </div>
          <div className="grid gap-8 md:grid-cols-[140px_minmax(0,1fr)] lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-15">
            <aside className="sticky top-8 hidden self-start border-t-2 border-[#ec552b] pt-5 md:block">
              <p className="flex items-center gap-2.5 text-[11px] tracking-wide text-[#da4e27] before:h-0.5 before:w-6 before:shrink-0 before:bg-[#ec552b] before:content-['']">میراث سیروبا</p>
              <div className="siruba-number mt-5 text-left font-sans text-[39px] leading-tight tracking-[-2px] lg:text-[46px]" dir="ltr">{earliest}—<br />{latest}</div>
              <p className="mt-5 text-xs leading-[2.1] text-[#7c8272]">از تأسیس نخستین کارخانه تا گسترش حضور در بازارهای جهانی.</p>
              <div className="mt-6 border-t border-[#e0e3d8] pt-5 text-[10px] leading-loose text-[#8a907f]">هر سال، گامی تازه.<br />هر گام، فصلی از داستان ما.<br /><br />سال‌ها به میلادی هستند.</div>
            </aside>
            <div>
              <p className="siruba-small mb-4 text-[10px] text-[#858c79]" role="status">{visible.length.toLocaleString('fa-IR')} رویداد {decade !== null && <>در دهه <bdi>{decade}</bdi></>}</p>
              <ol className="mr-1 list-none border-r border-[#dce0d2] pr-5 md:mr-0 md:pr-8">
                {visible.map(item => <li key={item.id} className="group relative mb-5 before:absolute before:top-8 before:-right-7 before:size-3.5 before:rounded-full before:border-[3px] before:border-[#faf9f6] before:bg-[#abb29d] before:content-[''] first:before:bg-[#ec552b] first:before:ring-4 first:before:ring-[#f8e6dc] md:before:-right-10">
                  <article className="grid gap-4 rounded-md border border-[#e3e6da] bg-white p-5 transition-[border-color,transform] group-first:border-t-2 group-first:border-t-[#ec552b] hover:-translate-x-0.5 hover:border-[#ebb39d] motion-reduce:transform-none motion-reduce:transition-none md:grid-cols-[70px_minmax(0,1fr)] lg:grid-cols-[90px_minmax(0,1fr)] lg:gap-6 lg:p-7" aria-labelledby={`event-${item.id}`}>
                    <div className="flex items-center gap-3 md:block [&_h3]:font-normal [&_h3]:leading-none [&_time]:font-sans [&_time]:text-[29px] [&_time]:tracking-tight [&_time]:text-[#ec552b] lg:[&_time]:text-[33px]"><h3 id={`event-${item.id}`}><time className="siruba-number" dateTime={item.year}>{item.year}</time></h3><span className="inline-block rounded border border-[#e5e8dc] px-1.5 py-1 text-[9px] whitespace-nowrap text-[#858d77] md:mt-3">رویداد سیروبا</span></div>
                    <p className="text-xs leading-[2.3] whitespace-pre-line text-[#68715d] [overflow-wrap:anywhere] [unicode-bidi:plaintext] md:text-[13px] [&_em]:font-semibold [&_em]:text-[#333c2b] [&_em]:not-italic"><EventText value={item.value.trim()} /></p>
                  </article>
                </li>)}
              </ol>
              {visible.length === 0 && <p className="p-8 text-center text-[#7c8272]">رویدادی برای نمایش وجود ندارد.</p>}
            </div>
          </div>
          <p className="mt-10 mb-12 text-center text-[11px] text-[#939a86] md:mb-16 [&_span]:ms-2.5 [&_span]:text-[#ec552b]">روایتی از گذشته، با نگاهی به آینده <span aria-hidden="true">✳</span></p>
        </section>
      </div>
    </div>
  );
}
