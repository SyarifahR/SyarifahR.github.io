export default function Title({ word }: { word: string }) {
  const width = word.length * 62;
  return (
    <svg className="title" viewBox={`0 0 ${width} 73`} preserveAspectRatio="none" aria-hidden="true">
      <text x="0" y="71.500" textLength={width} lengthAdjust="spacingAndGlyphs">
        {word}
      </text>
    </svg>
  );
}
