import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { toast } from "sonner";
import Services from "@/pages/Services";

vi.mock("sonner", () => ({ toast: { error: vi.fn(), success: vi.fn() } }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

function openForm() {
  render(<MemoryRouter><Services /></MemoryRouter>);
  return screen.getByRole("form", { name: "Contact form" });
}

describe("Services contact form", () => {
  it("requires the original name, email, organization and message fields", () => {
    const form = openForm();
    for (const label of ["Full Name *", "Email *", "Organization / Entity *", "Message / Project Description *"]) {
      expect(screen.getByLabelText(label)).toBeRequired();
    }
    fireEvent.change(screen.getByLabelText("Full Name *"), { target: { value: "   " } });
    fireEvent.submit(form);
    expect(toast.error).toHaveBeenCalledWith("Please fill in all required fields.");
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("does not send, clear or claim delivery while the backend is deferred", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const form = openForm();
    for (const [label, value] of [
      ["Full Name *", "Test Person"], ["Email *", "test@example.com"],
      ["Organization / Entity *", "Test Organization"], ["Message / Project Description *", "Test inquiry"],
    ]) fireEvent.change(screen.getByLabelText(label), { target: { value } });
    fireEvent.submit(form);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(toast.success).not.toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith("Message not sent: contact delivery is not connected yet. Please email hello@dablstudio.com.");
    expect(screen.getByLabelText("Message / Project Description *")).toHaveValue("Test inquiry");
  });
});