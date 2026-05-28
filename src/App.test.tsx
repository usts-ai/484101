import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre du dashboard', () => {
  render(<App />);
  expect(screen.getAllByText(/QualiBois/i).length).toBeGreaterThan(0);
});
