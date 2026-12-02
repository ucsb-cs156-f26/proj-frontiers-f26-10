import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CATMERosterDownloadCard from "main/components/CATME/CATMERosterDownloadCard";

describe("CATMERosterDownloadCard", () => {
  let originalOpen;

  beforeEach(() => {
    originalOpen = window.open;
    window.open = vi.fn();
  });

  afterEach(() => {
    window.open = originalOpen;
  });

  it("renders the title, explanation, and button", () => {
    render(<CATMERosterDownloadCard courseId={7} />);

    expect(screen.getByTestId("catme-roster-download-card")).toHaveClass(
      "mb-3",
    );
    expect(screen.getByText("Download Roster for CATME")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Download the course roster as a CSV file in the format that CATME expects when importing students.",
      ),
    ).toBeInTheDocument();

    const button = screen.getByTestId("catme-roster-download-button");
    expect(button).toHaveTextContent("Download CSV Roster in CATME format");
    expect(button).toHaveClass("btn-primary");
  });

  it("opens the CATME CSV endpoint for the course when clicked", () => {
    render(<CATMERosterDownloadCard courseId={7} />);

    expect(window.open).not.toHaveBeenCalled();
    fireEvent.click(screen.getByTestId("catme-roster-download-button"));

    expect(window.open).toHaveBeenCalledTimes(1);
    expect(window.open).toHaveBeenCalledWith(
      "/api/csv/catme?courseId=7",
      "_blank",
    );
  });
});
