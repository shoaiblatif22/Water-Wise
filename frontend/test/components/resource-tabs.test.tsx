import { describe, expect, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RESOURCES } from "@/lib/resources";
import { ResourceTabs } from "@/components/resource-tabs";

describe("ResourceTabs", () => {
  test("starts on the articles", () => {
    render(<ResourceTabs resources={RESOURCES} />);

    expect(screen.getByRole("tab", { name: "Articles" })).toHaveAttribute("aria-selected", "true");
    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getAllByRole("article")).toHaveLength(5);
    expect(within(panel).getByRole("link", { name: /Open Water Swimming Guide/ })).toHaveAttribute(
      "href",
      "https://rnli.org/safety/choose-your-activity/open-water-swimming",
    );
  });

  test.each([
    ["Podcasts", 3, "The Science Behind Cold & Hot Exposure"],
    ["Talks", 1, "Cold Shower Therapy, by Joel Runyon"],
  ])("switches to %s", async (tab, count, title) => {
    render(<ResourceTabs resources={RESOURCES} />);

    await userEvent.click(screen.getByRole("tab", { name: tab }));

    const panel = screen.getByRole("tabpanel");
    expect(within(panel).getAllByRole("article")).toHaveLength(count);
    expect(within(panel).getByRole("heading", { name: new RegExp(title) })).toBeInTheDocument();
  });

  test("opens resources in a new tab, and says so", () => {
    render(<ResourceTabs resources={RESOURCES} />);

    for (const link of within(screen.getByRole("tabpanel")).getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      expect(link).toHaveTextContent("(opens in a new tab)");
    }
  });
});
