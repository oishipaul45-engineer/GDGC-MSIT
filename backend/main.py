import os
import time
import secrets
import hashlib
import getpass
import sys
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request, Response
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from pwdlib import PasswordHash
from sqlalchemy import create_engine, String, Integer, ForeignKey, select, text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker

DB = Path(os.getenv("GDGC_DB_PATH", str(Path(__file__).parent / "gdgc.db"))).resolve()
DB.parent.mkdir(parents=True, exist_ok=True)

database_url = os.getenv("DATABASE_URL", "").strip()

if database_url:
    if database_url.startswith("postgresql://"):
        database_url = "postgresql+psycopg://" + database_url[len("postgresql://"):]
    elif database_url.startswith("postgres://"):
        database_url = "postgresql+psycopg://" + database_url[len("postgres://"):]
    engine = create_engine(database_url, pool_pre_ping=True)
elif os.getenv("RENDER") == "true":
    raise RuntimeError("DATABASE_URL is required on Render for persistent storage")
else:
    engine = create_engine(
        f"sqlite:///{DB.as_posix()}",
        connect_args={"check_same_thread": False}
    )

SessionLocal = sessionmaker(bind=engine)
hasher = PasswordHash.recommended()
dummy_hash = hasher.hash(secrets.token_urlsafe(32))
COOKIE = "gdgc_session"
SESSION_TTL = 86400

class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(255), unique=True)
    password: Mapped[str] = mapped_column(String(512))
    college: Mapped[str] = mapped_column(String(150))
    department: Mapped[str] = mapped_column(String(100))
    year: Mapped[str] = mapped_column(String(20))
    domain: Mapped[str] = mapped_column(String(100))
    role: Mapped[str] = mapped_column(String(20), default="member")
    created_at: Mapped[int] = mapped_column(Integer)

class LoginSession(Base):
    __tablename__ = "sessions"

    token: Mapped[str] = mapped_column(String(64), primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    expires: Mapped[int] = mapped_column(Integer)

Base.metadata.create_all(engine)

class Login(BaseModel):
    model_config = ConfigDict(extra="forbid")
    email: EmailStr
    password: str = Field(min_length=10, max_length=128)

class Register(Login):
    name: str = Field(min_length=2, max_length=120)
    college: str = Field(min_length=2, max_length=150)
    department: str = Field(min_length=2, max_length=100)
    year: str = Field(min_length=1, max_length=20)
    domain: str = Field(min_length=2, max_length=100)

app = FastAPI(title="GDGC MSIT API", version="1.0")

ALLOWED_ORIGINS = set(os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,http://127.0.0.1:8000"
).split(","))

render_url = os.getenv("RENDER_EXTERNAL_URL", "").strip().rstrip("/")
if render_url:
    ALLOWED_ORIGINS.add(render_url)
ALLOWED_ORIGINS.add("https://gdgc-msit.onrender.com")

@app.middleware("http")
async def check_origin(request: Request, call_next):
    origin = request.headers.get("origin")
    if request.method in {"POST", "PUT", "PATCH", "DELETE"}:
        if origin and origin not in ALLOWED_ORIGINS:
            from fastapi.responses import JSONResponse
            return JSONResponse(
                {"detail": "Origin not allowed"}, status_code=403
            )
    return await call_next(request)

def public_user(user):
    return {
        "id": user.id,
        "name": user.name,
        "email": user.email,
        "college": user.college,
        "department": user.department,
        "year": user.year,
        "domain": user.domain,
        "role": user.role,
        "created_at": user.created_at
    }

def digest(token):
    return hashlib.sha256(token.encode()).hexdigest()

def issue_session(db, user, response):
    token = secrets.token_urlsafe(48)

    db.add(LoginSession(
        token=digest(token),
        user_id=user.id,
        expires=int(time.time()) + SESSION_TTL
    ))
    db.commit()

    response.set_cookie(
        COOKIE, token,
        httponly=True,
        samesite="lax",
        secure=os.getenv("COOKIE_SECURE") == "1",
        max_age=SESSION_TTL,
        path="/"
    )

    return public_user(user)

def authenticate(request, db):
    token = request.cookies.get(COOKIE)

    if not token:
        raise HTTPException(401, "Please log in")

    session = db.get(LoginSession, digest(token))

    if not session or session.expires <= time.time():
        raise HTTPException(401, "Session expired")

    user = db.get(User, session.user_id)

    if not user:
        raise HTTPException(401, "Invalid account")

    return user

@app.get("/api/health")
def health():
    with SessionLocal() as db:
        db.execute(text("SELECT 1"))

    return {
        "status": "online",
        "database": "connected",
        "database_engine": engine.dialect.name,
        "project": "GDGC MSIT - THE /NEXT COLLECTIVE"
    }

