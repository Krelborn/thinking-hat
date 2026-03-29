import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("renders the heading", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Web Project Starter" })).toBeInTheDocument();
  });

  it("renders the Get Started button", () => {
    render(<App />);
    expect(screen.getByRole("button", { name: "Get Started" })).toBeInTheDocument();
  });

  it("renders the Learn More button", () => {
    render(<App />);
    expect(screen.getByRole("button", { name: "Learn More" })).toBeInTheDocument();
  });

  it("shows an alert when Get Started is clicked", async () => {
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Get Started" }));
    expect(alertSpy).toHaveBeenCalledWith("clicked");
    alertSpy.mockRestore();
  });
});
