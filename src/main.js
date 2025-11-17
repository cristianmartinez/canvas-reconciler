import { VStack, HStack, Box, Text, Spacer, View } from './components.js';
import { Canvas } from './renderer.js';

// Create fluid canvas (no fixed dimensions)
const canvas = new Canvas();
canvas.mount(document.getElementById('app'));

// Build UI - pure data structure with fluid root
const app = View(
  { flex: 1, padding: 20, gap: 20, flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start', style: { backgroundColor: '#f0f0f0' } },

  // Header
  VStack(
    { flexShrink: 0, height: 80, alignItems: 'center', justifyContent: 'center', style: { backgroundColor: '#4CAF50', borderColor: '#388E3C', borderWidth: 2 } },
    Text('Welcome to Yoga Layout', {
      font: 'bold 24px sans-serif',
      color: '#fff',
      align: 'center'
    })
  ),

  // Content row with 3 boxes
  HStack(
    { flexGrow: 1, gap: 20, justifyContent: 'space-between' },

    VStack(
      {
        flex: 1,
        padding: 15,
        gap: 10,
        style: { backgroundColor: '#2196F3', borderColor: '#1976D2', borderWidth: 2 },
        onClick: () => console.log('Box 1 clicked!')
      },
      Text('Box 1', { font: 'bold 18px sans-serif', color: '#fff', height: 30 }),
      Text('This is a vertical stack', { font: '14px sans-serif', color: '#fff', height: 20 }),
      Spacer(),
      Text('Bottom text', { font: '12px sans-serif', color: '#E3F2FD', height: 20 })
    ),

    VStack(
      {
        flex: 1,
        padding: 15,
        gap: 10,
        style: { backgroundColor: '#FF9800', borderColor: '#F57C00', borderWidth: 2 },
        onClick: () => console.log('Box 2 clicked!')
      },
      Text('Box 2', { font: 'bold 18px sans-serif', color: '#fff', height: 30 }),
      Text('Declarative UI', { font: '14px sans-serif', color: '#fff', height: 20 }),
      Spacer(),
      Text('SwiftUI-like', { font: '12px sans-serif', color: '#FFF3E0', height: 20 })
    ),

    VStack(
      {
        flex: 1,
        padding: 15,
        gap: 10,
        style: { backgroundColor: '#E91E63', borderColor: '#C2185B', borderWidth: 2 },
        onClick: () => console.log('Box 3 clicked!')
      },
      Text('Box 3', { font: 'bold 18px sans-serif', color: '#fff', height: 30 }),
      Text('Yoga Layout', { font: '14px sans-serif', color: '#fff', height: 20 }),
      Spacer(),
      Text('Canvas Rendering', { font: '12px sans-serif', color: '#FCE4EC', height: 20 })
    )
  )
);

// Render component tree to canvas
canvas.render(app);
