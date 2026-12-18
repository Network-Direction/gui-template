/**
 * @fileoverview Template. Creates a page with information, displayed in cards.
 * @exports InfoTemplate
 */

import { Fragment } from "react";

import { PageHeader } from "../atoms/PageHeader";
import { InfoCard, type InfoCardProps } from "../organisms/InfoCard";
import { StatusGrid, type StatusGridProps } from "../organisms/StatusGrid";
import { StatusTable, type StatusTableProps } from "../organisms/StatusTable";

type ContentType =
  | (InfoCardProps & { kind: "info" })
  | (StatusGridProps & { kind: "grid" })
  | (StatusTableProps & { kind: "table" });

interface InfoTemplateProps {
  /** The title at the top of the page */
  title: string;
  /** The description, placed under the title */
  description: string;
  /** The sections to show on the page. Each one has a `kind` ('info', 'grid', or 'table') */
  entries: ContentType[];
}

/**
 * Local function to select the right component, and then render the results
 *
 * @param entry - One section of the page. Its `kind` picks the component ('info', 'grid', or 'table')
 */
function renderEntry(entry: ContentType) {
  switch (entry.kind) {
    case "info":
      return (
        <InfoCard subheading={entry.subheading} contents={entry.contents} />
      );
    case "grid":
      return <StatusGrid statusCards={entry.statusCards} />;
    case "table":
      return <StatusTable title={entry.title} rows={entry.rows} />;
  }
}

/**
 * The template that renders the page
 *
 * @param title - The title at the top of the page
 * @param description - The description under the title
 * @param entries - The sections to show on the page, in order
 */
export function InfoTemplate({
  title,
  description,
  entries,
}: InfoTemplateProps) {
  return (
    <div className="page stack">
      <title>{title}</title>
      <PageHeader title={title} description={description} />
      {entries.map((entry, index) => (
        <Fragment key={index}>{renderEntry(entry)}</Fragment>
      ))}
    </div>
  );
}
