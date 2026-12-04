import { getTranslations } from "next-intl/server";
import { getGoogleReviews } from "@/lib/reviews";
import { site } from "@/lib/site";
import { IExternal } from "./icons";

const fmt = (n: number) => n.toLocaleString("it-IT", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function Stars({ value, label }: { value: number; label: string }) {
  return (
    <span className="h-rev__stars" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" aria-hidden="true" className={i <= Math.round(value) ? "is-on" : ""}>
          <path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" />
        </svg>
      ))}
    </span>
  );
}

/** Sezione recensioni della home: voto e recensioni da Google se configurate, altrimenti solo l'invito. */
export async function ReviewsBlock() {
  const t = await getTranslations("reviews");
  const data = await getGoogleReviews();
  const allHref = data?.mapsUri ?? `https://maps.google.com/?cid=${site.googleCid}`;

  return (
    <section id="recensioni" className="r-wrap h-rev">
      <div className="h-rev__head" data-reveal>
        <div>
          <h2 className="r-label">{t("label")}</h2>
          <p className="r-h2">{t("title")}</p>
        </div>
        {data ? (
          <div className="h-rev__score">
            <b>{fmt(data.rating)}</b>
            <div>
              <Stars value={data.rating} label={t("stars", { rating: fmt(data.rating) })} />
              <span className="h-rev__count">{t("count", { count: data.count })}</span>
            </div>
          </div>
        ) : (
          <p className="h-rev__empty">{t("empty")}</p>
        )}
      </div>

      {data && data.reviews.length > 0 && (
        <ul className="h-rev__list" data-reveal-stagger>
          {data.reviews.map((r) => (
            <li key={r.author + r.when} className="h-rev__card">
              <Stars value={r.rating} label={t("stars", { rating: r.rating })} />
              <blockquote>{r.text}</blockquote>
              <p className="h-rev__by">
                {r.authorUri ? (
                  <a href={r.authorUri} target="_blank" rel="noopener noreferrer nofollow">
                    {r.author}
                  </a>
                ) : (
                  r.author
                )}
                {r.when && <span> · {r.when}</span>}
              </p>
            </li>
          ))}
        </ul>
      )}

      <div className="h-rev__foot">
        <a href={site.googleReview} target="_blank" rel="noopener noreferrer" className="r-btn r-btn--green r-btn--block-m">
          {t("write")}
          <IExternal />
        </a>
        {data && (
          <a href={allHref} target="_blank" rel="noopener noreferrer" className="r-btn r-btn--line r-btn--block-m">
            {t("all")}
          </a>
        )}
        {data && <span className="h-rev__src">{t("source")}</span>}
      </div>
    </section>
  );
}
