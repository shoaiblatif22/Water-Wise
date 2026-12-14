import { beforeEach, describe, expect, setSystemTime, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import BathingWaterPage, { generateMetadata } from "@/app/bathing-waters/[id]/page";
import { jsonResponse, mockApi, mockFetch } from "../../../fetch";
import {
  afterSpittalExpiry,
  bathingWaters,
  beforeSpittalExpiry,
  brighton,
  samComment,
  seahouses,
  spittal,
} from "../../../fixtures";
import { markerCount, waitUntil } from "../../../wait";

const props = (id: string) => ({ params: Promise.resolve({ id }), searchParams: Promise.resolve({}) });

/** Renders the page and waits for its map and comments to finish loading. */
async function renderPage(id: string) {
  const result = render(await BathingWaterPage(props(id)));
  await waitUntil(
    () => markerCount(result.container) === 1 && !result.container.querySelector('[aria-label="Loading comments"]'),
    "the map and comments to load",
  );
  return result;
}

describe("BathingWaterPage", () => {
  beforeEach(() => {
    setSystemTime(beforeSpittalExpiry);
  });

  test("shows the bathing water's rating, forecast and location", async () => {
    mockApi({ bathingWaters });
    const { container } = await renderPage(spittal.eubwidNotation);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Spittal");
    expect(screen.getByText("Excellent water quality")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Water quality rating" })).toHaveTextContent(
      "The highest, cleanest class of water quality.",
    );
    expect(screen.getByRole("region", { name: "Pollution risk forecast" })).toHaveTextContent("Normal pollution risk");
    expect(screen.getByRole("region", { name: "Pollution risk forecast" })).toHaveTextContent(
      "Forecast valid until Saturday 22 June 2024 at 08:29",
    );
    expect(screen.getByText("Saturday 22 June 2024 at 08:29")).toHaveAttribute("dateTime", spittal.latestRiskPredictionExpiresAt!);
    expect(container.querySelector('.leaflet-marker-icon[title="Spittal"]')).not.toBeNull();
  });

  test("says when the latest forecast has expired, rather than showing it", async () => {
    setSystemTime(afterSpittalExpiry);
    mockApi({ bathingWaters });
    await renderPage(spittal.eubwidNotation);

    const forecast = screen.getByRole("region", { name: "Pollution risk forecast" });
    expect(forecast).toHaveTextContent("No risk forecast");
    expect(forecast).toHaveTextContent("Last forecast ended Saturday 22 June 2024 at 08:29");
    expect(screen.queryByText("Normal pollution risk")).toBeNull();
    expect(screen.queryByText(/Forecast valid until/)).toBeNull();
  });

  test("links to directions and the Environment Agency's profile", async () => {
    mockApi({ bathingWaters });
    await renderPage(spittal.eubwidNotation);

    expect(screen.getByRole("link", { name: "Directions" })).toHaveAttribute(
      "href",
      "https://www.google.com/maps/dir/?api=1&destination=55.7568,-1.9888",
    );
    expect(screen.getByRole("link", { name: "Environment Agency profile" })).toHaveAttribute(
      "href",
      "https://environment.data.gov.uk/bwq/profiles/profile.html?site=ukc2102-03600",
    );
    expect(screen.getByRole("link", { name: "Back to the map" })).toHaveAttribute("href", "/");
  });

  test("warns about increased pollution risk, and leaves out a missing expiry time", async () => {
    mockApi({ bathingWaters });
    await renderPage(brighton.eubwidNotation);

    expect(screen.getByRole("region", { name: "Pollution risk forecast" })).toHaveTextContent("Increased pollution risk");
    expect(screen.queryByText(/Forecast valid until/)).toBeNull();
  });

  test("handles a site that isn't rated or forecast yet", async () => {
    mockApi({ bathingWaters });
    await renderPage(seahouses.eubwidNotation);

    expect(screen.getByText("Not yet rated")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Pollution risk forecast" })).toHaveTextContent("No risk forecast");
  });

  test("shows the comments for the bathing water", async () => {
    mockApi({ bathingWaters, comments: { [spittal.eubwidNotation]: [samComment] } });
    await renderPage(spittal.eubwidNotation);

    expect(screen.getByRole("region", { name: "Comments" })).toBeInTheDocument();
    expect(screen.getByText("Freezing but lovely")).toBeInTheDocument();
  });

  test("is not found when the API doesn't know the id", async () => {
    mockApi({ bathingWaters });

    await expect(BathingWaterPage(props("nowhere"))).rejects.toMatchObject({
      digest: expect.stringContaining("404"),
    });
  });

  test("fails, for the error page to handle, when the API is down", async () => {
    mockFetch(() => jsonResponse({}, 503));

    await expect(BathingWaterPage(props(spittal.eubwidNotation))).rejects.toThrow("failed with status 503");
  });
});

describe("generateMetadata", () => {
  test("titles the page with the bathing water's name", async () => {
    mockApi({ bathingWaters });

    const metadata = await generateMetadata(props(spittal.eubwidNotation));

    expect(metadata.title).toBe("Spittal");
    expect(metadata.description).toContain("Spittal");
  });

  test("says when the bathing water isn't found", async () => {
    mockApi({ bathingWaters });

    expect((await generateMetadata(props("nowhere"))).title).toBe("Bathing water not found");
  });

  test("doesn't fail when the API is down", async () => {
    mockFetch(() => jsonResponse({}, 503));

    expect((await generateMetadata(props(spittal.eubwidNotation))).title).toBe("Bathing water not found");
  });
});
