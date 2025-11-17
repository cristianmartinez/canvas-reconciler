import Reconciler from 'react-reconciler';
import { createYogaNode, LayoutNode } from './renderer.js';

// React Reconciler configuration
const reconciler = Reconciler({
  // Host config methods
  supportsMutation: true,
  isPrimaryRenderer: true,
  supportsPersistence: false,
  supportsHydration: false,

  now: Date.now,

  getRootHostContext() {
    return {};
  },

  getChildHostContext(parentContext) {
    return parentContext;
  },

  shouldSetTextContent(type, props) {
    // Tell React that 'text' elements handle their own text content
    return type === 'text';
  },

  createInstance(type, props) {
    // Map lowercase JSX tags to component types
    const typeMap = {
      'view': 'View',
      'text': 'Text',
      'spacer': 'Spacer'
    };

    const componentType = typeMap[type] || type;

    // Handle Text components specially - convert children to text prop
    const componentProps = { ...props };
    if (componentType === 'Text' && props.children) {
      if (typeof props.children === 'string') {
        componentProps.text = props.children;
        delete componentProps.children;
      } else if (Array.isArray(props.children)) {
        // Join array children into a single string
        componentProps.text = props.children.join('');
        delete componentProps.children;
      }
    }

    // Create component data structure
    const component = {
      type: componentType,
      props: componentProps,
      children: []
    };

    const yogaNode = createYogaNode(component);
    return new LayoutNode(yogaNode, component);
  },

  createTextInstance(text, rootContainer, hostContext) {
    // Text is handled as a prop in our system
    const component = {
      type: 'Text',
      props: { text },
      children: []
    };

    const yogaNode = createYogaNode(component);
    return new LayoutNode(yogaNode, component);
  },

  appendInitialChild(parent, child) {
    parent.addChild(child);
    parent.component.children.push(child.component);
  },

  appendChild(parent, child) {
    parent.addChild(child);
    parent.component.children.push(child.component);
  },

  appendChildToContainer(container, child) {
    container.setRoot(child);
  },

  insertBefore(parent, child, beforeChild) {
    const index = parent.children.indexOf(beforeChild);
    parent.children.splice(index, 0, child);
    parent.yogaNode.insertChild(child.yogaNode, index);
    parent.component.children.splice(index, 0, child.component);
  },

  removeChild(parent, child) {
    const index = parent.children.indexOf(child);
    if (index !== -1) {
      parent.children.splice(index, 1);
      parent.yogaNode.removeChild(child.yogaNode);
      parent.component.children.splice(index, 1);
    }
  },

  removeChildFromContainer(container, child) {
    container.setRoot(null);
  },

  commitUpdate(instance, updatePayload, type, prevProps, nextProps) {
    // Map lowercase JSX tags to component types
    const typeMap = {
      'view': 'View',
      'text': 'Text',
      'spacer': 'Spacer'
    };

    const componentType = typeMap[type] || type;

    // Handle Text components specially - convert children to text prop
    const componentProps = { ...nextProps };
    if (componentType === 'Text' && nextProps.children) {
      if (typeof nextProps.children === 'string') {
        componentProps.text = nextProps.children;
        delete componentProps.children;
      } else if (Array.isArray(nextProps.children)) {
        // Join array children into a single string
        componentProps.text = nextProps.children.join('');
        delete componentProps.children;
      }
    }

    // Update props
    instance.component.props = componentProps;

    // Recreate yoga node with new props
    const newYogaNode = createYogaNode(instance.component);

    // Transfer children to new node
    instance.children.forEach((child, index) => {
      newYogaNode.insertChild(child.yogaNode, index);
    });

    // Free old node and update
    instance.yogaNode.free();
    instance.yogaNode = newYogaNode;
  },

  commitTextUpdate(textInstance, oldText, newText) {
    textInstance.component.props.text = newText;
  },

  prepareUpdate(instance, type, oldProps, newProps) {
    // Return non-null to trigger commitUpdate
    return true;
  },

  finalizeInitialChildren() {
    return false;
  },

  prepareForCommit() {
    return null;
  },

  resetAfterCommit(container) {
    container.render();
  },

  getPublicInstance(instance) {
    return instance;
  },

  clearContainer() {},

  preparePortalMount() {},
});

export default reconciler;
