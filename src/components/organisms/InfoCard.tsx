/**
 * @fileoverview A component for a simple information card
 * Text can be regular or 'secondary'. Secondary text is less emphasised than regular text.
 */


export interface InfoText {
  text: string;
  secondary?: boolean
}

export interface InfoCardProps {
  subheading: string;
  contents: InfoText[];
}


/**
 * A simple card to display a heading and information
 * Multiple of these cards could appear on a single page
 * 
 * @param subheading - The title on the card
 * @param contents - An array of InfoText, which contains the text to display, and optionally 'secondary' text formatting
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
