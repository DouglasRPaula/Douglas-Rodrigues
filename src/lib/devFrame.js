const OUTLINE = {
  cyan: 'outline outline-dashed outline-2 outline-offset-[-6px] outline-cyan/50',
  violet: 'outline outline-dashed outline-2 outline-offset-[-6px] outline-violet/50',
  emerald: 'outline outline-dashed outline-2 outline-offset-[-6px] outline-emerald/50',
}

const TAG_COLOR = {
  cyan: 'text-cyan/70',
  violet: 'text-violet/70',
  emerald: 'text-emerald/70',
}

export function devOutline(devMode, color) {
  return devMode ? OUTLINE[color] : ''
}

export function devTagClass(color) {
  return `absolute top-3 right-3 z-10 font-mono text-[10px] tracking-wider ${TAG_COLOR[color]}`
}
