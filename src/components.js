// Pure data structure definitions - no rendering logic

export function View({
  // Layout props
  width,
  height,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
  padding,
  paddingTop,
  paddingRight,
  paddingBottom,
  paddingLeft,
  margin,
  marginTop,
  marginRight,
  marginBottom,
  marginLeft,
  flex,
  flexDirection,
  flexGrow,
  flexShrink,
  flexBasis,
  alignItems,
  alignSelf,
  justifyContent,
  position,
  top,
  right,
  bottom,
  left,
  gap,

  // Visual props
  style = {},
  onClick
}, ...children) {
  return {
    type: 'View',
    props: {
      width, height, minWidth, minHeight, maxWidth, maxHeight,
      padding, paddingTop, paddingRight, paddingBottom, paddingLeft,
      margin, marginTop, marginRight, marginBottom, marginLeft,
      flex, flexDirection, flexGrow, flexShrink, flexBasis,
      alignItems, alignSelf, justifyContent,
      position, top, right, bottom, left, gap,
      style, onClick
    },
    children
  };
}

// Convenience wrappers
export function VStack(props, ...children) {
  return View({ ...props, flexDirection: 'column' }, ...children);
}

export function HStack(props, ...children) {
  return View({ ...props, flexDirection: 'row' }, ...children);
}

export function Box(props, ...children) {
  return View(props, ...children);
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
