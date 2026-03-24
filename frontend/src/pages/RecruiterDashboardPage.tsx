import React from 'react';
import { Button, Card, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const RecruiterDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container className="py-5">
      <h1 className="mb-4">Recruiter dashboard</h1>
      <Card>
        <Card.Body>
          <Card.Title>Candidate intake</Card.Title>
          <Card.Text>
            Create and submit a candidate profile to start the hiring workflow.
          </Card.Text>
          <Button onClick={() => navigate('/candidates/new')}>
            Add Candidate
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default RecruiterDashboardPage;
