"""Optional browser QA: install Python playwright separately and set CHROMIUM_PATH."""
import os, subprocess, time, urllib.request, re, json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
BASE='http://127.0.0.1:4175'
ROOT=Path(__file__).resolve().parents[1]
os.chdir(ROOT)
EVIDENCE=ROOT/'docs/evidence'; EVIDENCE.mkdir(parents=True,exist_ok=True)
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js','--host','127.0.0.1','--port','4175'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT)
checks=[]
def passed(name):
    checks.append(name); print('PASS',name,flush=True)
def shot(page,name):
    try:
        page.screenshot(path=str(EVIDENCE/name),full_page=False,timeout=7000)
    except Exception as err:
        print('SCREENSHOT WARNING',name,str(err).splitlines()[0],flush=True)
def run():
    for _ in range(50):
        try:
            urllib.request.urlopen(BASE,timeout=1).close(); break
        except Exception: time.sleep(.4)
    else: raise RuntimeError('Local Vite server not reachable')
    with sync_playwright() as p:
        launch={'args':['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader'],'headless':True}
        if os.environ.get('CHROMIUM_PATH'): launch['executable_path']=os.environ['CHROMIUM_PATH']
        browser=p.chromium.launch(**launch)
        ctx=browser.new_context(viewport={'width':1440,'height':960},color_scheme='light')
        page=ctx.new_page(); page.set_default_timeout(20000)
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        def goto(path): page.goto(BASE+path,wait_until='domcontentloaded')
        def heading(t): expect(page.get_by_role('heading',name=t,exact=True,level=1)).to_be_visible()
        def click(t): page.get_by_role('button',name=t,exact=True).click()
        goto('/'); expect(page.locator('.room-card')).to_have_count(3); shot(page,'01-home-desktop.png'); passed('homepage and featured rooms')
        goto('/rooms'); expect(page.locator('.room-card')).to_have_count(6)
        page.get_by_role('textbox',name='Search rooms').fill('Aurora'); expect(page.locator('.room-card')).to_have_count(1)
        page.get_by_role('textbox',name='Search rooms').fill(''); expect(page.locator('.room-card')).to_have_count(6); shot(page,'02-rooms-desktop.png'); passed('room discovery and filtering')
        goto('/register')
        page.get_by_label('Fictional full name').fill('Day One Demo')
        page.get_by_label('Demo email').fill('day01@example.test')
        page.get_by_role('checkbox').check()
        click('Create demo account')
        heading('Verify your demo email'); click('Simulate email verification')
        heading('Welcome, Day One Demo'); passed('customer registration and simulated email verification')
        page.get_by_role('button',name='Sign out').click()
        goto('/login'); page.get_by_label('Demo email').fill('day01@example.test'); page.get_by_label('Demo password').fill('demo1234')
        click('Sign in'); heading('Welcome, Day One Demo'); passed('new customer login')
        goto('/rooms/aurora'); heading('Aurora Suite'); page.get_by_role('link',name='Check availability').click()
        expect(page.locator('.slots-grid button').first).to_be_visible()
        expect(page.get_by_role('button',name='12:00 Reserved')).to_be_disabled()
        page.get_by_role('button',name=re.compile(r'^10:00 [0-9:]+ available$')).click()
        shot(page,'03-availability-desktop.png'); page.get_by_role('link',name='Choose additional services').click()
        click('Add Cinema snack platter'); page.get_by_role('link',name='Review booking').click()
        page.get_by_label('Promotion code (optional)').fill('WRONG'); click('Apply')
        expect(page.get_by_text('This demo promotion code is invalid or inactive.',exact=True)).to_be_visible()
        page.get_by_label('Promotion code (optional)').fill('WELCOME10'); click('Apply')
        expect(page.locator('.quote-total')).to_contain_text('LKR 6,900'); shot(page,'04-booking-summary.png'); passed('calendar, time/duration, services, itemized quote and invalid promotion')
        click('Reserve & continue'); heading('Complete your reservation')
        expect(page.locator('.hold-banner')).to_be_visible(); expect(page.locator('.timer strong')).to_contain_text(re.compile(r'^(29:\d\d|30:00)$'))
        hold_url=page.url; bid=hold_url.split('/')[-1]
        ref=page.locator('.reference-box strong').inner_text()
        page.reload(wait_until='domcontentloaded'); expect(page.locator('.timer strong')).to_be_visible()
        expect(page.locator('.reference-box strong')).to_have_text(ref); passed('30-minute hold persists across reload')
        goto('/book/aurora/time'); expect(page.get_by_role('button',name='10:00 Temporarily held')).to_be_disabled(); passed('overlapping held slot disabled')
        goto('/checkout/'+bid+'/payment'); page.wait_for_url('**/identity')
        page.locator('#nic-scenario').select_option('FAILED'); click('Simulate identity verification')
        expect(page.get_by_text('Simulated verification failed.',exact=False)).to_be_visible()
        page.locator('#nic-scenario').select_option('VERIFIED'); click('Simulate identity verification')
        page.wait_for_url('**/payment'); expect(page.get_by_text('NOT A REAL ACCOUNT',exact=True)).to_be_visible(); shot(page,'05-bank-instructions.png'); passed('NIC gate, failure and successful verification; fictional bank details')
        page.get_by_role('link',name='Continue to payment slip').click()
        click('Use included fictional sample slip'); page.get_by_role('textbox',name='Booking reference').fill('WRONG')
        expect(page.get_by_role('button',name='Submit fictional payment slip')).to_be_disabled()
        page.get_by_role('textbox',name='Booking reference').fill(ref); shot(page,'06-sample-slip.png')
        click('Submit fictional payment slip'); heading('Payment slip submitted'); expect(page.get_by_text('Pending payment verification',exact=True)).to_be_visible()
        shot(page,'07-submitted-status.png'); passed('fictional sample slip, reference validation and pending verification')
        goto('/account/bookings'); expect(page.get_by_text(ref,exact=True)).to_be_visible(); passed('customer history linked')
        goto('/admin/dashboard'); heading('Administration demo')
        click('Enter as super administrator'); heading('Business dashboard')
        expect(page.get_by_text(ref,exact=True)).to_be_visible(); shot(page,'08-admin-dashboard.png')
        page.get_by_role('link',name='Open review queue').click()
        page.get_by_role('textbox',name='Search payment submissions').fill(ref)
        expect(page.get_by_text(ref,exact=True)).to_be_visible(); shot(page,'09-admin-review-queue.png')
        page.get_by_role('link',name='Review details').click(); heading(ref)
        expect(page.get_by_text('Submitted payment proof',exact=True)).to_be_visible()
        shot(page,'10-admin-review-detail.png'); passed('linked live dashboard, review queue and submitted proof detail')
        modsrc=(ROOT/'src/domain/modules.ts').read_text(); mods=json.loads(modsrc[modsrc.index('[' ,modsrc.index('= [')+2):].rstrip().removesuffix(';'))
        assert len(mods)==39
        goto('/admin/dashboard'); expect(page.locator('.admin-navigation a')).to_have_count(39)
        for m in mods:
            page.locator('.admin-navigation a[href="'+m['path']+'"]').click()
            if m['id']=='A01':heading('Business dashboard')
            else:heading(m['name'])
            expect(page.locator('tbody tr').first).to_be_visible()
        passed('39/39 admin routes render meaningful record rows')
        goto('/admin/advertisements')
        expect(page.get_by_role('button',name='Details').first).to_be_visible()
        page.get_by_role('button',name='Details').first.click()
        expect(page.get_by_role('dialog')).to_be_visible()
        shot(page,'11-module-detail.png'); page.get_by_role('button',name='Close',exact=True).click()
        passed('representative P1 record detail dialog')
        goto('/admin/login'); click('Enter as payment reviewer')
        heading('Payment Verification Management'); goto('/admin/settings')
        expect(page.get_by_text('This review persona has limited access.',exact=True)).to_be_visible(); passed('reviewer permissions')
        goto('/login'); page.get_by_label('Demo email').fill('day01@example.test'); page.get_by_label('Demo password').fill('demo1234'); click('Sign in')
        heading('Welcome, Day One Demo'); goto('/book/midnight/time')
        start=page.locator('.slots-grid button:not([disabled])').first
        picked=start.get_attribute('aria-label').split(' ')[0]; start.click()
        page.get_by_role('link',name='Choose additional services').click()
        page.get_by_role('link',name='Review booking').click(); click('Reserve & continue')
        heading('Complete your reservation'); click('Demo tools'); click('Advance demo clock +31 min')
        heading('Reservation expired'); shot(page,'12-expired.png')
        page.get_by_role('link',name='Choose a new time').click()
        expect(page.get_by_role('button',name=re.compile(r'^'+re.escape(picked)+r' [0-9:]+ available$'))).to_be_enabled()
        goto('/booking/'+bid+'/status'); heading('Payment slip submitted'); passed('expiry and release; pending submission survives clock advance')
        goto('/'); page.get_by_role('button',name=re.compile('Theme: system')).click()
        expect(page.locator('html')).to_have_attribute('data-theme','light')
        page.get_by_role('button',name=re.compile('Theme: light')).click()
        expect(page.locator('html')).to_have_attribute('data-theme','dark')
        page.reload(wait_until='domcontentloaded'); expect(page.locator('html')).to_have_attribute('data-theme','dark')
        shot(page,'13-dark-theme.png'); page.get_by_role('button',name=re.compile('Theme: dark')).click(); expect(page.locator('html')).to_have_attribute('data-theme','light'); passed('light, dark, system and reload persistence')
        mobile=ctx.new_page()
        mobile.set_viewport_size({'width':390,'height':844}); mobile.goto(BASE+'/rooms'); expect(mobile.locator('.room-card')).to_have_count(6)
        assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile room overflow'
        shot(mobile,'14-mobile-rooms.png')
        mobile.get_by_role('button',name='Toggle navigation').click(); expect(mobile.get_by_role('link',name='Our rooms')).to_be_visible()
        mobile.goto(BASE+'/book/midnight/time'); expect(mobile.locator('.slots-grid button').first).to_be_visible()
        assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile booking overflow'
        shot(mobile,'15-mobile-booking.png'); mobile.goto(BASE+'/admin/login'); mobile.get_by_role('button',name='Enter as super administrator').click()
        expect(mobile.get_by_role('heading',name='Business dashboard',level=1)).to_be_visible()
        assert mobile.evaluate('document.documentElement.scrollWidth <= window.innerWidth'), 'Mobile dashboard overflow'
        mobile.get_by_role('button',name='Open admin navigation').click(); expect(mobile.locator('.admin-navigation a')).to_have_count(39)
        shot(mobile,'16-mobile-admin-menu.png'); passed('390px responsive room, calendar and admin navigation')
        assert not errors,errors
        passed('no uncaught page errors in primary desktop journey')
        browser.close()
try:
    run()
finally:
    print(f'Browser checks passed before exit: {len(checks)}',flush=True)
    srv.terminate()
    try:srv.communicate(timeout=4)
    except subprocess.TimeoutExpired:srv.kill()
