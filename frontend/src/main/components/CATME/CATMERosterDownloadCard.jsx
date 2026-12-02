import React from "react";
import { Button, Card } from "react-bootstrap";

export default function CATMERosterDownloadCard({ courseId }) {
  const handleDownload = () => {
    window.open(`/api/csv/catme?courseId=${courseId}`, "_blank");
  };

  return (
    <Card className="mb-3" data-testid="catme-roster-download-card">
      <Card.Body>
        <Card.Title>Download Roster for CATME</Card.Title>
        <Card.Text>
          Download the course roster as a CSV file in the format that CATME
          expects when importing students.
        </Card.Text>
        <Button
          variant="primary"
          onClick={handleDownload}
          data-testid="catme-roster-download-button"
        >
          Download CSV Roster in CATME format
        </Button>
      </Card.Body>
    </Card>
  );
}
