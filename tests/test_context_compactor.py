import os
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from scripts import context_compactor


class ContextCompactorTests(unittest.TestCase):
    @patch.object(context_compactor, "OpenAI")
    def test_short_history_skips_client(self, client):
        messages = [{"role": "user", "content": "hello"}]
        self.assertIs(context_compactor.compact(messages), messages)
        client.assert_not_called()

    @patch.dict(os.environ, {}, clear=True)
    @patch.object(context_compactor, "OpenAI")
    def test_long_history_loads_project_key_before_client_creation(self, client):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / ".env").write_text("OPENAI_API_KEY=test-key\n")

            def create_client():
                self.assertEqual(os.environ["OPENAI_API_KEY"], "test-key")
                return client.return_value

            client.side_effect = create_client
            client.return_value.responses.create.return_value.output_text = "summary"
            script = root / "scripts" / "context_compactor.py"
            with patch.object(context_compactor, "__file__", str(script)):
                context_compactor.compact([{"role": "user", "content": "a" * 60_000}])
            client.assert_called_once()
