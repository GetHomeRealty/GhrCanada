// Required wherever MLS® listing data is shown: the board's IDX data disclaimer, the
// "last updated" date, and the CREA trademark notice. Before going live, check the
// board wording against the text PropTx gives with the signed IDX agreement.
// Pass the listings on the page (or `updated` directly) so the date reflects the data.
export default function CreaNotice({ listings, updated }) {
  const last = updated || (listings || []).map((l) => l.updatedAt).filter(Boolean).sort().at(-1);
  return (
    <div className="mt-10 space-y-2 border-t border-ink/10 pt-4 text-[11px] leading-5 text-muted">
      <p>
        The listing data is provided under copyright by the Toronto Regional Real Estate Board (TRREB). The listing data
        is deemed reliable but is not guaranteed accurate by TRREB. IDX information is provided exclusively for
        consumers&apos; personal, non-commercial use and may not be used for any purpose other than to identify
        prospective properties consumers may be interested in purchasing.
        {last && <> Data last updated: {last}.</>}
      </p>
      <p>
        The trademarks MLS®, Multiple Listing Service® and the associated logos are owned by The Canadian Real Estate
        Association (CREA) and identify the quality of services provided by real estate professionals who are members of
        CREA. The trademarks REALTOR®, REALTORS® and the REALTOR® logo are controlled by CREA and identify real estate
        professionals who are members of CREA.
      </p>
    </div>
  );
}
