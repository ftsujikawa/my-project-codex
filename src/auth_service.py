# src/auth_service.py
from dataclasses import dataclass
from typing import Protocol

import bcrypt


@dataclass
class User:
    email: str
    password_hash: str


@dataclass
class RegisterResult:
    success: bool
    user: User | None = None
    error: str | None = None


class UserRepository(Protocol):
    def exists(self, email: str) -> bool: ...
    def create(self, email: str, password_hash: str) -> User: ...


class InMemoryUserRepository:
    def __init__(self) -> None:
        self._users: dict[str, User] = {}

    def exists(self, email: str) -> bool:
        return email in self._users

    def create(self, email: str, password_hash: str) -> User:
        user = User(email=email, password_hash=password_hash)
        self._users[email] = user
        return user


class AuthService:
    def __init__(self, user_repository: UserRepository | None = None):
        self._user_repo = user_repository or InMemoryUserRepository()

    def register(self, email: str, password: str) -> RegisterResult:
        """新規ユーザーを登録する"""
        if self._user_repo.exists(email):
            return RegisterResult(success=False, error="Email already exists")
        hashed = self._hash_password(password)
        user = self._user_repo.create(email=email, password_hash=hashed)
        return RegisterResult(success=True, user=user)

    def _hash_password(self, password: str) -> str:
        return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
