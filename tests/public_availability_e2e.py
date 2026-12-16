"""Independent public availability acceptance test (optional Python + Playwright)."""
import os, subprocess, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
os.chdir(Path(__file__).resolve().parents[1])
base='http://127.0.0.1:4180'
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','4180'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
try:
    for _ in range(40):
        try: urllib.request.urlopen(base,timeout=1).close();break
        except Exception:time.sleep(.5)
    else:raise RuntimeError('Vite did not start')
    with sync_playwright() as p:
        args={'headless':True,'args':['--no-sandbox','--no-zygote','--disable-dev-shm-usage']}
        if os.environ.get('CHROMIUM_PATH'):args['executable_path']=os.environ['CHROMIUM_PATH']
        browser=p.chromium.launch(**args)
        page=browser.new_page(viewport={'width':390,'height':844},color_scheme='light')
        page.goto(base+'/rooms/aurora/availability')
        expect(page.get_by_role('heading',name='Availability · Aurora Suite',level=1)).to_be_visible()
        actual=page.locator('.rdp-day_button:not([disabled])')
        # Choose a different enabled calendar day rather than use the default.
        candidates=actual.all()
        for day in candidates:
            if day.is_visible() and day.get_attribute('aria-selected')!='true':
                old=page.locator('.price-lines').inner_text()
                day.click()
                if page.locator('.price-lines').inner_text()!=old:break
        else:raise AssertionError('No alternative calendar date found')
        page.get_by_role('button',name='3 hours',exact=True).click()
        page.get_by_role('button',name='Increase guests').click()
        expect(page.locator('.price-lines')).to_contain_text('3 hours')
        expect(page.locator('.counter strong')).to_have_text('2')
        expect(page.locator('.slots-grid button:not([disabled])').first).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'public mobile calendar overflow'
        page.screenshot(path='docs/evidence/17-public-mobile-calendar.png',timeout=10000)
        slot=page.locator('.slots-grid button:not([disabled])').first;slot.click()
        page.get_by_role('link',name='Choose additional services').click()
        expect(page.get_by_role('heading',name='Welcome back',level=1)).to_be_visible()
        page.get_by_role('button',name='Fill sample credentials').click()
        page.get_by_role('button',name='Sign in',exact=True).click()
        page.wait_for_url('**/book/aurora/services')
        expect(page.get_by_role('heading',name='Make it your own')).to_be_visible()
        expect(page.locator('.quote-panel')).to_contain_text('LKR 9,000')
        print('PASS public calendar, changed date/duration/guests, mobile width, login return and retained selection',flush=True)
        browser.close()
finally:
    srv.terminate()
    try:srv.communicate(timeout=3)
    except subprocess.TimeoutExpired:srv.kill()
