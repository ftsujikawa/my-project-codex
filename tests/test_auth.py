# tests/test_auth.py
from src.auth_service import AuthService
def test_register_user_success():
    """新規ユーザーが正常に登録できる"""
    auth_service = AuthService()
    result = auth_service.register(
        email="test@example.com",
        password="SecurePass123!",
    )
    assert result.success is True
    assert result.user.email == "test@example.com"
    