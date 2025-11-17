import Yoga from 'yoga-layout';

// Renderer - converts component tree to Yoga layout and renders to canvas

export class LayoutNode {
  constructor(yogaNode, component) {
    this.yogaNode = yogaNode;
    this.component = component;
    this.children = [];
    this.bounds = null;
  }

  addChild(child) {
    this.children.push(child);
    this.yogaNode.insertChild(child.yogaNode, this.children.length - 1);
  }

  calculateLayout(width, height) {
    this.yogaNode.calculateLayout(width, height, Yoga.DIRECTION_LTR);
  }

  hitTest(x, y) {
    if (!this.bounds) return null;

    const { left, top, width, height } = this.bounds;

    if (x >= left && x <= left + width && y >= top && y <= top + height) {
      // Check children first (they're on top)
      for (const child of this.children) {
        const hit = child.hitTest(x, y);
        if (hit) return hit;
      }

      // Return this node if it has onClick handler
      if (this.component.props.onClick) {
        return this;
      }
    }

    return null;
  }

  render(ctx, offsetX = 0, offsetY = 0) {
    const layout = this.yogaNode.getComputedLayout();
    const { style, text, font, color, align, backgroundColor } = this.component.props;

    const absoluteX = offsetX + layout.left;
    const absoluteY = offsetY + layout.top;

    // Store bounds for hit testing
    this.bounds = {
      left: absoluteX,
      top: absoluteY,
      width: layout.width,
      height: layout.height
    };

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

      // Use actual padding from props instead of hardcoded value
      const padding = this.component.props.padding || 0;
      let textX;
      if (align === 'center') {
        textX = absoluteX + layout.width / 2;
      } else if (align === 'right') {
        textX = absoluteX + layout.width - padding;
      } else {
        textX = absoluteX + padding;
      }
      const textY = absoluteY + layout.height / 2;
      ctx.fillText(text, textX, textY);

      // Debug lines for text components
      if (this.component.type === 'Text' || this.component.type === 'Button') {
        ctx.strokeStyle = 'rgba(255, 0, 0, 0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(absoluteX, absoluteY, layout.width, layout.height);
      }
    }

    // Render children with accumulated offset
    this.children.forEach(child => child.render(ctx, absoluteX, absoluteY));
  }

  free() {
    this.children.forEach(child => child.free());
    this.yogaNode.free();
  }
}

export function createYogaNode(component) {
  const node = Yoga.Node.create();
  const { props } = component;

  // Auto-calculate width for text/button components if not specified
  if ((component.type === 'Text' || component.type === 'Button') && props.width === undefined && props.text) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    ctx.font = props.font || '16px sans-serif';
    const textWidth = ctx.measureText(props.text).width;

    // Calculate total padding (left + right)
    const paddingLeft = props.paddingLeft ?? props.padding ?? 0;
    const paddingRight = props.paddingRight ?? props.padding ?? 0;
    const totalPadding = paddingLeft + paddingRight;

    // Set width to text width plus padding
    node.setWidth(textWidth + totalPadding);
  }

  // Dimensions
  if (props.width !== undefined) node.setWidth(props.width);
  if (props.height !== undefined) node.setHeight(props.height);
  if (props.minWidth !== undefined) node.setMinWidth(props.minWidth);
  if (props.minHeight !== undefined) node.setMinHeight(props.minHeight);
  if (props.maxWidth !== undefined) node.setMaxWidth(props.maxWidth);
  if (props.maxHeight !== undefined) node.setMaxHeight(props.maxHeight);

  // Padding
  if (props.padding !== undefined) {
    node.setPadding(Yoga.EDGE_ALL, props.padding);
  }
  if (props.paddingTop !== undefined) node.setPadding(Yoga.EDGE_TOP, props.paddingTop);
  if (props.paddingRight !== undefined) node.setPadding(Yoga.EDGE_RIGHT, props.paddingRight);
  if (props.paddingBottom !== undefined) node.setPadding(Yoga.EDGE_BOTTOM, props.paddingBottom);
  if (props.paddingLeft !== undefined) node.setPadding(Yoga.EDGE_LEFT, props.paddingLeft);

  // Margin
  if (props.margin !== undefined) {
    node.setMargin(Yoga.EDGE_ALL, props.margin);
  }
  if (props.marginTop !== undefined) node.setMargin(Yoga.EDGE_TOP, props.marginTop);
  if (props.marginRight !== undefined) node.setMargin(Yoga.EDGE_RIGHT, props.marginRight);
  if (props.marginBottom !== undefined) node.setMargin(Yoga.EDGE_BOTTOM, props.marginBottom);
  if (props.marginLeft !== undefined) node.setMargin(Yoga.EDGE_LEFT, props.marginLeft);

  // Flex
  if (props.flex !== undefined) node.setFlex(props.flex);
  if (props.flexGrow !== undefined) node.setFlexGrow(props.flexGrow);
  if (props.flexShrink !== undefined) node.setFlexShrink(props.flexShrink);
  if (props.flexBasis !== undefined) node.setFlexBasis(props.flexBasis);

  // Flex direction
  if (props.flexDirection !== undefined) {
    const directionMap = {
      'column': Yoga.FLEX_DIRECTION_COLUMN,
      'row': Yoga.FLEX_DIRECTION_ROW,
      'column-reverse': Yoga.FLEX_DIRECTION_COLUMN_REVERSE,
      'row-reverse': Yoga.FLEX_DIRECTION_ROW_REVERSE
    };
    const direction = directionMap[props.flexDirection] !== undefined
      ? directionMap[props.flexDirection]
      : Yoga.FLEX_DIRECTION_ROW;
    node.setFlexDirection(direction);
  }

  // Alignment
  if (props.alignItems !== undefined) {
    const alignMap = {
      'flex-start': Yoga.ALIGN_FLEX_START,
      'center': Yoga.ALIGN_CENTER,
      'flex-end': Yoga.ALIGN_FLEX_END,
      'stretch': Yoga.ALIGN_STRETCH,
      'baseline': Yoga.ALIGN_BASELINE
    };
    node.setAlignItems(alignMap[props.alignItems] || Yoga.ALIGN_STRETCH);
  }

  if (props.alignSelf !== undefined) {
    const alignMap = {
      'auto': Yoga.ALIGN_AUTO,
      'flex-start': Yoga.ALIGN_FLEX_START,
      'center': Yoga.ALIGN_CENTER,
      'flex-end': Yoga.ALIGN_FLEX_END,
      'stretch': Yoga.ALIGN_STRETCH,
      'baseline': Yoga.ALIGN_BASELINE
    };
    node.setAlignSelf(alignMap[props.alignSelf] || Yoga.ALIGN_AUTO);
  }

  if (props.justifyContent !== undefined) {
    const justifyMap = {
      'flex-start': Yoga.JUSTIFY_FLEX_START,
      'center': Yoga.JUSTIFY_CENTER,
      'flex-end': Yoga.JUSTIFY_FLEX_END,
      'space-between': Yoga.JUSTIFY_SPACE_BETWEEN,
      'space-around': Yoga.JUSTIFY_SPACE_AROUND,
      'space-evenly': Yoga.JUSTIFY_SPACE_EVENLY
    };
    node.setJustifyContent(justifyMap[props.justifyContent] || Yoga.JUSTIFY_FLEX_START);
  }

  // Position
  if (props.position !== undefined) {
    const positionMap = {
      'relative': Yoga.POSITION_TYPE_RELATIVE,
      'absolute': Yoga.POSITION_TYPE_ABSOLUTE
    };
    node.setPositionType(positionMap[props.position] || Yoga.POSITION_TYPE_RELATIVE);
  }

  if (props.top !== undefined) node.setPosition(Yoga.EDGE_TOP, props.top);
  if (props.right !== undefined) node.setPosition(Yoga.EDGE_RIGHT, props.right);
  if (props.bottom !== undefined) node.setPosition(Yoga.EDGE_BOTTOM, props.bottom);
  if (props.left !== undefined) node.setPosition(Yoga.EDGE_LEFT, props.left);

  // Gap
  if (props.gap !== undefined) {
    node.setGap(Yoga.GUTTER_ALL, props.gap);
  }

  // Spacer special case
  if (component.type === 'Spacer') {
    node.setFlexGrow(1);
    node.setFlexShrink(1);
  }

  return node;
}

