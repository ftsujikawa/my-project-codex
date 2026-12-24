import pytest

from src.auth_service import AuthService


@pytest.mark.e2e
def test_user_can_complete_registration_flow_and_is_not_registered_twice() -> None:
    auth_service = AuthService()

    registration = auth_service.register(
        email="e2e@example.com",
        password="SecurePass123!",
    )
    duplicate_registration = auth_service.register(
        email="e2e@example.com",
        password="AnotherPass456!",
    )

    assert registration.success is True
    assert registration.user is not None
    assert registration.user.email == "e2e@example.com"
    assert duplicate_registration.success is False
    assert duplicate_registration.error == "Email already exists"
