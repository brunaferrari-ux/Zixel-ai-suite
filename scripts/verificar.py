#!/usr/bin/env python3
"""Confere se o CSS de um projeto segue as regras de tokens do Zixel AI Suite.

Uso:  python3 scripts/verificar.py caminho/do/projeto [outro/arquivo.css ...]

Lê arquivos .css e .html (blocos <style> e atributos style="").
Não confere a pasta dist/ (gerada a partir do design system).

ERRO  = viola a regra "tudo por token" e precisa ser corrigido.
AVISO = vale revisar; pode ser uma exceção justificada.
"""
import re, sys, pathlib

SPACE = r'(?:padding|margin|gap|row-gap|column-gap|inset|top|right|bottom|left)(?:-[a-z]+)?'
RULES = [
    ("ERRO", re.compile(r'(?<![\w-])(' + SPACE + r')\s*:\s*([^;}"]*?\d+(?:\.\d+)?px[^;}"]*)'),
     "espaço em px: use o token do componente, de layout (--space-*) ou, se nenhum servir, o primitivo (--dimension-*)"),
    ("ERRO", re.compile(r'(?<![\w-])(border(?:-[a-z]+)*-radius)\s*:\s*([^;}"]*?\d+(?:\.\d+)?px[^;}"]*)'),
     "raio em px: use --radius-<componente> ou --radius-*"),
    ("ERRO", re.compile(r'(?<![\w-])(color|background(?:-color)?|border(?:-[a-z]+)?-color|fill|stroke)\s*:\s*([^;}"]*(?:#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\()[^;}"]*)'),
     "cor escrita à mão: use os tokens de cor (--content-*, --surface-*, --stroke-*)"),
    ("AVISO", re.compile(r'(?<![\w-])(font(?:-size)?)\s*:\s*([^;}"]*?\d+px[^;}"]*)'),
     "tamanho de texto em px: prefira os estilos de texto do DS (display-26-medium, body-14-regular…)"),
    ("AVISO", re.compile(r'(?<![\w-])(height|min-height)\s*:\s*((?:\d*[13579]|\d*[02468][26])px)\b'),
     "altura fora do grid de 4"),
    ("AVISO", re.compile(r'(?<![\w-])(box-shadow|outline(?:-color)?|border(?:-[a-z]+)?(?:-color)?)\s*:\s*([^;}"]*var\(--(?:content|surface)-[^;}"]*)'),
     "traço com token de texto ou de fundo: traço e borda usam --stroke-*; foco e seleção usam --stroke-focus"),
    ("AVISO", re.compile(r'(?<![\w-])([a-z-]+)\s*:\s*([^;}"]*var\(--(?:focus-ring|focus-gap|ai-bubble-stroke|ai-bubble-background)\)[^;}"]*)'),
     "nome antigo de token: use --stroke-focus, --stroke-focus-gap, --stroke-ai-bubble ou --surface-ai-bubble"),
]
VAR_DEF = re.compile(r'--[\w-]+\s*:[^;}]*')

def css_blocks(path, text):
    if path.suffix == '.css':
        yield 1, text
        return
    for m in re.finditer(r'<style[^>]*>(.*?)</style>', text, re.S):
        yield text.count('\n', 0, m.start(1)) + 1, m.group(1)
    for m in re.finditer(r'style="([^"]*)"', text):
        yield text.count('\n', 0, m.start(1)) + 1, m.group(1)

def check(path):
    out = []
    text = path.read_text(encoding='utf-8', errors='replace')
    for start, block in css_blocks(path, text):
        clean = re.sub(r'/\*.*?\*/', lambda m: ' ' * len(m.group(0)), block, flags=re.S)
        clean = VAR_DEF.sub(lambda m: ' ' * len(m.group(0)), clean)   # definições de token são livres
        for level, rx, msg in RULES:
            for m in rx.finditer(clean):
                value = m.group(2).strip()
                if level == "ERRO" and 'px' in msg and re.fullmatch(r'[0\s]*', re.sub(r'0px', '0', value)):
                    continue
                line = start + clean.count('\n', 0, m.start())
                out.append((level, f"{path}:{line}", f"{m.group(1)}: {value[:60]}", msg))
    return out

def main(args):
    if not args:
        print(__doc__); return 2
    files = []
    for a in args:
        p = pathlib.Path(a)
        if p.is_dir():
            files += [f for f in p.rglob('*') if f.suffix in ('.css', '.html') and 'dist' not in f.parts]
        elif p.exists():
            files.append(p)
    found = [r for f in sorted(files) for r in check(f)]
    for level, where, what, msg in found:
        print(f"{level:5}  {where}  {what}\n       → {msg}")
    errs = sum(1 for r in found if r[0] == "ERRO")
    avisos = len(found) - errs
    print(f"\n{len(files)} arquivo(s) · {errs} erro(s) · {avisos} aviso(s)")
    return 1 if errs else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
