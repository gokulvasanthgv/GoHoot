import { test, expect } from "@playwright/test"

test("appearance follows the system, persists an explicit choice, and keeps the background static", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("/")
  const appearance = page.getByRole("combobox", {
    name: "Appearance",
    exact: true,
  })
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await expect(page.locator("[data-abstract-background]")).toBeVisible()
  await expect(page.locator("[data-abstract-background]")).not.toHaveCSS(
    "background-image",
    "none",
  )
  await expect(page.locator("[data-abstract-background]")).toHaveCSS(
    "animation-name",
    "none",
  )
  await expect(
    page.getByRole("heading", { name: "Ready to play?" }),
  ).toBeVisible()
  await expect(page.locator("[data-pale-panel]")).toHaveCSS(
    "background-color",
    "rgb(217, 233, 241)",
  )
  await expect(page.locator("[data-pale-panel]")).toHaveCSS(
    "color",
    "rgb(21, 27, 45)",
  )
  await page.screenshot({ path: testInfo.outputPath("join-dark.png") })

  await appearance.selectOption("light")
  await page.reload()
  await expect(appearance).toHaveValue("light")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
  await expect(page.locator("section").first()).toHaveCSS(
    "color",
    "rgb(21, 27, 45)",
  )

  await appearance.selectOption("system")
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
  await page.emulateMedia({ colorScheme: "light" })
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
  await page.screenshot({ path: testInfo.outputPath("join-light.png") })
})
