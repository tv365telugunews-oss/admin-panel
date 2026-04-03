import { render, screen } from '@testing-library/react';
import App from './App';

test('renders routed dashboard heading', () => {
  render(<App />);
  const headingElement = screen.getByRole('heading', {
    name: /track orders, inventory, and customer activity from one admin flow/i,
  });
  expect(headingElement).toBeInTheDocument();
});
