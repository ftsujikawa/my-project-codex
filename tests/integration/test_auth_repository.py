import bcrypt
import pytest

from src.auth_service import AuthService, InMemoryUserRepository


@pytest.mark.integration
def test_registration_persists_a_bcrypt_hash_in_repository() -> None:
    repository = InMemoryUserRepository()
    service = AuthService(repository)

    result = service.register("integration@example.com", "SecurePass123!")

    assert result.success is True
    assert result.user is not None
    assert result.user.password_hash != "SecurePass123!"
    assert bcrypt.checkpw(
        b"SecurePass123!", result.user.password_hash.encode()
    )
    assert repository.exists("integration@example.com") is True


@pytest.mark.integration
def test_duplicate_registration_is_rejected_across_service_instances() -> None:
    repository = InMemoryUserRepository()
    first_service = AuthService(repository)
    second_service = AuthService(repository)

    first_result = first_service.register("shared@example.com", "first")
    second_result = second_service.register("shared@example.com", "second")

    assert first_result.success is True
    assert second_result.success is False
    assert second_result.error == "Email already exists"
