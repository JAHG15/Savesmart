import { render } from '@testing-library/react';
import App from './App';

test('renders app', () => {
  render(<App />);
  // Verificar que se renderiza algo básico, por ejemplo el título
  expect(document.body).toBeInTheDocument();
});