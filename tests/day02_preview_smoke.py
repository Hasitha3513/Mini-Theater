"""Smoke-test the compiled static Vite build and real MSW worker in Chromium."""
import os, subprocess, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
os.chdir(Path(__file__).resolve().parents[1])
base='http://127.0.0.1:4181'
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4181'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
try:
    for _ in range(40):
        try: urllib.request.urlopen(base,timeout=1).close();break
        except Exception:time.sleep(.5)
    else:raise RuntimeError('Vite preview did not start')
    with sync_playwright() as p:
        args={'headless':True,'args':['--no-sandbox','--no-zygote','--disable-dev-shm-usage']}
        if os.environ.get('CHROMIUM_PATH'):args['executable_path']=os.environ['CHROMIUM_PATH']
        browser=p.chromium.launch(**args)
        page=browser.new_page(viewport={'width':1440,'height':960},color_scheme='light')
        errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(base)
        expect(page.locator('.room-card')).to_have_count(3)
        assert page.evaluate('navigator.serviceWorker.controller !== null')
        page.goto(base+'/rooms/aurora/availability')
        expect(page.locator('.slots-grid button').first).to_be_visible()
        page.goto(base+'/admin/login')
        page.get_by_role('button',name='Enter as super administrator').click()
        expect(page.get_by_role('heading',name='Business dashboard',level=1)).to_be_visible()
        expect(page.locator('.admin-navigation a')).to_have_count(39)
        # Wait for layout to settle before taking evidence screenshots.
        page.wait_for_timeout(300);page.screenshot(path='docs/evidence/day02/29-built-dashboard.png',timeout=10000)
        page.set_viewport_size({'width':390,'height':844})
        page.get_by_role('button',name='Open admin navigation').click()
        page.wait_for_timeout(350);page.screenshot(path='docs/evidence/day02/30-built-mobile-menu.png',timeout=10000)
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
        assert not errors, errors
        print('PASS compiled Vite build boot, actual service worker, public availability, direct admin route, 39 navigation links, mobile and no uncaught page errors.')
        browser.close()
finally:
    srv.terminate()
    try:srv.communicate(timeout=3)
    except subprocess.TimeoutExpired:srv.kill()
