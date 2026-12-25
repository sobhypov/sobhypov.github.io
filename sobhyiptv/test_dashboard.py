"""Smoke test against a local in-memory Supabase double."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
client = """
window.created = [];
window.supabase = {createClient: () => ({
  auth: {getSession:async()=>({data:{session:{}}})},
  rpc: async(name,p) => {
    if(name==='admin_create_license') {
      created.push(p);
      if(created.length===window.failAt) return {error:{message:'test failure'}};
      return {data:{id:String(created.length),code:'test'}};
    }
    return {data:name==='claim_admin'?true:{}};
  },
  from: name => {
    var data=name==='devices'?[{id:'a',last_seen:new Date().toISOString()},{id:'b'}]:[];
    return {select(){return this},order(){return this},limit(){return this},
            then(resolve){return Promise.resolve({data}).then(resolve)}};
  }
})};
"""
def handle(route):
    url = route.request.url
    if url.endswith('/vendor/supabase.js'):
        route.fulfill(body=client, content_type='application/javascript')
    elif url.startswith('http://localhost/'):
        path = root / url.split('http://localhost/')[1]
        if path.is_file() and root in path.resolve().parents:
            route.fulfill(path=path)
        else:
            route.abort()
    else:
        route.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=which('chromium'))
    p = browser.new_page()
    p.set_default_timeout(4000)
    errors = []
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',handle)
    p.on('dialog',lambda dialog:dialog.accept())
    p.goto('http://localhost/dashboard/index.html')
    p.click('[data-t="tvs"]')
    p.select_option('#device-filter','online')
    assert p.locator('[data-dev]').count()==1
    p.click('[data-t="codes"]')
    p.click('#c-trial')
    p.fill('#c-count','3')
    p.click('#c-go')
    p.wait_for_function("created.length===3")
    assert p.evaluate("created.every(p=>p.p_days===1 && p.p_plan==='custom')")
    p.evaluate("window.failAt=5")
    p.fill('#c-count','4')
    p.click('#c-go')
    p.wait_for_function("created.length===5 && !document.querySelector('#c-go').disabled")
    assert p.evaluate("created.length") == 5
    assert not errors, errors
    print('PASS device filters, trial batch and partial failure')
    browser.close()
