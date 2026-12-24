from dataclasses import dataclass

import pytest

from src.auth_service import AuthService, User


@dataclass
class RecordingRepository:
    existing_emails: set[str]

    def __post_init__(self) -> None:
        self.created: list[tuple[str, str]] = []

    def exists(self, email: str) -> bool:
        return email in self.existing_emails

    def create(self, email: str, password_hash: str) -> User:
        self.created.append((email, password_hash))
        self.existing_emails.add(email)
        return User(email=email, password_hash=password_hash)


@pytest.mark.unit
def test_register_hashes_password_and_creates_user() -> None:
    repository = RecordingRepository(existing_emails=set())
    service = AuthService(repository)
    service._hash_password = lambda password: f"hashed:{password}"  # type: ignore[method-assign]

    result = service.register("new@example.com", "secret")

    assert result.success is True
    assert result.user == User("new@example.com", "hashed:secret")
    assert repository.created == [("new@example.com", "hashed:secret")]


@pytest.mark.unit
def test_register_rejects_duplicate_without_hashing_or_creating() -> None:
    repository = RecordingRepository(existing_emails={"existing@example.com"})
    service = AuthService(repository)

    def unexpected_hash(password: str) -> str:
        raise AssertionError("duplicate registration must not hash the password")

    service._hash_password = unexpected_hash  # type: ignore[method-assign]

    result = service.register("existing@example.com", "secret")

    assert result.success is False
    assert result.user is None
    assert result.error == "Email already exists"
    assert repository.created == []
