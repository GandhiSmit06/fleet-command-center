import time
from playwright.sync_api import sync_playwright

def verify_nomadsync():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1280, "height": 720})
        page = context.new_page()

        try:
            # 1. Login & Dashboard
            print("Navigating to Root...")
            page.goto("http://localhost:8080/")

            # Handle Login
            if "auth" in page.url or page.locator("text=Welcome Back").count() > 0:
                print("Logging in...")
                page.fill("input[type='email']", "alex@nomadsync.com")
                page.fill("input[type='password']", "password123")
                page.click("button[type='submit']")
                # Wait for dashboard
                page.wait_for_selector("text=Travel Overview", timeout=10000)

            print("Dashboard loaded.")
            time.sleep(2) # Allow animations
            page.screenshot(path="verification/1_dashboard.png")

            # 2. Create Trip
            print("Navigating to Create Trip...")
            # Click the link in the sidebar to avoid full page reload and state reset
            page.click("a[href='/create-trip']")
            page.wait_for_selector("text=Plan Your Next Adventure", timeout=5000)
            time.sleep(1)
            page.screenshot(path="verification/2_create_trip.png")

            # 3. Matches
            print("Navigating to Matches...")
            page.click("a[href='/matches']")
            page.wait_for_selector("text=Your Travel Matches", timeout=5000)
            time.sleep(1)
            page.screenshot(path="verification/3_matches.png")

            # 4. Room
            print("Navigating to Room...")
            page.click("a[href='/room']")
            page.wait_for_selector("text=Kyoto Adventure Group", timeout=5000)
            time.sleep(1)
            page.screenshot(path="verification/4_room.png")

            # 5. Itinerary
            print("Navigating to Itinerary...")
            page.click("a[href='/itinerary']")
            page.wait_for_selector("text=Your AI Itinerary", timeout=5000)
            time.sleep(1)
            page.screenshot(path="verification/5_itinerary.png")

            # 6. Agent Demo
            print("Navigating to Agent Demo...")
            page.click("a[href='/agent-demo']")
            # This page might take a moment for the animation to start/show something specific
            # Just wait a bit and screenshot
            time.sleep(3)
            page.screenshot(path="verification/6_agent_demo.png")

            print("Verification complete!")

        except Exception as e:
            print(f"Error during verification: {e}")
            page.screenshot(path="verification/error.png")
            raise e
        finally:
            browser.close()

if __name__ == "__main__":
    verify_nomadsync()
