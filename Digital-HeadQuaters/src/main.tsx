import React from 'react';
//React DOM provides the functionality required to render React components into the browser DOM.
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
//This initializes React's rendering environment.
ReactDOM.createRoot(
  //This retrieves the element we created in index.html
  document.getElementById('root')!
).render(
  //enables additional development checks that help identify potential problems in our React components.
  ////This tells React to render our main application component.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);