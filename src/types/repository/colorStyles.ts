import type { HighlightColor } from './highlightColor';

export type ColorStyles<Color extends HighlightColor> = {
  container: `from-${Color}-500/40`;
  card: `from-${Color}-500/40 hover:from-${Color}-500/50 active:from-${Color}-500/50 hover:border-${Color}-300/60 active:border-${Color}-300/60`;
  modal: `from-${Color}-600 to-${Color}-500 shadow-${Color}-700/40`;
  scrollbar: `[--scrollbar-thumb:var(--color-${Color}-600)] dark:[--scrollbar-thumb:var(--color-${Color}-400)]`;
  icon: {
    background: `bg-${Color}-500/60 group-hover:bg-${Color}-500/80`;
    color: `text-${Color}-300`;
  };
};
