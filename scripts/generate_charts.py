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


def _try_siliconflow_ai_photo(spec: dict, webp_path: Path, og_path: Path) -> bool:
    sf_key = os.environ.get("SILICONFLOW_API_KEY", "").strip()
    if not sf_key:
        return False
    subject = str(spec.get("chart_alt") or spec.get("article_title") or "thin stamped metal bracket on CMM granite stage").strip()
    prompt = (
        f"Minimalist clean studio precision metrology photograph of {subject}, "
        "granite surface stage, touch probe, thin bent sheet-metal specimen, crisp gallery light, white studio backdrop, "
        "16:9 widescreen, no text, no numbers, no labels, no watermarks, no logos"
    )
    try:
        req = urllib.request.Request(
            "https://api.siliconflow.cn/v1/images/generations",
            data=json.dumps({
                "model": "Tongyi-MAI/Z-Image-Turbo",
                "prompt": prompt,
                "image_size": "1280x832",
                "num_inference_steps": 22,
            }).encode("utf-8"),
            headers={"Authorization": f"Bearer {sf_key}", "Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=90) as resp:
            img_url = json.loads(resp.read().decode("utf-8"))["images"][0]["url"]
        with urllib.request.urlopen(img_url, timeout=60) as img_resp:
            im = Image.open(io.BytesIO(img_resp.read())).convert("RGB")
        w, h = im.size
        target_h = int(w * 9 / 16)
        safe_bottom = int(h * 0.90)
        top = max(0, min((safe_bottom - target_h) // 2, safe_bottom - target_h))
        im1280 = im.crop((0, top, w, top + target_h)).resize((1280, 720), Image.Resampling.LANCZOS)
        im1280.save(webp_path, format="WEBP", quality=83, method=6)
        im1280.resize((1200, 630), Image.Resampling.LANCZOS).save(og_path, format="JPEG", quality=85, optimize=True)
        return True
    except Exception as exc:
        print(f"SiliconFlow AI image fallback to chart due to: {exc}")
        return False


def render_chart(spec: dict, slug: str) -> tuple[Path, Path]:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    webp_path = OUT_DIR / f"{slug}.webp"
    og_path = OUT_DIR / f"{slug}-og.jpg"
    if _try_siliconflow_ai_photo(spec, webp_path, og_path):
        return webp_path, og_path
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
        im_rgb.save(webp_path, format="WEBP", quality=88, method=6)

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
    args = parser.parse_args()
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    files = [DATA_DIR / f"{args.slug}.json"] if args.slug else sorted(DATA_DIR.glob("*.json"))
    for f in files:
        if not f.exists():
            raise FileNotFoundError(f"Missing chart spec: {f}")
        spec = json.loads(f.read_text(encoding="utf-8"))
        w, o = render_chart(spec, f.stem)
        print(f"Generated {w.name} and {o.name}")


if __name__ == "__main__":
    main()
