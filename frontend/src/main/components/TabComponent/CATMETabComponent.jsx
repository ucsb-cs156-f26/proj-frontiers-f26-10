import React from "react";
import CATMEAuditCard from "main/components/CATME/CATMEAuditCard";
import CATMERosterDownloadCard from "main/components/CATME/CATMERosterDownloadCard";

export default function CATMETabComponent({ testIdPrefix, courseId }) {
  return (
    <div data-testid={`${testIdPrefix}-catme-tab-component`}>
      <CATMERosterDownloadCard courseId={courseId} />
      <CATMEAuditCard courseId={courseId} />
    </div>
  );
}
