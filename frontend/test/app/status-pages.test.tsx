import { describe, expect, mock, spyOn, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BathingWaterNotFound from "@/app/bathing-waters/[id]/not-found";
import Loading from "@/app/bathing-waters/[id]/loading";
import ErrorPage from "@/app/error";
import NotFound from "@/app/not-found";

describe("status pages", () => {
  test("the bathing water page shows a skeleton while it loads", () => {
    render(<Loading />);
    expect(screen.getByRole("status", { name: "Loading bathing water" })).toBeInTheDocument();
  });

  test("an unknown page links back to the map", () => {
    render(<NotFound />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We couldn't find that page");
    expect(screen.getByRole("link", { name: "Back to the map" })).toHaveAttribute("href", "/");
  });

  test("an unknown bathing water links back to the map", () => {
    render(<BathingWaterNotFound />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We couldn't find that bathing water");
    expect(screen.getByRole("link", { name: "Find another on the map" })).toHaveAttribute("href", "/");
  });

  test("an error logs the problem and lets you try again", async () => {
    const consoleError = spyOn(console, "error").mockImplementation(() => {});
    const error = new Error("API down");
    const retry = mock();
    render(<ErrorPage error={error} retry={retry} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("We couldn't load this page");
    expect(consoleError).toHaveBeenCalledWith(error);

    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(retry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link", { name: "Back to the map" })).toHaveAttribute("href", "/");
    consoleError.mockRestore();
  });
});
