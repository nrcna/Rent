"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <section className="wrap page stack">
    <h1>Səhifə yüklənmədi</h1>
    <button className="button dark" onClick={reset}>Yenidən yoxla</button>
  </section>;
}
