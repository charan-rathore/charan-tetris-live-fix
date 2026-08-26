import { PIECE_COLORS } from "../tetris/types";
import { GLYPHS, GLYPH_COLS, WORD } from "./glyphs";

const PALETTE = Object.values(PIECE_COLORS);

/**
 * SSR-visible CHARAN. The Three.js hero is client-only (`dynamic(..., { ssr: false })`)
 * and can take seconds — or never paint the letterform — so the name has to exist in HTML
 * on first paint. WebGL fades this out once it has actually drawn the word.
 */
export function HeroWordmark() {
  return (
    <div className="hero-wordmark" aria-hidden="true">
      <div className="hero-wordmark-row">
        {WORD.split("").map((letter, letterIndex) => {
          const glyph = GLYPHS[letter];
          return (
            <div
              className="hero-letter"
              key={`${letter}-${letterIndex}`}
              style={{ gridTemplateColumns: `repeat(${GLYPH_COLS}, 1fr)` }}
            >
              {glyph.flatMap((row, rowIndex) =>
                row.split("").map((cell, colIndex) => {
                  const filled = cell === "#";
                  const color =
                    PALETTE[(letterIndex * 7 + rowIndex + colIndex) % PALETTE.length];
                  return (
                    <i
                      key={`${rowIndex}-${colIndex}`}
                      className={filled ? "is-block" : "is-empty"}
                      style={
                        filled
                          ? ({
                              "--cell": color,
                              animationDelay: `${letterIndex * 70 + rowIndex * 28}ms`,
                            } as React.CSSProperties)
                          : undefined
                      }
                    />
                  );
                }),
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
