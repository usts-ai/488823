import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders QuestEdu brand', () => {
  render(<App />);
  const brands = screen.getAllByText(/QuestEdu/i);
  expect(brands.length).toBeGreaterThan(0);
});
