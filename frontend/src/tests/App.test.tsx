import React from 'react';
import { render, screen } from '@testing-library/react';
jest.mock('../services/candidateService', () => ({
  createCandidateWithOptionalCv: jest.fn(),
}));
import App from '../App';

test('renders dashboard with add candidate action', () => {
  render(<App />);
  expect(
    screen.getByRole('heading', { name: /recruiter dashboard/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /add candidate/i })
  ).toBeInTheDocument();
});
