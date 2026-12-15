"""Turn an HTML subtree into an ordered list of verbatim text blocks."""
import re
from bs4 import NavigableString, Tag

BLOCK_TAGS = {'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'li', 'td', 'th', 'blockquote', 'figcaption'}
NUMBER_WORDS = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
SKIP = {'script', 'style', 'noscript', 'svg', 'iframe', 'form', 'button', 'select', 'template'}


def norm(t):
    return re.sub(r'\s+', ' ', t).strip()


def walk(node, out):
    for ch in node.children:
        if isinstance(ch, NavigableString):
            t = norm(str(ch))
            if t:
                out.append({'type': 'text', 'text': t})
            continue
        if isinstance(ch, Tag) and ch.name == 'svg':
            t = ch.find('title')
            if t and norm(t.get_text()) in NUMBER_WORDS:
                out.append({'type': 'step', 'text': norm(t.get_text())})
            continue
        if not isinstance(ch, Tag) or ch.name in SKIP:
            continue
        if ch.name == 'img':
            src = ch.get('data-src') or ch.get('src')
            if src and not src.startswith('data:'):
                out.append({'type': 'img', 'src': src, 'alt': ch.get('alt', '')})
            continue
        if ch.name in BLOCK_TAGS and not ch.find(list(BLOCK_TAGS)):
            t = norm(ch.get_text(' '))
            if t:
                b = {'type': ch.name if ch.name in ('p', 'li') else ('h' if ch.name[0] == 'h' else 'p'), 'text': t}
                if ch.name[0] == 'h' and len(ch.name) == 2:
                    b['level'] = int(ch.name[1])
                a = ch.find('a', href=True)
                if a and norm(a.get_text(' ')) == t:
                    b['href'] = a['href']
                out.append(b)
            for img in ch.find_all('img'):
                walk_img(img, out)
            continue
        if ch.name == 'a' and ch.get('href') and not ch.find(list(BLOCK_TAGS)):
            t = norm(ch.get_text(' '))
            if t:
                out.append({'type': 'link', 'text': t, 'href': ch['href']})
            for img in ch.find_all('img'):
                walk_img(img, out)
            continue
        walk(ch, out)


def walk_img(img, out):
    src = img.get('data-src') or img.get('src')
    if src and not src.startswith('data:'):
        out.append({'type': 'img', 'src': src, 'alt': img.get('alt', '')})


def merge_text(blocks):
    """Join consecutive loose text nodes into a paragraph."""
    out = []
    for b in blocks:
        if b['type'] == 'text' and out and out[-1]['type'] == 'p_loose':
            out[-1]['text'] += ' ' + b['text']
        elif b['type'] == 'text':
            out.append({'type': 'p_loose', 'text': b['text']})
        else:
            out.append(b)
    for b in out:
        if b['type'] == 'p_loose':
            b['type'] = 'p'
    return out


def dedupe_repeats(blocks):
    """Carousels repeat their slides; drop an exact repeat of the opening run."""
    sig = [(b['type'], b.get('text') or b.get('src')) for b in blocks]
    n = len(sig)
    for size in range(1, n // 2 + 1):
        if n % size == 0 and all(sig[i] == sig[i % size] for i in range(n)):
            return blocks[:size]
    # partial repeat: keep up to the first time the opening block reappears with the same run
    for size in range(2, n):
        if sig[size:size * 2] == sig[:min(size, n - size)] and sig[size] == sig[0]:
            return blocks[:size]
    return blocks


def blocks_of(node):
    out = []
    walk(node, out)
    return dedupe_repeats(merge_text(out))
