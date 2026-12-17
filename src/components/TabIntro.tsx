interface Props {
  purpose: string;
  how: string;
}

export function TabIntro({ purpose, how }: Props) {
  return (
    <div className="tab-intro">
      <p className="tab-intro-purpose">{purpose}</p>
      <p className="tab-intro-how">{how}</p>
    </div>
  );
}
