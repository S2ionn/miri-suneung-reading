"""단원 데이터(unitN.js)로 수업 슬라이드와 인쇄용 학습지를 만든다.

    python -I slides/build.py slides/unit1.js
    -> unit1.html (슬라이드), unit1_학습지.html (학습지)
"""
import base64, io, os, re, sys
from fontTools import subset
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.path.join(os.environ.get("LOCALAPPDATA", ""), "Microsoft", "Windows", "Fonts")
REG = os.path.join(FONT_DIR, "IM_Hyemin-Regular.ttf")
BOLD = os.path.join(FONT_DIR, "IM_Hyemin-Bold.ttf")
# 판서 보드: slide-board 스킬의 원본을 페이지 안에 넣는다 (아티팩트는 github.io 스크립트를 못 불러옴)
BOARD = [os.path.expanduser(r"~\.claude\skills\slide-board\assets\board.js"),
         os.path.join(os.path.expanduser("~"), "OneDrive", "바탕 화면", "slide-board", "assets", "board.js")]


def board_js():
    path = next(p for p in BOARD if os.path.exists(p))
    return open(path, encoding="utf-8").read().replace("</script", "<\\/script")


def woff2(path, chars):
    f = TTFont(path)
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    s = subset.Subsetter(opts)
    s.populate(unicodes=[ord(c) for c in chars])
    s.subset(f)
    buf = io.BytesIO()
    f.flavor = "woff2"
    f.save(buf)
    return base64.b64encode(buf.getvalue()).decode()


def main(data_path):
    data = open(data_path, encoding="utf-8").read()
    unit_id = re.search(r"id:\s*'([^']+)'", data).group(1)
    title = re.search(r"title:\s*'([^']+)'", data).group(1)
    templates = {
        f"{unit_id}.html": open(os.path.join(HERE, "engine.html"), encoding="utf-8").read(),
        f"{unit_id}_학습지.html": open(os.path.join(HERE, "worksheet.html"), encoding="utf-8").read(),
    }
    board = board_js()
    chars = set(data) | set("".join(templates.values())) | set(board)
    chars |= set("0123456789:!?~·→①②③④⑤⑥⑦⑧⑨⑩✓✗")
    reg, bold = woff2(REG, chars), woff2(BOLD, chars)
    out_dir = os.path.dirname(HERE)
    for name, tpl in templates.items():
        html = (tpl.replace("/*TITLE*/", title).replace("/*UNIT_DATA*/", data)
                   .replace("/*FONT_REG*/", reg).replace("/*FONT_BOLD*/", bold)
                   .replace("/*BOARD_JS*/", board))
        out = os.path.join(out_dir, name)
        open(out, "w", encoding="utf-8").write(html)
        print(name, len(html) // 1024, "KB")


if __name__ == "__main__":
    main(sys.argv[1])
