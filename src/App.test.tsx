import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Fripera brand', () => {
  render(<App />);
  const brands = screen.getAllByText(/Fripera/i);
  expect(brands.length).toBeGreaterThan(0);
});