function buildLayoutTree(component) {
  const yogaNode = createYogaNode(component);
  const layoutNode = new LayoutNode(yogaNode, component);

  // Process children
  component.children.forEach((child) => {
    const childLayout = buildLayoutTree(child);
    layoutNode.addChild(childLayout);
  });

  return layoutNode;
}

export class Canvas {
  constructor(width = null, height = null) {
    this.canvas = document.createElement('canvas');
    this.fixedWidth = width;
    this.fixedHeight = height;
    this.width = width || 800;
    this.height = height || 600;
    this.layoutTree = null;
    this.container = null;

    // Get device pixel ratio for retina support
    this.dpr = window.devicePixelRatio || 1;

    this.ctx = this.canvas.getContext('2d');

    // Setup click handling
    this.canvas.addEventListener('click', (e) => {
      if (!this.layoutTree) return;

      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const hit = this.layoutTree.hitTest(x, y);
      if (hit && hit.component.props.onClick) {
        hit.component.props.onClick(e);
      }
    });
  }

  updateSize() {
    if (this.fixedWidth && this.fixedHeight) {
      this.width = this.fixedWidth;
      this.height = this.fixedHeight;
    } else if (this.container) {
      const rect = this.container.getBoundingClientRect();
      this.width = this.fixedWidth || rect.width;
      this.height = this.fixedHeight || rect.height;
    }

    // Set display size (css pixels)
    this.canvas.style.width = this.width + 'px';
    this.canvas.style.height = this.height + 'px';

    // Set actual size in memory (scaled for retina)
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;

    // Reset scale after canvas resize
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(this.dpr, this.dpr);
  }

  mount(element) {
    this.container = element;
    element.appendChild(this.canvas);

    // Make container fluid if no fixed dimensions
    if (!this.fixedWidth || !this.fixedHeight) {
      element.style.width = element.style.width || '100%';
      element.style.height = element.style.height || '100vh';
    }

    // Initial size
    this.updateSize();

    // Resize observer for fluid sizing
    if (!this.fixedWidth || !this.fixedHeight) {
      this.resizeObserver = new ResizeObserver(() => {
        this.updateSize();
        if (this.currentComponentTree) {
          this.render(this.currentComponentTree);
        }
      });
      this.resizeObserver.observe(element);
    }
  }

  render(componentTree) {
    // Store component tree for re-renders on resize
    this.currentComponentTree = componentTree;

    // Clear canvas
    this.ctx.fillStyle = '#fff';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // Free previous layout tree
    if (this.layoutTree) {
      this.layoutTree.free();
    }

    // Build layout tree from component tree
    this.layoutTree = buildLayoutTree(componentTree);

    // Calculate layout
    this.layoutTree.calculateLayout(this.width, this.height);

    // Render
    this.layoutTree.render(this.ctx);

    // Cleanup
    return () => {
      if (this.layoutTree) {
        this.layoutTree.free();
        this.layoutTree = null;
      }
      if (this.resizeObserver) {
        this.resizeObserver.disconnect();
      }
    };
  }
}
