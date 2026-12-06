import type { CSSProperties, ReactNode } from "react";
import "./photo-strips.css";

const equalWidths = [25, 25, 25, 25];

export function PhotoStrips({ renderPhoto, widths = equalWidths }: {
  renderPhoto: () => ReactNode;
  widths?: readonly number[];
}) {
  let left = 0;
  return widths.map(width => {
    const style = {
      "--strip-left": `${left}%`,
      "--strip-width": `${width}%`,
      "--image-left": `${-left * 100 / width}%`,
      "--image-width": `${10000 / width}%`,
    } as CSSProperties;
    const key = left;
    left += width;

    return (
      <div className="photo-strip" key={key} aria-hidden="true" style={style}>
        {renderPhoto()}
      </div>
    );
  });
}
