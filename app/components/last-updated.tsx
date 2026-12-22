import { formatEditorialDate, lastUpdated, type Publication } from "../lib/publications";

/** The page's one visible date, shared with its metadata and the sitemap. */
export function LastUpdated({
  page,
  className,
}: Readonly<{ page: Pick<Publication, "path" | "dateModified" | "datePublished">; className?: string }>) {
  const date = lastUpdated(page);
  if (!date) throw new Error(`${page.path}: no date to show`);
  return (
    <p className={className}>
      Last updated <time dateTime={date}>{formatEditorialDate(date)}</time>
    </p>
  );
}
