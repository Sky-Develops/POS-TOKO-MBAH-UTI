import os, textwrap

BASE = r'C:\POS TOKO MBAH UTI\frontend'

def w(rel, content):
    path = os.path.join(BASE, *rel.split('/'))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(textwrap.dedent(content).lstrip('\n'))
    print('OK:', rel)
