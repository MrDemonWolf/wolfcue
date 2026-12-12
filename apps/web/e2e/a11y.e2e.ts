import { expect, test } from "@playwright/test";
import { openApp, openReaderControls, start } from "./helpers";

test("essential controls have names, visible focus, and hidden views are inert", async ({
	page,
}) => {
	await openApp(page);
	for (const button of await page.getByRole("button").all())
		await expect(button).toHaveAccessibleName(/\S/);
	await page.locator("#start-reading").focus();
	expect(
		await page.locator("#start-reading").evaluate((el) => {
			const css = getComputedStyle(el);
			return (
				css.outlineStyle !== "none" && Number.parseFloat(css.outlineWidth) >= 2
			);
		}),
	).toBe(true);
	await start(page);
	await expect(page.locator("#editor")).toHaveAttribute("inert", "");
	await page.locator("#toggle-play").click();
	await openReaderControls(page);
	await page.locator("#exit-reader").click();
	await expect(page.locator("#reader")).toHaveAttribute("inert", "");
});
test("settings icons have accessible names and usable touch targets", async ({
	page,
}) => {
	await page.setViewportSize({ width: 200, height: 180 });
	await openApp(page);
	for (const selector of ["#editor-settings", "#reader-settings"]) {
		if (selector === "#reader-settings") await start(page);
		const button = page.locator(selector);
		await expect(button).toHaveAccessibleName("Settings");
		const box = await button.boundingBox();
		if (!box) throw new Error("Settings button missing");
		expect(box.width).toBeGreaterThanOrEqual(44);
		expect(box.height).toBeGreaterThanOrEqual(44);
		await button.focus();
		await page.keyboard.press("Enter");
		await expect(page.locator("#settings-dialog")).toBeVisible();
		await page.locator('[data-close="settings-dialog"]').click();
		await expect(button).toBeFocused();
	}
});

test("focus rings show for keyboard use but not after a tap", async ({
	page,
}) => {
	await openApp(page);
	const outline = (selector: string) =>
		page
			.locator(selector)
			.evaluate((element) => getComputedStyle(element).outlineStyle);
	await page.locator("#editor-settings").click();
	await expect(page.locator("#settings-dialog")).toBeVisible();
	const focused = page.locator('[data-close="settings-dialog"]');
	await expect(focused).toBeFocused();
	expect(await outline('[data-close="settings-dialog"]')).toBe("none");
	await page.keyboard.press("Tab");
	expect(
		await page.evaluate(() => {
			const active = document.activeElement;
			return active?.closest("#settings-dialog") && active !== document.body
				? getComputedStyle(active).outlineStyle
				: "focus left the dialog";
		}),
	).toBe("solid");
	await page.keyboard.press("Escape");
	// Text fields keep their ring after a tap so the caret is easy to find.
	await page.locator("#script").click();
	// The ring wraps the text box and its word-count bar from the outside.
	expect(await outline(".script-box")).toBe("solid");
	expect(await outline("#script")).toBe("none");
	const ring = await page.evaluate(() => {
		const box = document.querySelector(".script-box")?.getBoundingClientRect();
		const bar = document
			.querySelector(".script-bottom")
			?.getBoundingClientRect();
		return { boxBottom: box?.bottom ?? 0, barBottom: bar?.bottom ?? 1 };
	});
	expect(ring.boxBottom).toBeGreaterThanOrEqual(ring.barBottom);
});

test("focus that moves with no recent tap shows its ring", async ({ page }) => {
	await page.clock.install();
	await openApp(page);
	await page.locator("#export").click();
	await expect(page.locator("#export-dialog")).toBeVisible();
	const done = page.locator('[data-close="export-dialog"]');
	await expect(done).toBeFocused();
	expect(await done.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe(
		"none",
	);
	// Assistive tech or a later script moves focus without a key press.
	await page.clock.runFor(1000);
	await page.evaluate(() =>
		document.querySelector<HTMLButtonElement>("#copy-text")?.focus(),
	);
	expect(
		await page
			.locator("#copy-text")
			.evaluate((el) => getComputedStyle(el).outlineStyle),
	).toBe("solid");
});

test("keyboard shortcut skips the editor toolbar without changing the script", async ({
	page,
}) => {
	await page.goto("./");
	await page.locator(".skip-script").focus();
	await page.keyboard.press("Enter");
	await expect(page.locator("#script")).toBeFocused();
	await expect(page.locator("#script")).toHaveValue("");
	await expect(page.locator("#start-reading")).toBeDisabled();
});
