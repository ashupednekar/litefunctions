"""Bootstrap Istio regression checks for chart/install.sh.

Run: python3 -m unittest discover -s chart/tests.

The script's ensure_istio() path is exercised with stub kubectl, istioctl,
mkcert, and id binaries so no cluster or network access is required.
"""

import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


CHART = Path(__file__).resolve().parents[1]
INSTALLER = CHART / "install.sh"

KUBECTL_STUB = """#!/bin/sh
printf 'kubectl %s\\n' "$*" >> "$STUB_LOG"
case " $* " in
  *" get deployment istiod "*)
    if [ -f "$STUB_STATE/istiod" ] || [ -f "$STUB_STATE/installed" ]; then
      echo "deployment.apps/istiod"
      exit 0
    fi
    case " $* " in
      *" --ignore-not-found "*) exit 0 ;;
      *) exit 1 ;;
    esac
    ;;
esac
case " $* " in
  *" get "*istio-ingressgateway*)
    if [ -f "$STUB_STATE/legacy-gateway" ]; then
      echo "deployment.apps/istio-ingressgateway"
    fi
    ;;
esac
exit 0
"""

ISTIOCTL_STUB = """#!/bin/sh
printf 'istioctl %s\\n' "$*" >> "$STUB_LOG"
touch "$STUB_STATE/installed"
exit 0
"""

MKCERT_STUB = """#!/bin/sh
printf 'mkcert %s\\n' "$*" >> "$STUB_LOG"
exit 0
"""

ID_STUB = """#!/bin/sh
case "$1" in
  -u) echo 1000 ;;
  -g) echo 1000 ;;
  *) exec /usr/bin/id "$@" ;;
esac
"""


class IstioBootstrapTests(unittest.TestCase):
    def setUp(self):
        self.tmp = Path(tempfile.mkdtemp(prefix="litefunctions-install-test-"))
        self.addCleanup(shutil.rmtree, self.tmp, True)
        self.bin_dir = self.tmp / "bin"
        self.bin_dir.mkdir()
        self.state = self.tmp / "state"
        self.state.mkdir()
        self.log = self.tmp / "calls.log"
        self.kubeconfig = self.tmp / "kubeconfig"
        self.kubeconfig.write_text("apiVersion: v1\n")
        for name, script in {
            "kubectl": KUBECTL_STUB,
            "istioctl": ISTIOCTL_STUB,
            "mkcert": MKCERT_STUB,
            "id": ID_STUB,
        }.items():
            path = self.bin_dir / name
            path.write_text(script)
            path.chmod(0o755)

    def run_mkcert_action(self):
        env = dict(os.environ)
        env.update(
            {
                "PATH": f"{self.bin_dir}:{env['PATH']}",
                "STUB_LOG": str(self.log),
                "STUB_STATE": str(self.state),
                "KUBECONFIG": str(self.kubeconfig),
                "HOME": str(self.tmp),
            }
        )
        result = subprocess.run(
            ["sh", str(INSTALLER), "mkcert"],
            env=env,
            capture_output=True,
            text=True,
            timeout=60,
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        return self.log.read_text().splitlines()

    def test_fresh_install_uses_minimal_profile(self):
        calls = self.run_mkcert_action()
        istioctl_calls = [call for call in calls if call.startswith("istioctl ")]
        self.assertEqual(len(istioctl_calls), 1, calls)
        self.assertIn("--set profile=minimal", istioctl_calls[0])
        self.assertNotIn("profile=default", istioctl_calls[0])

    def test_existing_istiod_prunes_standalone_ingressgateway(self):
        (self.state / "istiod").touch()
        (self.state / "legacy-gateway").touch()
        calls = self.run_mkcert_action()
        self.assertFalse([call for call in calls if call.startswith("istioctl ")], calls)
        deletes = [call for call in calls if " delete " in call]
        self.assertEqual(len(deletes), 1, calls)
        self.assertIn("-n istio-system", deletes[0])
        self.assertIn("app=istio-ingressgateway", deletes[0])

    def test_existing_istiod_without_standalone_gateway_is_left_alone(self):
        (self.state / "istiod").touch()
        calls = self.run_mkcert_action()
        self.assertFalse([call for call in calls if call.startswith("istioctl ")], calls)
        self.assertFalse([call for call in calls if " delete " in call], calls)


if __name__ == "__main__":
    unittest.main()
