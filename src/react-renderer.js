import reconciler from './reconciler.js';
import { Canvas } from './renderer.js';

// Container class that wraps Canvas and provides reconciler interface
class CanvasContainer {
  constructor(canvas) {
    this.canvas = canvas;
    this.root = null;
  }

  setRoot(layoutNode) {
    this.root = layoutNode;
  }

  render() {
    if (this.root) {
      this.canvas.render(this.root.component);
    }
  }
}

// Main render function - like ReactDOM.render
export function render(element, canvas) {
  const container = new CanvasContainer(canvas);
  const root = reconciler.createContainer(container, 0, false, null);

  reconciler.updateContainer(element, root, null, () => {});

  return root;
}
