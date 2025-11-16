// Pure data structure definitions - no rendering logic

export function VStack({
  width,
  height,
  padding = 0,
  spacing = 0,
  align = 'stretch',
  justify = 'flex-start',
  style = {}
}, ...children) {
  return {
    type: 'VStack',
    props: { width, height, padding, spacing, align, justify, style },
    children
  };
}

export function HStack({
  width,
  height,
  padding = 0,
  spacing = 0,
  align = 'stretch',
  justify = 'flex-start',
  style = {}
}, ...children) {
  return {
    type: 'HStack',
    props: { width, height, padding, spacing, align, justify, style },
    children
  };
}

export function Box({
  width,
  height,
  padding = 0,
  style = {}
}, ...children) {
  return {
    type: 'Box',
    props: { width, height, padding, style },
    children
  };
}

export function Text(text, {
  width,
  height,
  font = '16px sans-serif',
  color = '#000',
  align = 'left',
  backgroundColor,
  padding = 10
} = {}) {
  return {
    type: 'Text',
    props: { text, width, height, font, color, align, backgroundColor, padding },
    children: []
  };
}

export function Spacer() {
  return {
    type: 'Spacer',
    props: {},
    children: []
  };
}
