import React, { useEffect, useMemo, useState } from 'react';
import { Button, Container } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { CandidateForm } from '../components/candidates/CandidateForm';
import {
  createCandidateWithOptionalCv,
  fetchUploadLimits,
} from '../services/candidateService';
import {
  CandidateCreateInput,
  CandidateUploadLimits,
  CandidateValidationErrors,
  EMPTY_CANDIDATE_FORM,
} from '../types/candidate';
import {
  hasValidationErrors,
  validateCandidateInput,
} from '../validation/candidateValidation';

const SUCCESS_MESSAGE = 'Candidate created successfully.';

const CandidateCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [formValues, setFormValues] =
    useState<CandidateCreateInput>(EMPTY_CANDIDATE_FORM);
  const [fieldErrors, setFieldErrors] = useState<CandidateValidationErrors>({});
  const [globalError, setGlobalError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [createdCandidateId, setCreatedCandidateId] = useState<string | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadLimits, setUploadLimits] = useState<CandidateUploadLimits | null>(
    null
  );
  const [uploadLimitsFailed, setUploadLimitsFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchUploadLimits()
      .then((limits) => {
        if (!cancelled) {
          setUploadLimits(limits);
          setUploadLimitsFailed(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUploadLimitsFailed(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const canViewCandidate = useMemo(
    () => Boolean(createdCandidateId),
    [createdCandidateId]
  );

  const handleSubmit = async (values: CandidateCreateInput) => {
    setFormValues(values);
    setGlobalError('');
    setSuccessMessage('');

    const clientValidation = validateCandidateInput(values, {
      maxCvFileBytes: uploadLimits?.maxCvFileBytes,
      maxCvFileLabel: uploadLimits?.maxCvFileLabel,
    });
    if (hasValidationErrors(clientValidation)) {
      setFieldErrors(clientValidation);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    const response = await createCandidateWithOptionalCv(values);
    setIsSubmitting(false);

    if (!response.ok) {
      setGlobalError(response.error.message);
      if (response.error.fieldErrors) {
        setFieldErrors(response.error.fieldErrors);
      }
      return;
    }

    setCreatedCandidateId(response.candidateId);
    setSuccessMessage(SUCCESS_MESSAGE);
    setFieldErrors({});
  };

  const handleAddAnother = () => {
    setFormValues(EMPTY_CANDIDATE_FORM);
    setFieldErrors({});
    setGlobalError('');
    setSuccessMessage('');
    setCreatedCandidateId(null);
  };

  const handleViewCandidate = () => {
    if (!createdCandidateId) {
      return;
    }

    navigate(`/candidates/${createdCandidateId}`);
  };

  return (
    <Container className="py-4">
      <header className="mb-4">
        <h1>Add candidate</h1>
        <p className="text-muted mb-2">
          Complete the form to create a new candidate profile.
        </p>
        <Link to="/">Back to dashboard</Link>
      </header>

      <CandidateForm
        initialValues={formValues}
        fieldErrors={fieldErrors}
        globalError={globalError}
        successMessage={successMessage}
        submitting={isSubmitting}
        uploadLimits={uploadLimits}
        uploadLimitsFailed={uploadLimitsFailed}
        onSubmit={handleSubmit}
      />

      {successMessage ? (
        <div className="d-flex gap-2 mt-3">
          <Button
            variant="outline-primary"
            onClick={handleAddAnother}
            data-testid="add-another-button"
          >
            Add another
          </Button>
          <Button
            onClick={handleViewCandidate}
            disabled={!canViewCandidate}
            data-testid="view-candidate-button"
          >
            View candidate
          </Button>
        </div>
      ) : null}
    </Container>
  );
};

export default CandidateCreatePage;
