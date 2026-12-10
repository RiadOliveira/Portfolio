import type { ColorStyles } from '@/types/repository/colorStyles';
import type { HighlightColor } from '@/types/repository/highlightColor';

type ColorsData = { [key in HighlightColor]: ColorStyles<key> };

export const COLORS_DATA: ColorsData = {
  red: {
    container: 'from-red-500/40',
    card: 'from-red-500/40 hover:from-red-500/50 active:from-red-500/50 hover:border-red-300/60 active:border-red-300/60',
    modal: 'from-red-600 to-red-500 shadow-red-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-red-600)] dark:[--scrollbar-thumb:var(--color-red-400)]',
    icon: {
      background: 'bg-red-500/60 group-hover:bg-red-500/80',
      color: 'text-red-300',
    },
  },

  orange: {
    container: 'from-orange-500/40',
    card: 'from-orange-500/40 hover:from-orange-500/50 active:from-orange-500/50 hover:border-orange-300/60 active:border-orange-300/60',
    modal: 'from-orange-600 to-orange-500 shadow-orange-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-orange-600)] dark:[--scrollbar-thumb:var(--color-orange-400)]',
    icon: {
      background: 'bg-orange-500/60 group-hover:bg-orange-500/80',
      color: 'text-orange-300',
    },
  },

  amber: {
    container: 'from-amber-500/40',
    card: 'from-amber-500/40 hover:from-amber-500/50 active:from-amber-500/50 hover:border-amber-300/60 active:border-amber-300/60',
    modal: 'from-amber-600 to-amber-500 shadow-amber-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-amber-600)] dark:[--scrollbar-thumb:var(--color-amber-400)]',
    icon: {
      background: 'bg-amber-500/60 group-hover:bg-amber-500/80',
      color: 'text-amber-300',
    },
  },

  yellow: {
    container: 'from-yellow-500/40',
    card: 'from-yellow-500/40 hover:from-yellow-500/50 active:from-yellow-500/50 hover:border-yellow-300/60 active:border-yellow-300/60',
    modal: 'from-yellow-600 to-yellow-500 shadow-yellow-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-yellow-600)] dark:[--scrollbar-thumb:var(--color-yellow-400)]',
    icon: {
      background: 'bg-yellow-500/60 group-hover:bg-yellow-500/80',
      color: 'text-yellow-300',
    },
  },

  lime: {
    container: 'from-lime-500/40',
    card: 'from-lime-500/40 hover:from-lime-500/50 active:from-lime-500/50 hover:border-lime-300/60 active:border-lime-300/60',
    modal: 'from-lime-600 to-lime-500 shadow-lime-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-lime-600)] dark:[--scrollbar-thumb:var(--color-lime-400)]',
    icon: {
      background: 'bg-lime-500/60 group-hover:bg-lime-500/80',
      color: 'text-lime-300',
    },
  },

  green: {
    container: 'from-green-500/40',
    card: 'from-green-500/40 hover:from-green-500/50 active:from-green-500/50 hover:border-green-300/60 active:border-green-300/60',
    modal: 'from-green-600 to-green-500 shadow-green-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-green-600)] dark:[--scrollbar-thumb:var(--color-green-400)]',
    icon: {
      background: 'bg-green-500/60 group-hover:bg-green-500/80',
      color: 'text-green-300',
    },
  },

  emerald: {
    container: 'from-emerald-500/40',
    card: 'from-emerald-500/40 hover:from-emerald-500/50 active:from-emerald-500/50 hover:border-emerald-300/60 active:border-emerald-300/60',
    modal: 'from-emerald-600 to-emerald-500 shadow-emerald-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-emerald-600)] dark:[--scrollbar-thumb:var(--color-emerald-400)]',
    icon: {
      background: 'bg-emerald-500/60 group-hover:bg-emerald-500/80',
      color: 'text-emerald-300',
    },
  },

  teal: {
    container: 'from-teal-500/40',
    card: 'from-teal-500/40 hover:from-teal-500/50 active:from-teal-500/50 hover:border-teal-300/60 active:border-teal-300/60',
    modal: 'from-teal-600 to-teal-500 shadow-teal-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-teal-600)] dark:[--scrollbar-thumb:var(--color-teal-400)]',
    icon: {
      background: 'bg-teal-500/60 group-hover:bg-teal-500/80',
      color: 'text-teal-300',
    },
  },

  cyan: {
    container: 'from-cyan-500/40',
    card: 'from-cyan-500/40 hover:from-cyan-500/50 active:from-cyan-500/50 hover:border-cyan-300/60 active:border-cyan-300/60',
    modal: 'from-cyan-600 to-cyan-500 shadow-cyan-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-cyan-600)] dark:[--scrollbar-thumb:var(--color-cyan-400)]',
    icon: {
      background: 'bg-cyan-500/60 group-hover:bg-cyan-500/80',
      color: 'text-cyan-300',
    },
  },

  sky: {
    container: 'from-sky-500/40',
    card: 'from-sky-500/40 hover:from-sky-500/50 active:from-sky-500/50 hover:border-sky-300/60 active:border-sky-300/60',
    modal: 'from-sky-600 to-sky-500 shadow-sky-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-sky-600)] dark:[--scrollbar-thumb:var(--color-sky-400)]',
    icon: {
      background: 'bg-sky-500/60 group-hover:bg-sky-500/80',
      color: 'text-sky-300',
    },
  },

  blue: {
    container: 'from-blue-500/40',
    card: 'from-blue-500/40 hover:from-blue-500/50 active:from-blue-500/50 hover:border-blue-300/60 active:border-blue-300/60',
    modal: 'from-blue-600 to-blue-500 shadow-blue-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-blue-600)] dark:[--scrollbar-thumb:var(--color-blue-400)]',
    icon: {
      background: 'bg-blue-500/60 group-hover:bg-blue-500/80',
      color: 'text-blue-300',
    },
  },

  indigo: {
    container: 'from-indigo-500/40',
    card: 'from-indigo-500/40 hover:from-indigo-500/50 active:from-indigo-500/50 hover:border-indigo-300/60 active:border-indigo-300/60',
    modal: 'from-indigo-600 to-indigo-500 shadow-indigo-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-indigo-600)] dark:[--scrollbar-thumb:var(--color-indigo-400)]',
    icon: {
      background: 'bg-indigo-500/60 group-hover:bg-indigo-500/80',
      color: 'text-indigo-300',
    },
  },

  violet: {
    container: 'from-violet-500/40',
    card: 'from-violet-500/40 hover:from-violet-500/50 active:from-violet-500/50 hover:border-violet-300/60 active:border-violet-300/60',
    modal: 'from-violet-600 to-violet-500 shadow-violet-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-violet-600)] dark:[--scrollbar-thumb:var(--color-violet-400)]',
    icon: {
      background: 'bg-violet-500/60 group-hover:bg-violet-500/80',
      color: 'text-violet-300',
    },
  },

  purple: {
    container: 'from-purple-500/40',
    card: 'from-purple-500/40 hover:from-purple-500/50 active:from-purple-500/50 hover:border-purple-300/60 active:border-purple-300/60',
    modal: 'from-purple-600 to-purple-500 shadow-purple-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-purple-600)] dark:[--scrollbar-thumb:var(--color-purple-400)]',
    icon: {
      background: 'bg-purple-500/60 group-hover:bg-purple-500/80',
      color: 'text-purple-300',
    },
  },

  fuchsia: {
    container: 'from-fuchsia-500/40',
    card: 'from-fuchsia-500/40 hover:from-fuchsia-500/50 active:from-fuchsia-500/50 hover:border-fuchsia-300/60 active:border-fuchsia-300/60',
    modal: 'from-fuchsia-600 to-fuchsia-500 shadow-fuchsia-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-fuchsia-600)] dark:[--scrollbar-thumb:var(--color-fuchsia-400)]',
    icon: {
      background: 'bg-fuchsia-500/60 group-hover:bg-fuchsia-500/80',
      color: 'text-fuchsia-300',
    },
  },

  pink: {
    container: 'from-pink-500/40',
    card: 'from-pink-500/40 hover:from-pink-500/50 active:from-pink-500/50 hover:border-pink-300/60 active:border-pink-300/60',
    modal: 'from-pink-600 to-pink-500 shadow-pink-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-pink-600)] dark:[--scrollbar-thumb:var(--color-pink-400)]',
    icon: {
      background: 'bg-pink-500/60 group-hover:bg-pink-500/80',
      color: 'text-pink-300',
    },
  },

  rose: {
    container: 'from-rose-500/40',
    card: 'from-rose-500/40 hover:from-rose-500/50 active:from-rose-500/50 hover:border-rose-300/60 active:border-rose-300/60',
    modal: 'from-rose-600 to-rose-500 shadow-rose-700/40',
    scrollbar:
      '[--scrollbar-thumb:var(--color-rose-600)] dark:[--scrollbar-thumb:var(--color-rose-400)]',
    icon: {
      background: 'bg-rose-500/60 group-hover:bg-rose-500/80',
      color: 'text-rose-300',
    },
  },
} as const;