@app.post("/api/auth/register", status_code=201)
def register(data: Register, response: Response):
    with SessionLocal() as db:
        values = data.model_dump(exclude={"password"})
        values["email"] = str(data.email).lower()

        user = User(
            **values,
            password=hasher.hash(data.password),
            role="member",
            created_at=int(time.time())
        )

        db.add(user)

        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise HTTPException(409, "Email already registered")

        return issue_session(db, user, response)

def login_account(data, response, role):
    with SessionLocal() as db:
        user = db.scalar(select(User).where(
            User.email == str(data.email).lower()
        ))

        valid = hasher.verify(
            data.password,
            user.password if user else dummy_hash
        )

        if not valid or not user or user.role != role:
            raise HTTPException(401, "Invalid credentials")

        return issue_session(db, user, response)

@app.post("/api/auth/login")
def login(data: Login, response: Response):
    return login_account(data, response, "member")

@app.post("/api/admin/login")
def admin_login(data: Login, response: Response):
    return login_account(data, response, "admin")

@app.get("/api/auth/me")
def me(request: Request):
    with SessionLocal() as db:
        return public_user(authenticate(request, db))

@app.post("/api/auth/logout")
def logout(request: Request, response: Response):
    with SessionLocal() as db:
        token = request.cookies.get(COOKIE)

        if token:
            session = db.get(LoginSession, digest(token))
            if session:
                db.delete(session)
                db.commit()

    response.delete_cookie(COOKIE, path="/")
    return {"message": "Logged out"}

@app.get("/api/admin/members")
def members(request: Request):
    with SessionLocal() as db:
        admin = authenticate(request, db)

        if admin.role != "admin":
            raise HTTPException(403, "Admin access required")

        users = db.scalars(
            select(User)
            .where(User.role == "member")
            .order_by(User.created_at.desc())
        ).all()

        return {
            "total": len(users),
            "members": [public_user(u) for u in users]
        }

def create_admin():
    email = input("Admin email: ").strip().lower()
    password = getpass.getpass("Admin password: ")
    confirm = getpass.getpass("Confirm password: ")

    Login(email=email, password=password)

    if password != confirm:
        raise SystemExit("Passwords do not match")

    with SessionLocal() as db:
        if db.scalar(select(User).where(User.email == email)):
            raise SystemExit("Email already exists")

        db.add(User(
            name="GDGC Administrator",
            email=email,
            password=hasher.hash(password),
            college="MSIT",
            department="Administration",
            year="N/A",
            domain="Management",
            role="admin",
            created_at=int(time.time())
        ))

        db.commit()

    print("ADMIN ACCOUNT CREATED")

def provision_admin_from_env():
    """Optional, server-side provisioning; never exposed as a public endpoint."""
    email = os.getenv("GDGC_ADMIN_EMAIL", "").strip().lower()
    password = os.getenv("GDGC_ADMIN_PASSWORD", "")
    reset = os.getenv("GDGC_ADMIN_RESET") == "1"
    if not email and not password:
        return
    if not email or not password:
        print("ADMIN SETUP: both email and password are required", flush=True)
        return
    try:
        credentials = Login(email=email, password=password)
    except ValueError:
        print("ADMIN SETUP: invalid email or password length", flush=True)
        return
    email = str(credentials.email).lower()
    with SessionLocal() as db:
        existing = db.scalar(select(User).where(User.email == email))
        if existing:
            if existing.role != "admin":
                print("ADMIN SETUP: email belongs to a member; choose another email", flush=True)
                return
            if hasher.verify(password, existing.password):
                print("ADMIN SETUP: account already ready", flush=True)
                return
            if not reset:
                print("ADMIN SETUP: existing admin unchanged; explicit reset required", flush=True)
                return
            existing.password = hasher.hash(password)
            for session in db.scalars(select(LoginSession).where(LoginSession.user_id == existing.id)).all():
                db.delete(session)
            db.commit()
            print("ADMIN SETUP: password reset; old sessions revoked", flush=True)
            return
        db.add(User(
            name="GDGC Administrator", email=email,
            password=hasher.hash(password), college="MSIT",
            department="Administration", year="N/A",
            domain="Management", role="admin", created_at=int(time.time())
        ))
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            print("ADMIN SETUP: account already exists; check administrator credentials", flush=True)
            return
        print("ADMIN SETUP: account created", flush=True)


if __name__ != "__main__":
    provision_admin_from_env()


if __name__ == "__main__":
    if "--create-admin" in sys.argv:
        create_admin()
