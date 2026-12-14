import { describe, expect, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SiteHeader } from "@/components/site-header";
import { navigation } from "../navigation";

const mainNav = () => screen.getByRole("navigation", { name: "Main" });

describe("SiteHeader", () => {
  test("links to the home page and every section", () => {
    render(<SiteHeader />);

    expect(within(mainNav()).getByRole("link", { name: "Wild Waters" })).toHaveAttribute("href", "/");
    expect(within(mainNav()).getByRole("link", { name: "Bathing waters" })).toHaveAttribute("href", "/");
    expect(within(mainNav()).getByRole("link", { name: "Resources" })).toHaveAttribute("href", "/resources");
  });

  test.each([
    ["/", "Bathing waters"],
    ["/bathing-waters/ukc2102-03600", "Bathing waters"],
    ["/resources", "Resources"],
  ])("marks the current section on %s", (pathname, current) => {
    navigation.pathname = pathname;
    render(<SiteHeader />);

    const links = within(mainNav()).getAllByRole("link").filter((link) => link.hasAttribute("aria-current"));
    expect(links.map((link) => link.textContent)).toEqual([current]);
    expect(links[0]).toHaveAttribute("aria-current", "page");
  });

  test("opens and closes the mobile menu", async () => {
    navigation.pathname = "/resources";
    const user = userEvent.setup();
    render(<SiteHeader />);

    const toggle = screen.getByRole("button", { name: "Toggle main menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const mobileLinks = screen.getAllByRole("link", { name: "Resources" });
    expect(mobileLinks).toHaveLength(2);
    expect(mobileLinks[1]).toHaveAttribute("aria-current", "page");

    // Choosing a link closes the menu
    await user.click(mobileLinks[1]);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("link", { name: "Resources" })).toHaveLength(1);
  });
});
