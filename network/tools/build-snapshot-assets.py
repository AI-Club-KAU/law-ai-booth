"""
يضمّن الشعارات داخل js/snapshot-assets.js عشان زر «صورة الشبكة» يقدر
يحفظ الصورة حتى لو الصفحة منفتحة كملف من الجهاز (file://).

شغّلوه بعد أي تبديل للشعارات:
    python tools/build-snapshot-assets.py
"""
import base64
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = {
    "aiclub": "assets/img/aiclub-logo.png",
    "fcit": "assets/img/fcit-logo.png",
}

data = {}
for key, rel in FILES.items():
    with open(os.path.join(ROOT, rel), "rb") as f:
        data[key] = "data:image/png;base64," + base64.b64encode(f.read()).decode("ascii")

out = os.path.join(ROOT, "js", "snapshot-assets.js")
with open(out, "w", encoding="utf-8") as f:
    f.write("/* ملف مولّد تلقائيًا من tools/build-snapshot-assets.py — لا تعدّلوه يدويًا */\n")
    f.write("window.SNAPSHOT_ASSETS = ")
    f.write(json.dumps(data))
    f.write(";\n")
print("wrote", out, os.path.getsize(out) // 1024, "KB")
