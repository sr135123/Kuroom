from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Navigate to the home page and take a screenshot
    page.goto("http://localhost:3000")
    page.screenshot(path="jules-scratch/verification/01_home_page.png")

    # Navigate to the "My Works" page and take a screenshot
    page.click("text=My Works")
    page.screenshot(path="jules-scratch/verification/02_my_works_page.png")

    # Navigate to the "Create New Character" page and take a screenshot
    page.click("text=+ Create New Character")
    page.screenshot(path="jules-scratch/verification/03_character_editor_page.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
