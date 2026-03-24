import React, { useEffect, useState } from 'react';
import { Alert, Button, Col, Form, Row } from 'react-bootstrap';
import {
  CandidateCreateInput,
  CandidateUploadLimits,
  CandidateValidationErrors,
  EMPTY_CANDIDATE_FORM,
} from '../../types/candidate';

type CandidateFormProps = {
  initialValues?: CandidateCreateInput;
  fieldErrors: CandidateValidationErrors;
  globalError: string;
  successMessage: string;
  submitting: boolean;
  /** From GET /config/upload; null while loading or if the request failed */
  uploadLimits: CandidateUploadLimits | null;
  uploadLimitsFailed: boolean;
  onSubmit: (values: CandidateCreateInput) => void;
};

export const CandidateForm: React.FC<CandidateFormProps> = ({
  initialValues = EMPTY_CANDIDATE_FORM,
  fieldErrors,
  globalError,
  successMessage,
  submitting,
  uploadLimits,
  uploadLimitsFailed,
  onSubmit,
}) => {
  const [formValues, setFormValues] =
    useState<CandidateCreateInput>(initialValues);

  useEffect(() => {
    setFormValues(initialValues);
  }, [initialValues]);

  const handleTextChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setFormValues((previous) => ({
      ...previous,
      cvFile: file,
    }));
  };

  const submitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(formValues);
  };

  return (
    <Form noValidate onSubmit={submitForm} data-testid="candidate-form">
      {globalError ? (
        <Alert variant="danger" data-testid="candidate-global-error">
          {globalError}
        </Alert>
      ) : null}

      {successMessage ? (
        <Alert variant="success" data-testid="candidate-success-message">
          {successMessage}
        </Alert>
      ) : null}

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="firstName">
            <Form.Label>First name *</Form.Label>
            <Form.Control
              type="text"
              name="firstName"
              value={formValues.firstName}
              onChange={handleTextChange}
              maxLength={100}
              isInvalid={Boolean(fieldErrors.firstName)}
              aria-describedby="firstName-error"
            />
            <Form.Control.Feedback type="invalid" id="firstName-error">
              {fieldErrors.firstName}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3" controlId="lastName">
            <Form.Label>Last name *</Form.Label>
            <Form.Control
              type="text"
              name="lastName"
              value={formValues.lastName}
              onChange={handleTextChange}
              maxLength={100}
              isInvalid={Boolean(fieldErrors.lastName)}
              aria-describedby="lastName-error"
            />
            <Form.Control.Feedback type="invalid" id="lastName-error">
              {fieldErrors.lastName}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Form.Group className="mb-3" controlId="email">
            <Form.Label>Email *</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleTextChange}
              maxLength={254}
              isInvalid={Boolean(fieldErrors.email)}
              aria-describedby="email-error"
            />
            <Form.Control.Feedback type="invalid" id="email-error">
              {fieldErrors.email}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group className="mb-3" controlId="phone">
            <Form.Label>Phone *</Form.Label>
            <Form.Control
              type="text"
              name="phone"
              value={formValues.phone}
              onChange={handleTextChange}
              maxLength={30}
              isInvalid={Boolean(fieldErrors.phone)}
              aria-describedby="phone-error"
            />
            <Form.Control.Feedback type="invalid" id="phone-error">
              {fieldErrors.phone}
            </Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mb-3" controlId="address">
        <Form.Label>Address</Form.Label>
        <Form.Control
          as="textarea"
          rows={2}
          name="address"
          value={formValues.address}
          onChange={handleTextChange}
          maxLength={500}
          isInvalid={Boolean(fieldErrors.address)}
          aria-describedby="address-error"
        />
        <Form.Control.Feedback type="invalid" id="address-error">
          {fieldErrors.address}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="education">
        <Form.Label>Education</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="education"
          value={formValues.education}
          onChange={handleTextChange}
          maxLength={2000}
          isInvalid={Boolean(fieldErrors.education)}
          aria-describedby="education-error"
        />
        <Form.Control.Feedback type="invalid" id="education-error">
          {fieldErrors.education}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3" controlId="workExperience">
        <Form.Label>Work experience</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          name="workExperience"
          value={formValues.workExperience}
          onChange={handleTextChange}
          maxLength={4000}
          isInvalid={Boolean(fieldErrors.workExperience)}
          aria-describedby="workExperience-error"
        />
        <Form.Control.Feedback type="invalid" id="workExperience-error">
          {fieldErrors.workExperience}
        </Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-4" controlId="cvFile">
        <Form.Label>CV file (optional)</Form.Label>
        <Form.Control
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          isInvalid={Boolean(fieldErrors.cvFile)}
          aria-describedby="cvFile-hint cvFile-error"
          data-testid="cv-file-input"
        />
        {uploadLimits ? (
          <Form.Text className="text-muted" id="cvFile-hint" data-testid="cv-file-hint">
            PDF or DOCX only. Maximum file size: {uploadLimits.maxCvFileLabel}.
          </Form.Text>
        ) : uploadLimitsFailed ? (
          <Form.Text className="text-warning" id="cvFile-hint" data-testid="cv-file-hint">
            Could not load size limits from the server. You can still attach a CV; the
            server will reject files that are too large.
          </Form.Text>
        ) : (
          <Form.Text className="text-muted" id="cvFile-hint" data-testid="cv-file-hint">
            Loading upload limits…
          </Form.Text>
        )}
        <Form.Control.Feedback type="invalid" id="cvFile-error">
          {fieldErrors.cvFile}
        </Form.Control.Feedback>
      </Form.Group>

      <Button type="submit" disabled={submitting} data-testid="submit-button">
        {submitting ? 'Creating candidate...' : 'Create candidate'}
      </Button>
    </Form>
  );
};
