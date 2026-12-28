#!/usr/bin/env python3
"""Mede a tela aberta e lista as caixas cuja altura não fecha no grid de 4.

Uso:
  python3 scripts/medir-grid.py <url-ou-arquivo.html> [mais urls...] [--largura 1440] [--altura 900]

Complementa o verificar.py: ele confere se o CSS usa tokens; este mede o
resultado. Um padding com token mais um texto de altura de linha 17 dá uma
caixa de 41, fora do grid, e só a medição mostra isso.

O que conta como caixa: tudo o que se vê como forma, ou seja, elemento com
fundo, borda, sombra ou contorno, botões, campos, linhas e células de tabela,
imagens e ícones. Texto solto não conta.
Precisa do Playwright (pip install playwright) e de um Chrome ou Chromium.
"""
import sys, pathlib, json

JS = r"""
() => {
  const out = [];
  const seen = new Set();
  const vis = el => { const s = getComputedStyle(el); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0; };
  const isBox = (el, s) => {
    const tag = el.tagName.toLowerCase();
    if (['button','input','select','textarea','tr','td','th','img','svg'].includes(tag)) return true;
    const bg = s.backgroundColor, hasBg = bg && !/rgba\(.*,\s*0\)$/.test(bg) && bg !== 'transparent';
    const hasImg = s.backgroundImage && s.backgroundImage !== 'none';
    const hasBorder = ['Top','Right','Bottom','Left'].some(k => parseFloat(s['border' + k + 'Width']) > 0);
    const hasShadow = s.boxShadow && s.boxShadow !== 'none';
    return hasBg || hasImg || hasBorder || hasShadow;
  };
  const name = el => {
    let n = el.tagName.toLowerCase();
    if (el.classList.length) n += '.' + [...el.classList].slice(0, 3).join('.');
    return n;
  };
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el)) continue;
    if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue;
    const s = getComputedStyle(el);
    if (s.display === 'inline' && el.tagName.toLowerCase() !== 'svg') continue;
    if (!isBox(el, s)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (s.position === 'absolute' && /background|overlay|veil/.test(el.className)) continue;
    const h = Math.round(r.height * 100) / 100;
    const off = Math.abs(h / 4 - Math.round(h / 4)) * 4;
    if (off > 0.5) {
      const key = name(el) + ' · ' + h;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ caixa: name(el), altura: h, texto: (el.innerText || '').trim().slice(0, 40).replace(/\s+/g, ' ') });
    }
  }
  return out;
}
"""

def main(args):
    if not args:
        print(__doc__); return 2
    w, h, urls = 1440, 900, []
    it = iter(args)
    for a in it:
        if a == '--largura': w = int(next(it))
        elif a == '--altura': h = int(next(it))
        else:
            p = pathlib.Path(a)
            urls.append(p.resolve().as_uri() if p.exists() else a)
    from playwright.sync_api import sync_playwright
    total = 0
    with sync_playwright() as pw:
        try:
            b = pw.chromium.launch()
        except Exception:
            b = pw.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = b.new_page(viewport={'width': w, 'height': h})
        for u in urls:
            pg.goto(u); pg.wait_for_timeout(1200)
            found = pg.evaluate(JS)
            total += len(found)
            print(f"\n{u}  ·  {len(found)} caixa(s) fora do grid de 4")
            for f in found:
                print(f"  {f['altura']:>7}  {f['caixa']}" + (f"  «{f['texto']}»" if f['texto'] else ''))
        b.close()
    print(f"\n{total} caixa(s) fora do grid. Corrija com altura fixa por token ou com o conteúdo fechando no grid.")
    return 1 if total else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
