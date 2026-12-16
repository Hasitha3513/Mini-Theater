"""Final browser inventory: individual module checks and responsive screen sampling.
Optional QA dependency: Python Playwright and Chromium, separate from app."""
import os, time, urllib.request, subprocess, json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1]
os.chdir(ROOT)
D=ROOT/'docs/evidence/day03'; D.mkdir(parents=True,exist_ok=True)
BASE='http://127.0.0.1:4177'
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js',*(['preview'] if os.getenv('TEST_COMPILED') else []),'--host','127.0.0.1','--port','4177'],stdout=subprocess.DEVNULL,stderr=subprocess.STDOUT)
results={'modules':[],'screens':[],'responsive':[],'features':[],'page_errors':[]}
def log(kind,id,**data):
    results[kind].append({'id':id,**data})
    print(kind,id,data,flush=True)
def run():
    for _ in range(80):
        try:urllib.request.urlopen(BASE,timeout=1).close();break
        except Exception:time.sleep(.25)
    else:raise RuntimeError('Local frontend unavailable')
    with sync_playwright() as p:
        cfg={'headless':True,'args':['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader']}
        if os.getenv('CHROMIUM_PATH'):cfg['executable_path']=os.environ['CHROMIUM_PATH']
        b=p.chromium.launch(**cfg);ctx=b.new_context(viewport={'width':1440,'height':960},color_scheme='light')
        page=ctx.new_page();page.set_default_timeout(8000);page.on('pageerror',lambda e:results['page_errors'].append(str(e)))
        def goto(path):page.goto(BASE+path,wait_until='domcontentloaded')
        def heading():expect(page.get_by_role('heading',level=1).first).to_be_visible()
        def overflow():return page.evaluate('({scroll:document.documentElement.scrollWidth,width:window.innerWidth})')
        def check_width(w):page.set_viewport_size({'width':w,'height':900 if w>=768 else 844});page.wait_for_timeout(160);v=overflow();assert v['scroll']<=v['width']+1,dict(v,offenders=page.evaluate("[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+3&&getComputedStyle(e).position!=='fixed').filter(e=>!e.closest('.table-scroll')).slice(0,6).map(e=>[e.tagName,e.className?.baseVal||e.className,e.getBoundingClientRect().right])"))
        def screenshot(name):page.screenshot(path=str(D/name),timeout=10000)
        def click(label):page.get_by_role('button',name=label,exact=True).click()
        def customer():
            goto('/login');page.get_by_label('Demo email').fill('asha@example.test');page.get_by_label('Demo password').fill('demo1234');click('Sign in');expect(page.get_by_role('heading',name='Welcome, Asha Demo')).to_be_visible()
        def admin():
            goto('/admin/login');click('Enter as super administrator');expect(page.get_by_role('heading',name='Business dashboard',level=1)).to_be_visible()
        # Public and user screens: actual rendered unique routes, named h1 and no error
        for i,path in [(1,'/'),(2,'/rooms'),(3,'/rooms/aurora'),(4,'/rooms/aurora/availability'),(5,'/offers'),(6,'/loyalty'),(7,'/referrals'),(8,'/about'),(9,'/faq'),(10,'/contact'),(11,'/help'),(12,'/login'),(13,'/register'),(15,'/forgot-password'),(16,'/reset-password'),(17,'/terms'),(18,'/privacy'),(46,'/admin/login')]:
            try:goto(path);heading();log('screens',f'C{i:02}',path=path,result='PASS',heading=page.get_by_role('heading',level=1).first.inner_text())
            except Exception as e:log('screens',f'C{i:02}',path=path,result='FAIL',error=str(e).splitlines()[0])
        # Interactions that were missing in Day 02
        try:
            goto('/reset-password');page.get_by_label('Demo password',exact=True).fill('demo1234');page.get_by_label('Confirm demo password').fill('demo1234');click('Simulate password reset');expect(page.get_by_text('Demo reset completed.',exact=False)).to_be_visible();log('features','Simulated reset form',result='PASS')
            goto('/rooms/aurora');page.get_by_role('button',name='Enlarge photo of Aurora Suite').click();expect(page.get_by_role('dialog')).to_be_visible();page.keyboard.press('Escape');expect(page.get_by_role('dialog')).to_have_count(0);log('features','Room gallery and keyboard close',result='PASS')
            goto('/faq');page.get_by_label('Search frequently asked questions').fill('cancel');expect(page.locator('details')).to_have_count(1);page.locator('summary').click();expect(page.get_by_text('Production cancellation, rescheduling and refund rules',exact=False)).to_be_visible();log('features','FAQ search and expansion',result='PASS')
            goto('/contact');page.get_by_label('Subject').fill('Final demo contact');page.get_by_label('Fictional email').fill('visitor@example.test');page.get_by_label('Fictional message').fill('Fictional question for the cinema prototype.');click('Submit demo enquiry');expect(page.get_by_text('Demo enquiry recorded:',exact=False)).to_be_visible();log('features','Guest contact',result='PASS')
        except Exception as e:log('features','FAQ/contact',result='FAIL',error=str(e).splitlines()[0])
        customer()
        for i,path in [(19,'/book/aurora/time'),(22,'/checkout/demo-held'),(23,'/checkout/demo-held/identity'),(26,'/booking/demo-rejected/status'),(27,'/checkout/demo-expired/expired'),(28,'/booking/demo-confirmed/confirmation'),(29,'/account'),(30,'/account/bookings'),(31,'/account/bookings/demo-confirmed'),(32,'/account/payments'),(33,'/account/transactions'),(34,'/account/invoices'),(35,'/account/invoices/demo-confirmed'),(36,'/account/identity'),(37,'/account/loyalty'),(38,'/account/rewards'),(39,'/account/referrals'),(40,'/account/offers'),(41,'/account/notifications'),(42,'/account/profile'),(43,'/account/security'),(44,'/account/preferences'),(45,'/account/support'),(47,'/account/not-a-screen')]:
            try:goto(path);heading();log('screens',f'C{i:02}',path=path,result='PASS',heading=page.get_by_role('heading',level=1).first.inner_text())
            except Exception as e:log('screens',f'C{i:02}',path=path,result='FAIL',error=str(e).splitlines()[0])
        for path,selector in [('/','h1'),('/rooms','.room-card'),('/rooms/aurora/availability','.slots-grid'),('/book/aurora/time','.slots-grid'),('/checkout/demo-held','.hold-banner'),('/account/invoices/demo-confirmed','.invoice-sheet'),('/account/bookings','.booking-list-item')]:
            goto(path);expect(page.locator(selector).first).to_be_visible()
            for width in [360,390,768,1024,1440,1920]:
                try:check_width(width);log('responsive',path,width=width,result='PASS'); 
                except Exception as e:log('responsive',path,width=width,result='FAIL',error=str(e).splitlines()[0])
                if width in (360,768) and path in ('/','/book/aurora/time','/account/invoices/demo-confirmed'):screenshot('view-'+path.strip('/').replace('/','-')+f'-{width}.png')
            check_width(1440)
        # Print output through Chromium PDF rendering, not physical printing.
        goto('/account/invoices/demo-confirmed');expect(page.locator('.invoice-sheet')).to_be_visible();page.pdf(path=str(D/'print-invoice.pdf'),format='A4',print_background=True);log('features','print CSS render',result='PASS')
        # Admin inventory: every module text, rows, search-empty, details, small viewport; special core views inspected separately.
        admin()
        mods_src=(ROOT/'src/domain/modules.ts').read_text();mods=json.loads(mods_src[mods_src.index('[',mods_src.index('= [')+2):].rstrip().removesuffix(';'))
        expect(page.locator('.admin-navigation a')).to_have_count(39)
        for m in mods:
            try:
                nav=page.locator('.admin-navigation a[href="'+m['path']+'"]');expect(nav).to_have_count(1)
                nav.click();expect(page.get_by_role('heading',name='Business dashboard' if m['id']=='A01' else m['name'],level=1,exact=True)).to_be_visible();expect(page.locator('tbody tr').first).to_be_visible()
                assert page.url.endswith(m['path'])
                interaction='record rows/linked view'
                search=page.get_by_label('Search module records')
                if search.count():
                    search.fill('NO_SUCH_FICTIONAL_RECORD');expect(page.get_by_text('No matching records',exact=True)).to_be_visible();page.locator('.table-card').get_by_role('button',name='Clear filters',exact=True).click();expect(page.locator('tbody tr').first).to_be_visible()
                    page.get_by_role('button',name='Details',exact=True).first.click();expect(page.get_by_role('dialog')).to_be_visible()
                    # Exercise modal close with Escape and visible focus on a keyboard Tab.
                    page.keyboard.press('Tab');assert page.evaluate('document.activeElement!==document.body')
                    page.keyboard.press('Escape');expect(page.get_by_role('dialog')).to_have_count(0)
                    interaction='search/empty/reset/detail dialog/keyboard close'
                elif m['id']=='A16':
                    page.get_by_role('link',name='Review details').first.click();expect(page.get_by_text('Submitted payment proof',exact=True)).to_be_visible();goto(m['path']);heading();interaction='review detail'
                elif m['id']=='A17':
                    page.get_by_role('link',name='View invoice').first.click();expect(page.locator('.invoice-sheet')).to_be_visible();goto(m['path']);heading();interaction='invoice detail'
                else:
                    page.get_by_role('link',name='Open review queue').click();heading();goto(m['path']);heading();interaction='dashboard drill-down'
                check_width(360);check_width(1440)
                log('modules',m['id'],name=m['name'],path=m['path'],result='PASS',interaction=interaction,widths='360/1440')
            except Exception as e:
                log('modules',m['id'],name=m['name'],path=m['path'],result='FAIL',error=str(e).splitlines()[0]);page.keyboard.press('Escape');page.set_viewport_size({'width':1440,'height':960});goto('/admin/dashboard');heading()
        for path,selector in [('/admin/dashboard','tbody tr'),('/admin/payment-verification/demo-pending','.booking-grid'),('/admin/finance','.business-extension'),('/admin/invoices/demo-confirmed','.invoice-sheet'),('/admin/advertisements','tbody tr')]:
            goto(path);expect(page.locator(selector).first).to_be_visible()
            for w in [360,390,768,1024,1440,1920]:
                try:check_width(w);log('responsive',path,width=w,result='PASS')
                except Exception as e:log('responsive',path,width=w,result='FAIL',error=str(e).splitlines()[0])
                if w in (360,768,1920) and path in ('/admin/dashboard','/admin/finance','/admin/payment-verification/demo-pending'):screenshot('view-'+path.strip('/').replace('/','-')+f'-{w}.png')
            check_width(1440)
        # Linked public enquiry and representative activate/deactivate and reward redemption tests.
        try:
            goto('/admin/support');page.get_by_label('Search module records').fill('Final demo contact');expect(page.get_by_text('Final demo contact',exact=True)).to_be_visible();log('features','Guest contact admin linkage',result='PASS')
            goto('/admin/advertisements');page.get_by_role('button',name='Details',exact=True).first.click();click('Edit fictional record');page.get_by_role('dialog').locator('select').first.select_option('Inactive');click('Save fictional record');expect(page.get_by_role('dialog')).to_have_count(0)
            goto('/');expect(page.get_by_role('heading',name='Private cinema evenings',exact=True)).to_have_count(0);log('features','Ad deactivation',result='PASS')
            goto('/admin/rewards');click('New fictional record');page.get_by_label('Record name').fill('Demo mini reward');page.get_by_label('Category').fill('Reward');page.get_by_label('Illustrative point cost').fill('20');page.get_by_role('dialog').locator('select').first.select_option('Active');click('Save fictional record');expect(page.get_by_text('Demo mini reward',exact=True)).to_be_visible()
            customer();goto('/account/rewards');card=page.locator('.info-card').filter(has=page.get_by_role('heading',name='Demo mini reward'));expect(card).to_be_visible();page.once('dialog',lambda d:d.accept());card.get_by_role('button',name='Redeem demo reward').click();expect(page.get_by_role('heading',name='Redemption history')).to_be_visible();log('features','Affordable reward redemption',result='PASS')
        except Exception as e:log('features','P1 supplementary actions',result='FAIL',error=str(e).splitlines()[0])
        b.close()
try:run()
finally:
    (D/'inventory-results.json').write_text(json.dumps(results,indent=2))
    srv.terminate()
    try:srv.communicate(timeout=4)
    except subprocess.TimeoutExpired:srv.kill()
    print('SUMMARY', {k:len(v) for k,v in results.items()},flush=True)
    if any(x.get('result')=='FAIL' for v in results.values() for x in v if isinstance(x,dict)) or results['page_errors']:raise SystemExit(1)
