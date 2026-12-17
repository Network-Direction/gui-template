/**
 * @fileoverview A component for a simple information card
 * Text can be regular or 'secondary'. Secondary text is less emphasised than regular text.
 * @exports InfoCardProps
 * @exports InfoCard
 */


interface InfoText {
  /** The text to display */
  text: string;
  /** Optional 'secondary' text formatting */
  secondary?: boolean
}

export interface InfoCardProps {
  /** The title on the card */
  subheading: string;
  /** An array of InfoText */
  contents: InfoText[];
}


/**
 * A simple card to display a heading and information
 * Multiple of these cards could appear on a single page
 * 
 * @param subheading - The title on the card
 * @param contents - An array of InfoText
 * @param contents[].text - The text to display
 * @param contents[].secondary - Optional 'secondary' text formatting
 */
export function InfoCard({ subheading, contents }: InfoCardProps) {
  return (
    <div className="card" >
      <h2>{subheading}</h2>
      {contents.map((entry, index) => (
        <p key={index} className={entry.secondary ? "text-muted" : undefined}>
          {entry.text}
        </p>
      ))}
    </div>
  );
}
