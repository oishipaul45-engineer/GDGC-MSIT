"""Production SPA server: same-origin API and built Vite assets."""
from pathlib import Path
from fastapi import HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from backend.main import app
DIST=(Path(__file__).resolve().parents[1]/'frontend'/'dist').resolve()
if not (DIST/'index.html').is_file():
    raise RuntimeError('Build frontend with npm run build first')
app.mount('/assets',StaticFiles(directory=DIST/'assets'),name='assets')
@app.get('/{path:path}',include_in_schema=False)
def spa(path:str):
    if path=='api' or path.startswith('api/'):
        raise HTTPException(404,'Not found')
    p=(DIST/path).resolve()
    if not p.is_relative_to(DIST):raise HTTPException(404,'Not found')
    if p.is_file():return FileResponse(p)
    if Path(path).suffix:raise HTTPException(404,'Asset not found')
    return FileResponse(DIST/'index.html',headers={'Cache-Control':'no-cache'})
