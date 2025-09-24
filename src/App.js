// App.js
import React, { useState } from 'react';
import Header from './Header';
import Counter from './Counter';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Header title="Mon Application React" />
      <Counter count={count} setCount={setCount} />
    </div>
  );
}

export default App;
