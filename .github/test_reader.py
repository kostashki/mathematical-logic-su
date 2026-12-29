"""Smoke test the checked-in site offline with the runner's Chrome."""
from pathlib import Path
from shutil import which

from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.wait import WebDriverWait

options = webdriver.ChromeOptions()
options.add_argument("--headless")
options.add_argument("--disable-background-networking")
with webdriver.Chrome(service=Service(which("chromedriver")), options=options) as browser:
    wait = WebDriverWait(browser, 10)
    browser.get(Path("index.html").resolve().as_uri())
    js = browser.execute_script

    def element(selector):
        return browser.find_element(By.CSS_SELECTOR, selector)

    assert js("return document.querySelectorAll('math').length") > 2000
    assert js("return document.querySelectorAll('article section').length") == 14
    assert js("return [...document.links].every(a => !a.hash || a.pathname.endsWith('.pdf') || document.getElementById(a.hash.slice(1)))")

    for width in (1340, 390):
        browser.execute_cdp_cmd("Emulation.setDeviceMetricsOverride", {
            "width": width, "height": 850, "mobile": width == 390, "deviceScaleFactor": 1,
        })
        assert js("return document.documentElement.scrollWidth <= innerWidth")
        if width == 390:
            element(".menu").click()
        element('nav a[href="#ch11"]').click()
        wait.until(lambda d: d.current_url.endswith("#ch11"))
        query = element("#query")
        for term in ("линденбаум", "\\forall", "∀"):
            query.clear()
            query.send_keys(term)
            wait.until(lambda d: element("#results a").is_displayed())
            anchor = element("#results a").get_attribute("href")
            query.send_keys(Keys.ENTER)
            wait.until(lambda d: d.current_url == anchor)
            assert not element("#matches").is_displayed()
