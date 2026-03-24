import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { CandidateForm } from '../components/candidates/CandidateForm';
import { EMPTY_CANDIDATE_FORM } from '../types/candidate';

describe('CandidateForm', () => {
  it('renders all specified labels', () => {
    render(
      <CandidateForm
        fieldErrors={{}}
        globalError=""
        successMessage=""
        submitting={false}
        onSubmit={jest.fn()}
      />
    );

    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/education/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/work experience/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cv file/i)).toBeInTheDocument();
  });

  it('submits filled values', () => {
    const onSubmit = jest.fn();
    render(
      <CandidateForm
        initialValues={EMPTY_CANDIDATE_FORM}
        fieldErrors={{}}
        globalError=""
        successMessage=""
        submitting={false}
        onSubmit={onSubmit}
      />
    );

    fireEvent.change(screen.getByLabelText(/first name/i), {
      target: { name: 'firstName', value: 'Jane' },
    });
    fireEvent.change(screen.getByLabelText(/last name/i), {
      target: { name: 'lastName', value: 'Doe' },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { name: 'email', value: 'jane@doe.com' },
    });
    fireEvent.change(screen.getByLabelText(/phone/i), {
      target: { name: 'phone', value: '+1 555 555' },
    });

    fireEvent.submit(screen.getByTestId('candidate-form'));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'Jane',
        lastName: 'Doe',
        email: 'jane@doe.com',
        phone: '+1 555 555',
      })
    );
  });
});
