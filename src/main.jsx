import { useState } from 'react';
import { Canvas } from './renderer.js';
import { render } from './react-renderer.js';

// Note: We use lowercase JSX tags which the reconciler treats as host components
// React will call reconciler.createInstance for these
function VStack({ children, ...props }) {
  return <view {...props} flexDirection="column">{children}</view>;
}

function HStack({ children, ...props }) {
  return <view {...props} flexDirection="row">{children}</view>;
}

function Button({ children, onClick, ...props }) {
  return (
    <view
      {...props}
      alignItems="center"
      justifyContent="center"
      onClick={onClick}
    >
      <text padding={0} align="center">
        {children}
      </text>
    </view>
  );
}

// Main App component with React hooks
function App() {
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);

  return (
    <view
      flex={1}
      padding={20}
      gap={20}
      flexDirection="column"
      alignItems="stretch"
      justifyContent="flex-start"
      style={{ backgroundColor: '#f0f0f0' }}
    >
      <VStack
        flexShrink={0}
        height={80}
        alignItems="center"
        justifyContent="center"
        style={{ backgroundColor: '#4CAF50', borderColor: '#388E3C', borderWidth: 2 }}
      >
        <text font="bold 24px sans-serif" color="#fff" align="center">
          Welcome to Yoga Layout with React!
        </text>
      </VStack>

      <HStack flexGrow={1} gap={20} justifyContent="space-between">
        <VStack
          flex={1}
          padding={15}
          gap={10}
          alignItems="flex-start"
          style={{ backgroundColor: '#2196F3', borderColor: '#1976D2', borderWidth: 2 }}
        >
          <text font="bold 18px sans-serif" color="#fff">
            Box 1
          </text>
          <text font="14px sans-serif" color="#fff">
            Clicked: {count1} times
          </text>
          <spacer />
          <Button
            height={40}
            backgroundColor="#007AFF"
            onClick={() => setCount1(count1 + 1)}
          >
            Click me!
          </Button>
        </VStack>

        <VStack
          flex={1}
          padding={15}
          gap={10}
          alignItems="flex-start"
          style={{ backgroundColor: '#FF9800', borderColor: '#F57C00', borderWidth: 2 }}
        >
          <text font="bold 18px sans-serif" color="#fff">
            Box 2
          </text>
          <text font="14px sans-serif" color="#fff">
            Counter: {count2}
          </text>
          <spacer />
          <Button
            height={40}
            backgroundColor="#4CAF50"
            onClick={() => setCount2(count2 + 1)}
          >
            Press Here
          </Button>
        </VStack>

        <VStack
          flex={1}
          padding={15}
          gap={10}
          alignItems="flex-start"
          style={{ backgroundColor: '#E91E63', borderColor: '#C2185B', borderWidth: 2 }}
        >
          <text font="bold 18px sans-serif" color="#fff">
            Box 3
          </text>
          <text font="14px sans-serif" color="#fff">
            Total: {count3}
          </text>
          <spacer />
          <Button
            height={40}
            backgroundColor="#9C27B0"
            onClick={() => setCount3(count3 + 1)}
          >
            Action
          </Button>
        </VStack>
      </HStack>
    </view>
  );
}

// Create canvas and render
const canvas = new Canvas();
canvas.mount(document.getElementById('app'));

render(<App />, canvas);
