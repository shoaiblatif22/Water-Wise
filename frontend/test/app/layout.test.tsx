import { expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import RootLayout, { metadata } from "@/app/layout";

type Element = ReactElement<{ lang?: string; className?: string; children?: ReactNode }>;

test("sets the language and font on the document", () => {
  const html = RootLayout({ children: null, params: Promise.resolve({}) }) as Element;

  expect(html.type).toBe("html");
  expect(html.props.lang).toBe("en-GB");
  expect(html.props.className).toContain("font-geist-sans");
});

test("wraps every page in the header, main content and footer", () => {
  const html = RootLayout({ children: <p>Page content</p>, params: Promise.resolve({}) }) as Element;
  const body = html.props.children as Element;
  render(<>{body.props.children}</>);

  expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
  expect(screen.getByRole("banner")).toBeInTheDocument();
  expect(screen.getByRole("main")).toHaveTextContent("Page content");
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
});

test("titles pages '<page> · Wild Waters'", () => {
  expect(metadata.title).toMatchObject({ template: "%s · Wild Waters" });
  expect(metadata.description).toContain("bathing waters across England");
});
