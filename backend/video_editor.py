import asyncio
import json
import shutil
import subprocess
import tempfile
from pathlib import Path
from typing import Optional, Tuple


def _get_ffmpeg_exe() -> Optional[str]:
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return None


def _parse_edit_spec(raw_edit: str) -> Optional[dict]:
    if not raw_edit:
        return None
    try:
        spec = json.loads(raw_edit) if isinstance(raw_edit, str) else raw_edit
        return spec if isinstance(spec, dict) else None
    except Exception:
        return None


def _run_ffmpeg_sync(content: bytes, orig_ext: str, spec: dict) -> Optional[Tuple[bytes, str, str]]:
    ffmpeg_exe = _get_ffmpeg_exe()
    if not ffmpeg_exe:
        print("[video_editor] ffmpeg binary not found; skipping server edit")
        return None

    mute = bool(spec.get("mute"))
    rotate = int(spec.get("rotate") or 0) % 360
    if rotate not in (0, 90, 180, 270):
        rotate = 0

    crop_cfg = spec.get("crop")
    has_crop = False
    cx = cy = 0.0
    cw = ch = 1.0
    if isinstance(crop_cfg, dict):
        try:
            cx = max(0.0, min(0.95, float(crop_cfg.get("x", 0.0))))
            cy = max(0.0, min(0.95, float(crop_cfg.get("y", 0.0))))
            cw = max(0.05, min(1.0 - cx, float(crop_cfg.get("w", 1.0))))
            ch = max(0.05, min(1.0 - cy, float(crop_cfg.get("h", 1.0))))
            if cx > 0.008 or cy > 0.008 or cw < 0.992 or ch < 0.992:
                has_crop = True
        except Exception:
            has_crop = False

    trim_cfg = spec.get("trim")
    has_trim = False
    t_start = 0.0
    t_dur = 0.0
    if isinstance(trim_cfg, dict):
        try:
            s = max(0.0, float(trim_cfg.get("start", 0.0)))
            e = max(0.0, float(trim_cfg.get("end", 0.0)))
            if e > s + 0.15:
                t_start = s
                t_dur = e - s
                has_trim = True
        except Exception:
            has_trim = False

    quality = 0
    try:
        q_val = int(spec.get("quality") or 0)
        if q_val in (360, 480, 720, 1080):
            quality = q_val
    except Exception:
        quality = 0

    if not (mute or has_crop or has_trim or rotate or quality):
        return None

    safe_ext = orig_ext if (orig_ext and orig_ext.startswith(".") and len(orig_ext) <= 6) else ".mp4"

    with tempfile.TemporaryDirectory(prefix="tc_ve_") as tmpdir:
        in_path = Path(tmpdir) / f"in{safe_ext}"
        out_path = Path(tmpdir) / "out.mp4"
        in_path.write_bytes(content)

        # Ultra-fast lossless path when ONLY muting (no crop, no rotate, no trim, no quality downscale)
        if mute and not has_crop and not has_trim and rotate == 0 and quality == 0:
            fast_cmd = [
                ffmpeg_exe,
                "-y",
                "-i",
                str(in_path),
                "-c:v",
                "copy",
                "-an",
                "-movflags",
                "+faststart",
                str(out_path),
            ]
            res = subprocess.run(fast_cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=60)
            if res.returncode == 0 and out_path.exists() and out_path.stat().st_size > 0:
                return out_path.read_bytes(), ".mp4", "video/mp4"

        # Full filtergraph path (Crop / Rotate / Trim / Mute fallback)
        vf_filters = []
        if rotate == 90:
            vf_filters.append("transpose=1")
        elif rotate == 180:
            vf_filters.append("transpose=1,transpose=1")
        elif rotate == 270:
            vf_filters.append("transpose=2")

        if has_crop:
            vf_filters.append(
                f"crop='max(2,trunc(iw*{cw:.6f}/2)*2)':'max(2,trunc(ih*{ch:.6f}/2)*2)':'trunc(iw*{cx:.6f}/2)*2':'trunc(ih*{cy:.6f}/2)*2'"
            )

        max_dim = quality if quality > 0 else 1280
        vf_filters.append(
            f"scale='if(gt(max(iw,ih),{max_dim}),trunc(iw*{max_dim}/max(iw,ih)/2)*2,trunc(iw/2)*2)':'if(gt(max(iw,ih),{max_dim}),trunc(ih*{max_dim}/max(iw,ih)/2)*2,trunc(ih/2)*2)'"
        )

        cmd = [ffmpeg_exe, "-y"]
        if has_trim and t_start > 0.01:
            cmd.extend(["-ss", f"{t_start:.3f}"])
        cmd.extend(["-i", str(in_path)])
        if has_trim and t_dur > 0.15:
            cmd.extend(["-t", f"{t_dur:.3f}"])

        cmd.extend(
            [
                "-vf",
                ",".join(vf_filters),
                "-c:v",
                "libx264",
                "-preset",
                "ultrafast",
                "-crf",
                "24",
                "-pix_fmt",
                "yuv420p",
                "-movflags",
                "+faststart",
            ]
        )

        if mute:
            cmd.append("-an")
        else:
            cmd.extend(["-c:a", "aac", "-b:a", "96k"])

        cmd.append(str(out_path))

        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=120)
        if res.returncode == 0 and out_path.exists() and out_path.stat().st_size > 0:
            return out_path.read_bytes(), ".mp4", "video/mp4"

        err_tail = (res.stderr or b"").decode("utf-8", errors="ignore")[-400:]
        print(f"[video_editor] ffmpeg failed (rc={res.returncode}): {err_tail}")
        return None


async def process_video_edit(
    content: bytes, orig_ext: str, raw_edit: str
) -> Optional[Tuple[bytes, str, str]]:
    spec = _parse_edit_spec(raw_edit)
    if not spec:
        return None
    try:
        return await asyncio.to_thread(_run_ffmpeg_sync, content, orig_ext, spec)
    except Exception as e:
        print(f"[video_editor] process_video_edit error: {e}")
        return None
