import { VStack, HStack, Box, Text, Spacer, View, Button } from './components.js';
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
        alignItems: 'flex-start',
        style: { backgroundColor: '#2196F3', borderColor: '#1976D2', borderWidth: 2 }
      },
      Text('Box 1', { font: 'bold 18px sans-serif', color: '#fff' }),
      Text('This is a vertical stack', { font: '14px sans-serif', color: '#fff' }),
      Spacer(),
      Button('Click me!', {
        height: 40,
        onClick: () => console.log('Button 1 clicked!')
      })
    ),

    VStack(
      {
        flex: 1,
        padding: 15,
        gap: 10,
        alignItems: 'flex-start',
        style: { backgroundColor: '#FF9800', borderColor: '#F57C00', borderWidth: 2 }
      },
      Text('Box 2', { font: 'bold 18px sans-serif', color: '#fff' }),
      Text('Declarative UI', { font: '14px sans-serif', color: '#fff' }),
      Spacer(),
      Button('Press Here', {
        height: 40,
        backgroundColor: '#4CAF50',
        onClick: () => console.log('Button 2 clicked!')
      })
    ),


    VStack(
      {
        flex: 1,
        padding: 15,
        gap: 10,
        alignItems: 'flex-start',
        style: { backgroundColor: '#E91E63', borderColor: '#C2185B', borderWidth: 2 }
      },
      Text('Box 3', { font: 'bold 18px sans-serif', color: '#fff' }),
      Text('Yoga Layout', { font: '14px sans-serif', color: '#fff' }),
      Spacer(),
      Button('Action', {
        height: 40,
        backgroundColor: '#9C27B0',
        onClick: () => console.log('Button 3 clicked!')
      })
    )
  )
);

// Render component tree to canvas
canvas.render(app);
