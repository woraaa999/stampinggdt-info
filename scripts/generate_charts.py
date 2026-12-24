#!/usr/bin/env python3
"""Generate unique vector-crisp engineering charts (.webp) and 1200x630 OG images (.jpg) for stampinggdt.info."""
from __future__ import annotations

import argparse
import io
import json
import os
import urllib.request
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data" / "charts"
OUT_DIR = ROOT / "src" / "static" / "charts"

PALETTE = ["#0f766e", "#111827", "#be123c", "#0284c7", "#b45309"]


def _load_font(size: int, bold: bool = False):
    candidates = [
        "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in candidates:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def _save_responsive_webp(im_rgb: Image.Image, out_dir: Path, slug: str, max_total_bytes: int = 150 * 1024) -> tuple[Path, Path]:
    """Save 1200x675 (.webp) and 768x432 (-768w.webp) keeping combined weight <= max_total_bytes."""
    webp_1200 = out_dir / f"{slug}.webp"
    webp_768 = out_dir / f"{slug}-768w.webp"
    im_1200 = im_rgb.resize((1200, 675), Image.Resampling.LANCZOS)
    im_768 = im_rgb.resize((768, 432), Image.Resampling.LANCZOS)
    for q in (84, 78, 72, 66, 58):
        im_1200.save(webp_1200, format="WEBP", quality=q, method=6)
        im_768.save(webp_768, format="WEBP", quality=max(52, q - 2), method=6)
        if webp_1200.stat().st_size + webp_768.stat().st_size <= max_total_bytes:
            break
    return webp_1200, webp_768


def generate_cover_photo(subject: str, out_dir: Path, slug: str, sf_key: str | None = None) -> dict | None:
    """SiliconFlow free-first -> paid-fallback cover photography generator (never for data curves)."""
    key = (sf_key or os.environ.get("SILICONFLOW_API_KEY", "")).strip()
    if not key:
        return None
    out_dir.mkdir(parents=True, exist_ok=True)
    prompt = (
        f"Minimalist clean technical editorial photography of {subject}, "
        "precision stamped metal housing specimen on granite inspection table, studio light, "
        "no text, no numbers, no labels, no watermark, clean composition"
    )
    tiers = [
        ("free", "Kwai-Kolors/Kolors", "1024x1024", 20),
        ("free", "Tongyi-MAI/Z-Image-Turbo", "1280x720", 20),
        ("paid_fallback", "Qwen/Qwen-Image", "1328x747", 20),
    ]
    for tier, model, size_str, steps in tiers:
        try:
            req = urllib.request.Request(
                "https://api.siliconflow.cn/v1/images/generations",
                data=json.dumps({
                    "model": model,
                    "prompt": prompt,
                    "image_size": size_str,
                    "num_inference_steps": steps,
                }).encode("utf-8"),
                headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=90) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                img_url = data["images"][0]["url"]
            with urllib.request.urlopen(img_url, timeout=60) as img_resp:
                im = Image.open(io.BytesIO(img_resp.read())).convert("RGB")
            w, h = im.size
            target_h = int(w * 9 / 16)
            if target_h <= h:
                top = max(0, (h - target_h) // 2)
                im = im.crop((0, top, w, top + target_h))
            w1200, w768 = _save_responsive_webp(im, out_dir, slug)
            og_path = out_dir / f"{slug}-og.jpg"
            im.resize((1200, 630), Image.Resampling.LANCZOS).save(og_path, format="JPEG", quality=84, optimize=True)
            total_kb = round((w1200.stat().st_size + w768.stat().st_size) / 1024.0, 1)
            print(f"[SiliconFlow] tier={tier} model={model} size={size_str} -> {w1200.name}+{w768.name} ({total_kb} KB)")
            return {"tier": tier, "model": model, "size": size_str, "webp_1200": str(w1200), "webp_768": str(w768), "total_kb": total_kb}
        except Exception as exc:
            print(f"[SiliconFlow] tier={tier} model={model} failed: {exc}")
    return None


def render_chart(spec: dict, slug: str) -> tuple[Path, Path]:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    webp_path = OUT_DIR / f"{slug}.webp"
    og_path = OUT_DIR / f"{slug}-og.jpg"
    tmp_png = OUT_DIR / f"{slug}.tmp.png"

    plt.rcParams.update({"font.family": "DejaVu Sans", "axes.edgecolor": "#111827"})
    fig, ax = plt.subplots(figsize=(10.0, 5.625), dpi=120)
    fig.patch.set_facecolor("#ffffff")
    ax.set_facecolor("#fafaf9")

    chart_type = spec.get("chart_type", "bar")
    title = spec.get("chart_title", slug)
    xlabel = spec.get("x_label", "Dimension / Condition")
    ylabel = spec.get("y_label", "Tolerance / Capability")
    series = spec.get("series", [])

    if chart_type == "bar":
        cats = spec.get("x_values", [])
        x = np.arange(len(cats))
        n = max(1, len(series))
        w = 0.7 / n
        for idx, s in enumerate(series):
            vals = s.get("values", [])
            off = (idx - (n - 1) / 2.0) * w
            bars = ax.bar(x + off, vals, width=w * 0.9, label=s.get("name", f"Series {idx+1}"), color=PALETTE[idx % len(PALETTE)], alpha=0.92)
            for b in bars:
                h = b.get_height()
                ax.text(b.get_x() + b.get_width() / 2.0, h, f"{h:.2f}" if abs(h) < 10 else f"{h:.1f}", ha="center", va="bottom", fontsize=8.5, color="#111827")
        ax.set_xticks(x)
        ax.set_xticklabels(cats, fontsize=9)
    else:
        xv = spec.get("x_values", [])
        for idx, s in enumerate(series):
            ls = "--" if s.get("dashed") else "-"
            ax.plot(xv, s.get("values", []), linestyle=ls, linewidth=2.4, marker="^" if not s.get("dashed") and len(xv) <= 15 else None, markersize=4.5, label=s.get("name", f"Curve {idx+1}"), color=PALETTE[idx % len(PALETTE)])

    if "threshold" in spec and isinstance(spec["threshold"], dict):
        th = spec["threshold"]
        ax.axhline(th["value"], color="#be123c", linestyle=":", linewidth=1.8, label=th.get("label", "Target"))

    ax.set_title(title, fontsize=13, fontweight="bold", color="#111827", pad=12, loc="left")
    ax.set_xlabel(xlabel, fontsize=10, color="#374151")
    ax.set_ylabel(ylabel, fontsize=10, color="#374151")
    ax.grid(True, linestyle="-", linewidth=0.5, color="#d1d5db")
    ax.spines["top"].set_visible(False)
    ax.spines["right"].set_visible(False)
    if series:
        ax.legend(frameon=True, facecolor="#ffffff", edgecolor="#111827", fontsize=8.8)

    fig.text(0.99, 0.015, "stampinggdt.info | GD&T & CMM Metrology Reference", ha="right", va="bottom", fontsize=8, color="#4b5563")
    plt.tight_layout(rect=[0, 0.03, 1, 1])
    fig.savefig(tmp_png, dpi=120)
    plt.close(fig)

    with Image.open(tmp_png) as im:
        im_rgb = im.convert("RGB").resize((1200, 675), Image.Resampling.LANCZOS)
        _save_responsive_webp(im_rgb, OUT_DIR, slug)

        og = Image.new("RGB", (1200, 630), (250, 250, 249))
        draw = ImageDraw.Draw(og)
        draw.rectangle([0, 0, 1200, 12], fill=(15, 118, 110))
        draw.rectangle([0, 588, 1200, 630], fill=(17, 24, 39))

        draw.text((48, 34), f"STAMPINGGDT.INFO  |  {spec.get('standard_ref', 'GD&T METROLOGY')}", fill=(15, 118, 110), font=_load_font(20, True))
        headline = spec.get("article_title", title)
        words, lines, cur = headline.split(), [], ""
        for w in words:
            t = (cur + " " + w).strip()
            if len(t) > 42 and cur:
                lines.append(cur)
                cur = w
            else:
                cur = t
        if cur:
            lines.append(cur)
        y = 74
        for ln in lines[:2]:
            draw.text((48, y), ln, fill=(17, 24, 39), font=_load_font(32, True))
            y += 42

        thumb = im_rgb.resize((720, 405), Image.Resampling.LANCZOS)
        og.paste(thumb, (432, 168))
        draw.rectangle([431, 167, 1152, 573], outline=(17, 24, 39), width=2)

        metric_box = spec.get("og_metric", "Metrology Benchmark")
        draw.rectangle([48, 185, 398, 330], fill=(240, 253, 250), outline=(15, 118, 110), width=2)
        draw.text((66, 205), "TOLERANCE METRIC", fill=(17, 94, 89), font=_load_font(16, True))
        mlines, mcur = [], ""
        for w in metric_box.split():
            t = (mcur + " " + w).strip()
            if len(t) > 24 and mcur:
                mlines.append(mcur)
                mcur = w
            else:
                mcur = t
        if mcur:
            mlines.append(mcur)
        my = 238
        for ml in mlines[:3]:
            draw.text((66, my), ml, fill=(17, 24, 39), font=_load_font(22, True))
            my += 28

        draw.text((48, 598), "StampingGDT Reference  |  GD&T Tolerance Stacks, CMM & PPAP", fill=(229, 231, 235), font=_load_font(18, False))
        og.save(og_path, format="JPEG", quality=88, optimize=True)

    if tmp_png.exists():
        tmp_png.unlink()
    return webp_path, og_path


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--slug", help="Generate charts for a single slug")
    parser.add_argument("--cover-slug", help="Generate SiliconFlow editorial macro cover photo for a slug")
    parser.add_argument("--cover-subject", default="precision stamped sheet-metal bracket on CMM granite inspection table", help="Subject for cover photo")
    args = parser.parse_args()
    if args.cover_slug:
        res = generate_cover_photo(args.cover_subject, OUT_DIR, args.cover_slug)
        if not res:
            raise SystemExit("SiliconFlow cover generation failed across all tiers")
        return
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    files = [DATA_DIR / f"{args.slug}.json"] if args.slug else sorted(DATA_DIR.glob("*.json"))
    for f in files:
        if not f.exists():
            raise FileNotFoundError(f"Missing chart spec: {f}")
        spec = json.loads(f.read_text(encoding="utf-8"))
        w, o = render_chart(spec, f.stem)
        w768 = OUT_DIR / f"{f.stem}-768w.webp"
        total_kb = (w.stat().st_size + w768.stat().st_size) / 1024.0
        print(f"Generated {w.name} + {w768.name} ({total_kb:.1f} KB) and {o.name}")


if __name__ == "__main__":
    main()
