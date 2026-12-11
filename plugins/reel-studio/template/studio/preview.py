"""Show a Reel Studio reel's latest change in Reel Studio without rendering it.

    python studio/preview.py "God of War Kratos"

Runs the same steps as a render (VO timing if needed, source check, staging, storyboard.json) and
stops before the render. The open Reel Studio preview reloads by itself. Run it after changing a
reel's beats, shots, script or voiceover; changes to Remotion code need nothing, they reload live.
"""
import os
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
APP = Path(os.environ.get("REEL_STUDIO_TOOLS", REPO / "tools"))


def main():
    if len(sys.argv) != 2:
        sys.exit('Usage: python studio/preview.py "<reel folder name>"')
    reel = REPO / sys.argv[1]
    if not (reel / "footage" / "storyboard.json").is_file():
        sys.exit(f"No Reel Studio reel named {sys.argv[1]!r} in {REPO}")
    sys.path.insert(0, str(APP))
    import storyboard  # Reel Studio's storyboard.py

    name, _ = storyboard.preview(REPO, reel, lambda msg: print(msg, flush=True))
    print(f"Reel Studio shows it now: http://127.0.0.1:8790/#{name}")


if __name__ == "__main__":
    main()
