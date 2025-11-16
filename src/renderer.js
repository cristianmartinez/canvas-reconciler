import Yoga from 'yoga-layout';

// Renderer - converts component tree to Yoga layout and renders to canvas

class LayoutNode {
  constructor(yogaNode, component) {
    this.yogaNode = yogaNode;
    this.component = component;
    this.children = [];
  }

  addChild(child) {
    this.children.push(child);
    this.yogaNode.insertChild(child.yogaNode, this.children.length - 1);
  }

  calculateLayout(width, height) {
    this.yogaNode.calculateLayout(width, height, Yoga.DIRECTION_LTR);
  }

  render(ctx, offsetX = 0, offsetY = 0) {
    const layout = this.yogaNode.getComputedLayout();
    const { style, text, font, color, align, backgroundColor } = this.component.props;

    const absoluteX = offsetX + layout.left;
    const absoluteY = offsetY + layout.top;

    // Draw background
    if (backgroundColor || style?.backgroundColor) {
      ctx.fillStyle = backgroundColor || style.backgroundColor;
      ctx.fillRect(absoluteX, absoluteY, layout.width, layout.height);
    }

    // Draw border
    if (style?.borderColor) {
      ctx.strokeStyle = style.borderColor;
      ctx.lineWidth = style.borderWidth || 1;
      ctx.strokeRect(absoluteX, absoluteY, layout.width, layout.height);
    }

    // Draw text
    if (text) {
      ctx.fillStyle = color || '#000';
      ctx.font = font || '16px sans-serif';
      ctx.textAlign = align || 'left';
      ctx.textBaseline = 'middle';

      const textX = absoluteX + (align === 'center' ? layout.width / 2 : 10);
      const textY = absoluteY + layout.height / 2;
      ctx.fillText(text, textX, textY);
    }

    // Render children with accumulated offset
    this.children.forEach(child => child.render(ctx, absoluteX, absoluteY));
  }

  free() {
    this.children.forEach(child => child.free());
    this.yogaNode.free();
  }
}

function createYogaNode(component) {
  const node = Yoga.Node.create();
  const { props } = component;

  // Common properties
  if (props.width !== undefined) node.setWidth(props.width);
  if (props.height !== undefined) node.setHeight(props.height);
  if (props.padding !== undefined) node.setPadding(Yoga.EDGE_ALL, props.padding);

  // Type-specific configurations
  switch (component.type) {
    case 'VStack':
      node.setFlexDirection(Yoga.FLEX_DIRECTION_COLUMN);
      configureAlignment(node, props.align, props.justify, true);
      break;

    case 'HStack':
      node.setFlexDirection(Yoga.FLEX_DIRECTION_ROW);
      configureAlignment(node, props.align, props.justify, false);
      break;

    case 'Box':
      node.setFlexDirection(Yoga.FLEX_DIRECTION_COLUMN);
      break;

    case 'Text':
      // Text nodes don't flex by default
      break;

    case 'Spacer':
      node.setFlexGrow(1);
      node.setFlexShrink(1);
      break;
  }

  return node;
}

function configureAlignment(node, align, justify, isVertical) {
  // Alignment
  const alignMap = {
    'leading': Yoga.ALIGN_FLEX_START,
    'center': Yoga.ALIGN_CENTER,
    'trailing': Yoga.ALIGN_FLEX_END,
    'stretch': Yoga.ALIGN_STRETCH,
    'top': Yoga.ALIGN_FLEX_START,
    'bottom': Yoga.ALIGN_FLEX_END
  };
  node.setAlignItems(alignMap[align] || Yoga.ALIGN_STRETCH);

  // Justify
  const justifyMap = {
    'flex-start': Yoga.JUSTIFY_FLEX_START,
    'center': Yoga.JUSTIFY_CENTER,
    'flex-end': Yoga.JUSTIFY_FLEX_END,
    'space-between': Yoga.JUSTIFY_SPACE_BETWEEN,
    'space-around': Yoga.JUSTIFY_SPACE_AROUND
  };
  node.setJustifyContent(justifyMap[justify] || Yoga.JUSTIFY_FLEX_START);
}

function buildLayoutTree(component) {
  const yogaNode = createYogaNode(component);
  const layoutNode = new LayoutNode(yogaNode, component);

  // Process children
  component.children.forEach((child, index) => {
    const childLayout = buildLayoutTree(child);

    // Apply spacing
    const isVertical = component.type === 'VStack';
    const spacing = component.props.spacing || 0;

    if (index > 0 && spacing > 0) {
      const edge = isVertical ? Yoga.EDGE_TOP : Yoga.EDGE_LEFT;
      childLayout.yogaNode.setMargin(edge, spacing);
    }

    layoutNode.addChild(childLayout);
  });

  return layoutNode;
}

export class Canvas {
  constructor(width, height) {
    this.canvas = document.createElement('canvas');
    this.width = width;
    this.height = height;

    // Get device pixel ratio for retina support
    this.dpr = window.devicePixelRatio || 1;

    // Set display size (css pixels)
    this.canvas.style.width = width + 'px';
    this.canvas.style.height = height + 'px';

    // Set actual size in memory (scaled for retina)
    this.canvas.width = width * this.dpr;
    this.canvas.height = height * this.dpr;

    this.ctx = this.canvas.getContext('2d');

    // Scale context to match device pixel ratio
    this.ctx.scale(this.dpr, this.dpr);
  }

  mount(element) {
    element.appendChild(this.canvas);
  }

  render(componentTree) {
    // Clear canvas
    this.ctx.fillStyle = '#fff';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Build layout tree from component tree
    const layoutTree = buildLayoutTree(componentTree);

    // Calculate layout
    layoutTree.calculateLayout(this.width, this.height);

    // Render
    layoutTree.render(this.ctx);

    // Cleanup
    return () => layoutTree.free();
  }
}
