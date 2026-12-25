import os
import runpy
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from openai.resources.responses import Responses


class SampleTest(unittest.TestCase):
    @patch.dict(os.environ, {}, clear=True)
    @patch.object(Responses, "create")
    def test_loads_key_from_project_root_before_request(self, create):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            script = root / "src/sample.py"
            script.parent.mkdir()
            script.write_bytes((Path(__file__).resolve().parents[1] / "src/sample.py").read_bytes())
            (root / ".env").write_text("OPENAI_API_KEY=test-key\n")
            result = runpy.run_path(str(script))
            self.assertEqual(result["client"].api_key, "test-key")
            create.assert_called_once()
