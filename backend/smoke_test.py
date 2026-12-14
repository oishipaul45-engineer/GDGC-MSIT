"""End-to-end HTTP authentication test against a fresh, temporary SQLite DB."""
import json, os, socket, subprocess, sys, tempfile, time, urllib.request, urllib.error, http.cookiejar, sqlite3, secrets
from pathlib import Path
from contextlib import closing
ROOT=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    env=dict(os.environ,GDGC_DB_PATH=str(Path(tmp)/'qa.db'),COOKIE_SECURE='0')
    env.pop('DATABASE_URL', None)
    env.pop('RENDER', None)
    with socket.socket() as sock:
        sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
    base=f'http://127.0.0.1:{port}'
    password=secrets.token_urlsafe(22)
    admin_password=secrets.token_urlsafe(22)
    admin_email='qa-admin@example.com'
    member_email='qa-member@example.com'
    seed='''from backend.main import SessionLocal,User,hasher; import os,time\nwith SessionLocal() as db:\n db.add(User(name="QA Administrator",email=os.environ["QA_ADMIN"],password=hasher.hash(os.environ["QA_PASSWORD"]),college="MSIT",department="Admin",year="NA",domain="Management",role="admin",created_at=int(time.time())));db.commit()'''
    subprocess.run([sys.executable,'-c',seed],cwd=ROOT,env=dict(env,QA_ADMIN=admin_email,QA_PASSWORD=admin_password),check=True)
    def start():return subprocess.Popen([sys.executable,'-m','uvicorn','backend.main:app','--host','127.0.0.1','--port',str(port)],cwd=ROOT,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE)
    def client():return urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    member,admin,anonymous=client(),client(),client()
    def req(c,path,expected,data=None):
        r=urllib.request.Request(base+'/api'+path,data=json.dumps(data).encode() if data is not None else None,headers={'Content-Type':'application/json'})
        try:
            with c.open(r,timeout=8) as f:code=f.status;body=json.load(f)
        except urllib.error.HTTPError as e:code=e.code;body=json.load(e)
        if code!=expected:raise AssertionError(f'{path}: expected {expected}, got {code}: {body}')
        print(f'PASS {code} {path}');return body
    def ready(proc):
        for _ in range(60):
            if proc.poll() is not None:raise RuntimeError(proc.stderr.read().decode(errors='replace'))
            try:req(anonymous,'/health',200);return
            except urllib.error.URLError:time.sleep(.25)
        raise RuntimeError('Temporary API did not start')
    def stop(proc):
        proc.terminate()
        try:proc.communicate(timeout=10)
        except subprocess.TimeoutExpired:proc.kill();proc.communicate()
    proc=start()
    try:
        ready(proc)
        req(anonymous,'/admin/members',401)
        form=dict(name='QA Member',email=member_email,password=password,college='MSIT',department='CSE',year='2',domain='Web & App')
        result=req(member,'/auth/register',201,form);assert result['role']=='member' and 'password' not in result
        req(member,'/auth/register',409,form)
        req(anonymous,'/auth/register',422,dict(form,role='admin'))
        req(member,'/auth/me',200)
        req(member,'/admin/members',403)
        req(member,'/admin/login',401,dict(email=member_email,password=password))
        req(member,'/auth/logout',200,{})
        req(member,'/auth/me',401)
        req(member,'/auth/login',401,dict(email=member_email,password='incorrect-password'))
        req(member,'/auth/login',200,dict(email=member_email,password=password))
        req(admin,'/auth/login',401,dict(email=admin_email,password=admin_password))
        req(admin,'/admin/login',200,dict(email=admin_email,password=admin_password))
        records=req(admin,'/admin/members',200)['members'];assert len(records)==1 and records[0]['email']==member_email and 'password' not in records[0]
        with closing(sqlite3.connect(Path(tmp)/'qa.db')) as db:
            stored=db.execute('SELECT password FROM users WHERE email=?',(member_email,)).fetchone()[0];assert stored.startswith('$argon2') and password!=stored
        print('PASS password hashed in SQLite')
    finally:stop(proc)
    proc=start()
    try:
        ready(proc)
        req(client(),'/auth/login',200,dict(email=member_email,password=password))
        print('PASS registration persists after server restart')
    finally:stop(proc)
print('ALL AUTHENTICATION TESTS PASSED. No production or local member records changed.')
