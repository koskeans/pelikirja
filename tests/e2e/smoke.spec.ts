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
});
