import { expect, test } from "@playwright/test";

test.describe("Pelikirja mobile portrait smoke test", () => {
  test("navigates from theme list, steps through all phases cleanly, and has zero NaN or overlap", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      errors.push(String(err));
    });

    await page.goto("./");
    await expect(page.getByTestId("home-view")).toBeVisible();
    // Player home view must contain zero Drill Library links
    await expect(page.locator('a[href*="drills"], [data-testid*="drill"]')).toHaveCount(0);

    await expect(page.getByTestId("theme-card-high-press")).toBeVisible();
    await expect(page.getByTestId("theme-card-build-up")).toBeVisible();
    await expect(page.getByTestId("theme-card-pocket-play")).toBeVisible();
    await expect(page.getByTestId("theme-card-superiority-concepts")).toBeVisible();
    await expect(page.getByTestId("theme-unseen-high-press")).toHaveText("1 uusi");

    await page.getByTestId("theme-card-high-press").click();
    await expect(page.getByTestId("theme-detail-view")).toBeVisible();
    await expect(page.getByTestId("theme-principle")).toBeVisible();
    await expect(page.getByTestId("tactic-card-goal-kick-press-3232")).toBeVisible();
    await expect(page.getByTestId("tactic-unseen-goal-kick-press-3232")).toBeVisible();

    await page.getByTestId("tactic-card-goal-kick-press-3232").click();
    await expect(page.getByTestId("tactic-player-view")).toBeVisible();
    await expect(page.getByTestId("phase-counter")).toHaveText("1 / 3");

    const checkLayoutAndSvg = async () => {
      const svg = page.getByTestId("pitch-svg");
      const callout = page.getByTestId("callout-band");
      await expect(svg).toBeVisible();
      await expect(callout).toBeVisible();

      const svgBox = await svg.boundingBox();
      const calloutBox = await callout.boundingBox();
      expect(svgBox).not.toBeNull();
      expect(calloutBox).not.toBeNull();
      expect(svgBox!.height).toBeGreaterThanOrEqual(200);
      expect(svgBox!.y + svgBox!.height).toBeLessThanOrEqual(calloutBox!.y + 1);

      const hasNaN = await svg.evaluate((el) => {
        const nodes = el.querySelectorAll("[transform], line, path, circle");
        for (const node of nodes) {
          for (const attr of ["transform", "x1", "y1", "x2", "y2", "cx", "cy", "d"]) {
            const val = node.getAttribute(attr);
            if (val && val.includes("NaN")) return true;
          }
        }
        return false;
      });
      expect(hasNaN).toBe(false);
    };

    await checkLayoutAndSvg();
    await expect(page.getByTestId("btn-restart")).toBeDisabled();
    await expect(page.getByTestId("btn-play")).toContainText("Toista");

    await page.getByTestId("btn-play").click();
    await expect(page.getByTestId("btn-play")).toContainText("Seuraava", {
      timeout: 5000,
    });
    await expect(page.getByTestId("btn-restart")).toBeEnabled();

    await page.getByTestId("btn-play").click();
    await expect(page.getByTestId("phase-counter")).toHaveText("2 / 3");
    await checkLayoutAndSvg();
    await expect(page.getByTestId("btn-play")).toContainText("Seuraava", {
      timeout: 5000,
    });

    await page.getByTestId("btn-play").click();
    await expect(page.getByTestId("phase-counter")).toHaveText("3 / 3");
    await checkLayoutAndSvg();
    await expect(page.getByTestId("btn-play")).toContainText("Alusta", {
      timeout: 5000,
    });

    await page.getByTestId("btn-restart").click();
    await expect(page.getByTestId("phase-counter")).toHaveText("1 / 3");
    await expect(page.getByTestId("btn-restart")).toBeDisabled();

    await page.getByTestId("btn-back").click();
    await expect(page.getByTestId("theme-detail-view")).toBeVisible();
    await expect(page.getByTestId("tactic-unseen-goal-kick-press-3232")).toBeHidden();
    await page.getByTestId("btn-back-home").click();
    await expect(page.getByTestId("home-view")).toBeVisible();
    await expect(page.getByTestId("theme-unseen-high-press")).toBeHidden();

    // Seen state persists across reload via localStorage
    await page.reload();
    await expect(page.getByTestId("home-view")).toBeVisible();
    await expect(page.getByTestId("theme-unseen-high-press")).toBeHidden();
    await expect(page.getByTestId("theme-unseen-pocket-play")).toHaveText("3 uutta");

    expect(errors).toEqual([]);
  });

  test("supports direct hash deep links for themes and tactics with fallback to home", async ({
    page,
  }) => {
    await page.goto("./#/theme/pocket-play");
    await expect(page.getByTestId("theme-detail-view")).toBeVisible();
    await expect(page.getByTestId("tactic-card-pocket-front-turn")).toBeVisible();

    await page.goto("./#/tactic/goal-kick-press-3232");
    await expect(page.getByTestId("tactic-player-view")).toBeVisible();

    await page.goto("./#/theme/does-not-exist");
    await expect(page.getByTestId("home-view")).toBeVisible();

    await page.goto("./#/tactic/does-not-exist");
    await expect(page.getByTestId("home-view")).toBeVisible();
  });

  test("browses, filters, and renders static and multi-phase drills without mutating seenTactics", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    page.on("pageerror", (err) => {
      errors.push(String(err));
    });

    // Open a drill directly and confirm seenTactics localStorage stays untouched
    await page.goto("./#/drills/rondo-4v4-plus-4");
    await expect(page.getByTestId("drill-detail-view")).toBeVisible();
    const seenAfterDrill = await page.evaluate(() =>
      window.localStorage.getItem("pelikirja:seen-tactics:v1")
    );
    expect(seenAfterDrill).toBeNull();

    // 1-phase static drill omits CalloutBand and PlaybackControls, renders SVG cleanly, and toggles legend
    const staticSvg = page.getByTestId("pitch-svg");
    await expect(staticSvg).toBeVisible();
    const staticBox = await staticSvg.boundingBox();
    expect(staticBox).not.toBeNull();
    expect(staticBox!.height).toBeGreaterThanOrEqual(180);
    await expect(page.getByTestId("callout-band")).toHaveCount(0);
    await expect(page.getByTestId("playback-controls")).toHaveCount(0);

    await expect(page.getByTestId("drill-legend")).toHaveCount(0);
    await page.getByTestId("drill-legend-toggle").click();
    await expect(page.getByTestId("drill-legend")).toBeVisible();
    await page.getByTestId("drill-legend-toggle").click();
    await expect(page.getByTestId("drill-legend")).toHaveCount(0);

    // Print / PDF button is present and @media print switches to clean A4 layout
    await expect(page.getByTestId("btn-drill-print")).toBeVisible();
    await expect(page.getByTestId("drill-print-legend")).toBeHidden();
    await page.emulateMedia({ media: "print" });
    await expect(page.getByTestId("btn-drill-print")).toBeHidden();
    await expect(page.getByTestId("drill-print-legend")).toBeVisible();
    await expect(staticSvg).toBeVisible();
    await page.emulateMedia({ media: "screen" });

    // Back navigates to #/drills library (never #/)
    await page.getByTestId("btn-back").click();
    await expect(page.getByTestId("drill-library-view")).toBeVisible();
    await expect(page.getByTestId("drill-card-cone-activation-pairs")).toBeVisible();
    await expect(page.getByTestId("drill-card-rondo-4v4-plus-4")).toBeVisible();
    await expect(page.getByTestId("drill-card-ssg-5v3-plus-jokers")).toBeVisible();
    await expect(page.getByTestId("drill-card-passing-circuit-diamond-double")).toBeVisible();

    // Filter by secondary theme
    await page.getByTestId("drill-filter-theme").selectOption("superiority-concepts");
    await expect(page.getByTestId("drill-card-rondo-4v4-plus-4")).toBeVisible();
    await expect(page.getByTestId("drill-card-ssg-5v3-plus-jokers")).toBeVisible();
    await expect(page.getByTestId("drill-card-cone-activation-pairs")).toHaveCount(0);

    // Reset and filter by headcount + keyword
    await page.getByTestId("drill-filter-reset").click();
    await page.getByTestId("drill-filter-players").fill("18");
    await expect(page.getByTestId("drill-card-cone-activation-pairs")).toBeVisible();
    await expect(page.getByTestId("drill-card-passing-circuit-diamond-double")).toBeVisible();
    await expect(page.getByTestId("drill-card-rondo-4v4-plus-4")).toHaveCount(0);

    await page.getByTestId("drill-filter-search").fill("timantti");
    await expect(page.getByTestId("drill-card-passing-circuit-diamond-double")).toBeVisible();
    await expect(page.getByTestId("drill-card-cone-activation-pairs")).toHaveCount(0);

    // Open multi-phase 2-ball passing circuit
    await page.getByTestId("drill-card-passing-circuit-diamond-double").click();
    await expect(page.getByTestId("drill-detail-view")).toBeVisible();
    await expect(page.getByTestId("callout-band")).toBeVisible();
    await expect(page.getByTestId("playback-controls")).toBeVisible();
    await expect(page.getByTestId("phase-counter")).toHaveText("1 / 3");
    await expect(page.getByTestId("ball")).toBeVisible();
    await expect(page.getByTestId("ball-1")).toBeVisible();

    await page.getByTestId("btn-play").click();
    await expect(page.getByTestId("btn-play")).toContainText("Seuraava", {
      timeout: 5000,
    });
    await page.getByTestId("btn-play").click();
    await expect(page.getByTestId("phase-counter")).toHaveText("2 / 3");
    await expect(page.getByTestId("btn-play")).toContainText("Seuraava", {
      timeout: 5000,
    });
    await page.getByTestId("btn-play").click();
    await expect(page.getByTestId("phase-counter")).toHaveText("3 / 3");

    const multiHasNaN = await page.getByTestId("pitch-svg").evaluate((el) => {
      const nodes = el.querySelectorAll("[transform], line, path, circle");
      for (const node of nodes) {
        for (const attr of ["transform", "x1", "y1", "x2", "y2", "cx", "cy", "d"]) {
          const val = node.getAttribute(attr);
          if (val && val.includes("NaN")) return true;
        }
      }
      return false;
    });
    expect(multiHasNaN).toBe(false);

    // Multi-phase print layout shows all phase descriptions and hides playback controls
    await expect(page.getByTestId("drill-print-phases")).toBeHidden();
    await page.emulateMedia({ media: "print" });
    await expect(page.getByTestId("playback-controls")).toBeHidden();
    await expect(page.getByTestId("drill-print-phases")).toBeVisible();
    await page.emulateMedia({ media: "screen" });

    // Unknown and malformed drill URLs render inline not-found state without uncaught errors
    await page.goto("./#/drills/nonexistent-drill");
    await expect(page.getByTestId("drill-not-found")).toBeVisible();
    await expect(page.getByTestId("drill-not-found")).toContainText("nonexistent-drill");
    await page.getByTestId("btn-not-found-library").click();
    await expect(page.getByTestId("drill-library-view")).toBeVisible();

    await page.goto("./#/drills/%E0%A4%A");
    await expect(page.getByTestId("drill-not-found")).toBeVisible();

    expect(errors).toEqual([]);
  });
});
