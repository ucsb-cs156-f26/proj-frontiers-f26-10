import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import CATMETabComponent from "main/components/TabComponent/CATMETabComponent";

describe("CATMETabComponent tests", () => {
  test("renders the roster download card and the audit card", () => {
    render(<CATMETabComponent testIdPrefix="TestPrefix" courseId={7} />);

    const tab = screen.getByTestId("TestPrefix-catme-tab-component");
    expect(tab).toHaveTextContent("Download CSV Roster in CATME format");
    expect(tab).toHaveTextContent("Audit CATME Teammaker CSV Download");

    // download card comes first, then the audit card
    expect(tab.children[0]).toHaveAttribute(
      "data-testid",
      "catme-roster-download-card",
    );
    expect(tab.children[1]).toHaveAttribute("data-testid", "catme-audit-card");
  });
});
