import { createRoot } from 'react-dom/client';
import App from '../components/app.component.jsx';

const bootstrapReact = () => {
  const container = document.getElementById('insertReactHere');
  const root = createRoot(container);
  root.render(<App/>);
  };

window.addEventListener('DOMContentLoaded', bootstrapReact);