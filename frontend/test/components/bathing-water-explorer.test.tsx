import { describe, expect, mock, setSystemTime, spyOn, test } from "bun:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { BathingWaterExplorer } from "@/components/bathing-water-explorer";
import { jsonResponse, mockApi, mockFetch } from "../fetch";
import { afterSpittalExpiry, apiBathingWater, bathingWaters, beforeSpittalExpiry, brighton, spittal } from "../fixtures";
import { markerCount, waitUntil } from "../wait";

const markerTitles = (container: HTMLElement) =>
  [...container.querySelectorAll(".leaflet-marker-icon")].map((marker) => marker.getAttribute("title"));

const stat = (label: string) => within(screen.getByText(label).parentElement!).getByRole("definition").textContent;

describe("BathingWaterExplorer", () => {
  test("loads the bathing waters through the proxy and shows them on the map", async () => {
    const fetch = mockApi({ bathingWaters });
    const { container } = render(<BathingWaterExplorer />);

    expect(screen.getByRole("status")).toHaveTextContent("Loading bathing waters…");
    expect(screen.getByRole("combobox", { name: "Search bathing waters" })).toBeDisabled();

    await waitUntil(() => markerCount(container) === 3, "the markers");
    expect(fetch.mock.calls[0][0]).toBe("/api/v1/bathing-water");
    expect(screen.getByRole("combobox", { name: "Search bathing waters" })).toBeEnabled();
  });

  test("sums up how many sites there are, how many are excellent and how many are at risk", async () => {
    mockApi({ bathingWaters });
    render(<BathingWaterExplorer />);

    await screen.findByText("Bathing waters");
    expect(stat("Bathing waters")).toBe("3");
    expect(stat("Rated excellent")).toBe("1");
    expect(stat("Increased pollution risk")).toBe("1");
    expect(screen.getByRole("checkbox", { name: "Unclassified (1)" })).toBeChecked();
  });

  test("filters the map by rating", async () => {
    mockApi({ bathingWaters });
    const { container } = render(<BathingWaterExplorer />);
    await waitUntil(() => markerCount(container) === 3, "the markers");

    await userEvent.click(screen.getByRole("checkbox", { name: "Excellent (1)" }));
    await userEvent.click(screen.getByRole("checkbox", { name: "Unclassified (1)" }));

    expect(markerTitles(container)).toEqual(["Brighton Central"]);
  });

  test.each([
    [beforeSpittalExpiry, "2"],
    [afterSpittalExpiry, "1"],
  ])("counts only forecasts that were current when the data arrived (at %s)", async (now, atRisk) => {
    setSystemTime(now);
    const expiringRisk = { ...spittal, eubwidNotation: "ukc2102-99999", name: "Expiring Bay", latestRiskPredictionLevel: "increased" };
    mockApi({ bathingWaters: [brighton, expiringRisk] });
    render(<BathingWaterExplorer />);

    await screen.findByText("Increased pollution risk");
    expect(stat("Increased pollution risk")).toBe(atRisk);
  });

  test("offers a retry when the bathing waters can't be loaded", async () => {
    const consoleError = spyOn(console, "error").mockImplementation(() => {});
    let fail = true;
    mockFetch(() => (fail ? jsonResponse({}, 502) : jsonResponse(bathingWaters.map(apiBathingWater))));
    const { container } = render(<BathingWaterExplorer />);

    expect(await screen.findByRole("alert")).toHaveTextContent("We couldn't load the bathing waters");
    expect(consoleError).toHaveBeenCalled();

    fail = false;
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));

    await waitUntil(() => markerCount(container) === 3, "the markers");
    expect(screen.queryByRole("alert")).toBeNull();
    consoleError.mockRestore();
  });

  test("ignores a response that arrives after it has gone", async () => {
    let respond: (response: Response) => void = () => {};
    mockFetch(() => new Promise<Response>((resolve) => (respond = resolve)));
    const consoleError = spyOn(console, "error").mockImplementation(mock());
    const { unmount } = render(<BathingWaterExplorer />);

    unmount();
    respond(jsonResponse(bathingWaters.map(apiBathingWater)));
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });

  test("ignores a failure that arrives after it has gone", async () => {
    let respond: (response: Response) => void = () => {};
    mockFetch(() => new Promise<Response>((resolve) => (respond = resolve)));
    const consoleError = spyOn(console, "error").mockImplementation(mock());
    const { unmount } = render(<BathingWaterExplorer />);

    unmount();
    respond(jsonResponse({}, 500));
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
  });
});
