import { VStack, HStack, Box, Text, Spacer } from './components.js';
import { Canvas } from './renderer.js';

const canvas = new Canvas(800, 600);
canvas.mount(document.getElementById('app'));

// Build UI - pure data structure
const app = VStack(
  { width: 800, height: 600, padding: 20, spacing: 20, justify: 'flex-start', style: { backgroundColor: '#f0f0f0' } },

  // Header
  Box(
    { width: 760, height: 80, style: { backgroundColor: '#4CAF50', borderColor: '#388E3C', borderWidth: 2 } },
    Text('Welcome to Yoga Layout', {
      width: 760,
      height: 80,
      font: 'bold 24px sans-serif',
      color: '#fff',
      align: 'center'
    })
  ),

  // Content row with 3 boxes
  HStack(
    { width: 760, height: 300, spacing: 20, justify: 'space-between' },

    VStack(
      { width: 230, height: 300, padding: 15, spacing: 10, style: { backgroundColor: '#2196F3', borderColor: '#1976D2', borderWidth: 2 } },
      Text('Box 1', { font: 'bold 18px sans-serif', color: '#fff', height: 30 }),
      Text('This is a vertical stack', { font: '14px sans-serif', color: '#fff', height: 20 }),
      Spacer(),
      Text('Bottom text', { font: '12px sans-serif', color: '#E3F2FD', height: 20 })
    ),

    VStack(
      { width: 230, height: 300, padding: 15, spacing: 10, style: { backgroundColor: '#FF9800', borderColor: '#F57C00', borderWidth: 2 } },
      Text('Box 2', { font: 'bold 18px sans-serif', color: '#fff', height: 30 }),
      Text('Declarative UI', { font: '14px sans-serif', color: '#fff', height: 20 }),
      Spacer(),
      Text('SwiftUI-like', { font: '12px sans-serif', color: '#FFF3E0', height: 20 })
    ),

    VStack(
      { width: 230, height: 300, padding: 15, spacing: 10, style: { backgroundColor: '#E91E63', borderColor: '#C2185B', borderWidth: 2 } },
      Text('Box 3', { font: 'bold 18px sans-serif', color: '#fff', height: 30 }),
      Text('Yoga Layout', { font: '14px sans-serif', color: '#fff', height: 20 }),
      Spacer(),
      Text('Canvas Rendering', { font: '12px sans-serif', color: '#FCE4EC', height: 20 })
    )
  )
);

// Render component tree to canvas
canvas.render(app);
