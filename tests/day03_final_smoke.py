"""Compiled release smoke after final CSS refinement. Chromium + Python Playwright optional."""
import os, time, urllib.request, subprocess
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parents[1];os.chdir(ROOT);D=ROOT/'docs/evidence/day03'
base='http://127.0.0.1:4188'
srv=subprocess.Popen(['node','node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4188'],stdout=subprocess.DEVNULL,stderr=subprocess.STDOUT)
try:
 for _ in range(60):
  try:urllib.request.urlopen(base,timeout=1).close();break
  except Exception:time.sleep(.35)
 else:raise RuntimeError('Preview did not start')
 with sync_playwright() as p:
  options={'headless':True,'args':['--no-sandbox','--no-zygote','--disable-dev-shm-usage']}
  if os.getenv('CHROMIUM_PATH'):options['executable_path']=os.getenv('CHROMIUM_PATH')
  b=p.chromium.launch(**options);page=b.new_page(viewport={'width':1440,'height':960},color_scheme='light')
  errors=[];external=[];console=[]
  page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:console.append(m.text) if m.type=='error' else None);page.on('request',lambda r:external.append(r.url) if not r.url.startswith((base,'blob:','data:','about:')) else None)
  def goto(path):page.goto(base+path,wait_until='domcontentloaded')
  def shot(name):page.wait_for_timeout(300);page.screenshot(path=str(D/name),timeout=10000)
  def width(w):
   page.set_viewport_size({'width':w,'height':900 if w>=768 else 844});page.wait_for_timeout(180);assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
  goto('/');expect(page.locator('.room-card')).to_have_count(3);assert page.evaluate('navigator.serviceWorker.controller !== null');page.wait_for_timeout(650)
  assert page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()")=='#935e17'
  shot('final-home-desktop.png');width(360);shot('final-home-mobile.png');width(1024);width(1440)
  page.get_by_role('button',name='Theme: system; cycle theme').click();expect(page.locator('html')).to_have_attribute('data-theme','light');page.get_by_role('button',name='Theme: light; cycle theme').click();expect(page.locator('html')).to_have_attribute('data-theme','dark');page.reload(wait_until='domcontentloaded');expect(page.locator('html')).to_have_attribute('data-theme','dark');page.wait_for_timeout(600);shot('final-home-dark.png');page.get_by_role('button',name='Theme: dark; cycle theme').click();expect(page.locator('html')).to_have_attribute('data-theme','light')
  goto('/login');page.get_by_label('Demo email').fill('asha@example.test');page.get_by_label('Demo password').fill('demo1234');page.get_by_role('button',name='Sign in',exact=True).click();expect(page.get_by_role('heading',name='Welcome, Asha Demo')).to_be_visible();expect(page.locator('.account-hold-card')).to_be_visible()
  shot('final-account.png');goto('/booking/demo-confirmed/confirmation');expect(page.get_by_role('heading',name='Booking confirmed')).to_be_visible();page.evaluate("window.print=()=>{window.__printClicked=true}");page.get_by_role('button',name='Print confirmation').click();assert page.evaluate('window.__printClicked===true');page.pdf(path=str(D/'print-confirmation.pdf'),format='A4',print_background=True)
  goto('/account/invoices/demo-confirmed');expect(page.locator('.invoice-sheet')).to_be_visible();page.pdf(path=str(D/'print-invoice-final.pdf'),format='A4',print_background=True);width(360);shot('final-invoice-mobile.png');width(1440)
  goto('/admin/login');page.get_by_role('button',name='Enter as super administrator').click();expect(page.get_by_role('heading',name='Business dashboard')).to_be_visible();expect(page.locator('.admin-navigation a')).to_have_count(39);shot('final-dashboard.png')
  goto('/admin/customers');expect(page.get_by_role('heading',name='Customer Account Management',level=1)).to_be_visible();opener=page.get_by_role('button',name='Details',exact=True).first;opener.click();expect(page.get_by_role('dialog')).to_be_visible();page.keyboard.press('Escape');expect(page.get_by_role('dialog')).to_have_count(0);expect(opener).to_be_focused();width(360);shot('final-customer-module-mobile.png');width(1440)
  goto('/admin/reports');expect(page.get_by_role('heading',name='Reports and Analytics',level=1)).to_be_visible();width(360);shot('final-reports-mobile.png');width(1440)
  goto('/admin/finance');expect(page.get_by_role('heading',name='Financial Management')).to_be_visible();shot('final-finance.png');width(768);shot('final-finance-tablet.png')
  assert not errors,errors;assert not external,external
  print('PASS final compiled release, live local Service Worker, contrast token, 360/768/1024/1440 smoke, theme persistence, account countdown, printed invoice/confirmation, dialog Escape and focus return, 39 admin links, customer and reports modules mobile; zero uncaught page errors and zero external browser requests.')
  print('Console error messages in happy-path smoke:',console)
  b.close()
finally:
 srv.terminate()
 try:srv.communicate(timeout=4)
 except subprocess.TimeoutExpired:srv.kill()
