import { expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import { SiteFooter } from "@/components/site-footer";

test("credits the Environment Agency data, its licence and the map data", () => {
  render(<SiteFooter />);

  expect(screen.getByRole("link", { name: "Environment Agency's Bathing Water Quality API" })).toHaveAttribute(
    "href",
    "https://environment.data.gov.uk/bwq/",
  );
  expect(screen.getByRole("link", { name: "Open Government Licence v3.0" })).toHaveAttribute(
    "href",
    "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
  );
  expect(screen.getByRole("link", { name: "OpenStreetMap" })).toBeInTheDocument();
});
