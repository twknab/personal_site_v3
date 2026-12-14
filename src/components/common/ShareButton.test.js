import React from "react";
import { act, render, fireEvent } from "@testing-library/react";
import ShareButton from "./ShareButton";

const button = () => document.querySelector("button.share-btn");

afterEach(() => {
  delete navigator.share;
  delete navigator.clipboard;
});

describe("ShareButton", () => {
  it("opens the system share sheet with the app's page, not the download", async () => {
    navigator.share = jest.fn().mockResolvedValue();
    render(<ShareButton slug="radian" name="Radian" tagline="A browser" />);
    await act(async () => fireEvent.click(button()));
    expect(navigator.share).toHaveBeenCalledWith({
      title: "Radian",
      text: "Radian: A browser",
      url: "https://timknab.dev/get/radian",
    });
  });

  it("copies the link where there is no share sheet, and says so", async () => {
    navigator.clipboard = { writeText: jest.fn().mockResolvedValue() };
    render(<ShareButton slug="kingsroad" name="Kingsroad" tagline="A game" />);
    await act(async () => fireEvent.click(button()));
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      "https://timknab.dev/get/kingsroad",
    );
    expect(button().textContent).toMatch(/link copied/i);
  });

  it("does nothing more when the share sheet is dismissed", async () => {
    const abort = Object.assign(new Error("closed"), { name: "AbortError" });
    navigator.share = jest.fn().mockRejectedValue(abort);
    navigator.clipboard = { writeText: jest.fn() };
    render(<ShareButton slug="radian" name="Radian" tagline="A browser" />);
    await act(async () => fireEvent.click(button()));
    expect(navigator.clipboard.writeText).not.toHaveBeenCalled();
  });
});
