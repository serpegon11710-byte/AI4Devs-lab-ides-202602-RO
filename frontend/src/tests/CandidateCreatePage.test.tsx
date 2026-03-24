import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CandidateCreatePage from '../pages/CandidateCreatePage';
import {
  createCandidateWithOptionalCv,
  fetchUploadLimits,
} from '../services/candidateService';

jest.mock('../services/candidateService', () => ({
  createCandidateWithOptionalCv: jest.fn(),
  fetchUploadLimits: jest.fn(),
}));

const mockedCreateCandidateWithOptionalCv =
  createCandidateWithOptionalCv as jest.MockedFunction<
    typeof createCandidateWithOptionalCv
  >;

const mockedFetchUploadLimits = fetchUploadLimits as jest.MockedFunction<
  typeof fetchUploadLimits
>;

const MOCK_UPLOAD_LIMITS = {
  maxCvFileBytes: 10 * 1024 * 1024,
  maxCvFileLabel: '10 MB',
};

const fillRequiredFields = () => {
  fireEvent.change(screen.getByLabelText(/first name/i), {
    target: { name: 'firstName', value: 'John' },
  });
  fireEvent.change(screen.getByLabelText(/last name/i), {
    target: { name: 'lastName', value: 'Smith' },
  });
  fireEvent.change(screen.getByLabelText(/email/i), {
    target: { name: 'email', value: 'john@smith.com' },
  });
  fireEvent.change(screen.getByLabelText(/phone/i), {
    target: { name: 'phone', value: '+1 111 111' },
  });
};

describe('CandidateCreatePage', () => {
  beforeEach(() => {
    mockedCreateCandidateWithOptionalCv.mockReset();
    mockedFetchUploadLimits.mockResolvedValue(MOCK_UPLOAD_LIMITS);
  });

  it('shows client-side validation errors before submit', async () => {
    render(
      <MemoryRouter>
        <CandidateCreatePage />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /create candidate/i }));

    expect(await screen.findByText(/first name is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/last name is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/phone is required/i)).toBeInTheDocument();
  });

  it('shows success flow actions after submit', async () => {
    mockedCreateCandidateWithOptionalCv.mockResolvedValue({
      ok: true,
      candidateId: 'candidate-123',
    });

    render(
      <MemoryRouter>
        <CandidateCreatePage />
      </MemoryRouter>
    );

    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /create candidate/i }));

    expect(
      await screen.findByText(/candidate created successfully/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /add another/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /view candidate/i })
    ).toBeInTheDocument();
  });

  it('shows server or network error when service fails', async () => {
    mockedCreateCandidateWithOptionalCv.mockResolvedValue({
      ok: false,
      error: {
        type: 'network',
        message: 'Network error. Please check your connection and try again.',
      },
    });

    render(
      <MemoryRouter>
        <CandidateCreatePage />
      </MemoryRouter>
    );

    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: /create candidate/i }));

    await waitFor(() => {
      expect(screen.getByTestId('candidate-global-error')).toBeInTheDocument();
    });

    expect(
      screen.getByText(/network error\. please check your connection and try again\./i)
    ).toBeInTheDocument();
  });
});
