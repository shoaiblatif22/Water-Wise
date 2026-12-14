import { describe, expect, test } from "bun:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { BathingWater } from "@/lib/types";
import { BathingWaterSearch } from "@/components/bathing-water-search";
import { bathingWaters, spittal } from "../fixtures";
import { navigation } from "../navigation";

const searchBox = () => screen.getByRole("combobox", { name: "Search bathing waters" });

describe("BathingWaterSearch", () => {
  test("suggests bathing waters whose name matches, ignoring case", async () => {
    const user = userEvent.setup();
    render(<BathingWaterSearch bathingWaters={bathingWaters} />);

    await user.type(searchBox(), "SEA");

    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Seahouses North"]);
  });

  test("shows at most eight suggestions", async () => {
    const many: BathingWater[] = Array.from({ length: 12 }, (_, i) => ({ ...spittal, eubwidNotation: `id-${i}`, name: `Bay ${i}` }));
    const user = userEvent.setup();
    render(<BathingWaterSearch bathingWaters={many} />);

    await user.type(searchBox(), "bay");

    expect(screen.getAllByRole("option")).toHaveLength(8);
  });

  test("says when nothing matches", async () => {
    const user = userEvent.setup();
    render(<BathingWaterSearch bathingWaters={bathingWaters} />);

    await user.type(searchBox(), "atlantis ");

    expect(screen.queryAllByRole("option")).toHaveLength(0);
    expect(screen.getByText("No bathing waters match “atlantis”")).toBeInTheDocument();
  });

  test("opens the page of the bathing water you choose", async () => {
    const user = userEvent.setup();
    render(<BathingWaterSearch bathingWaters={bathingWaters} />);

    await user.type(searchBox(), "spit");
    await user.click(screen.getByRole("option", { name: "Spittal" }));

    expect(navigation.router.push).toHaveBeenCalledWith("/bathing-waters/ukc2102-03600");
  });

  test("can be disabled while the bathing waters load", () => {
    render(<BathingWaterSearch bathingWaters={[]} disabled />);
    expect(searchBox()).toBeDisabled();
  });
});
