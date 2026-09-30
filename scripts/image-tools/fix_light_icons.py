import os
from PIL import Image

try:
    from rembg import remove
    REMBG_AVAILABLE = True
except ImportError:
    REMBG_AVAILABLE = False
    print("rembg import failed")

def make_transparent(input_path):
    print(f"Removing background from {input_path}")
    if REMBG_AVAILABLE:
        with open(input_path, 'rb') as f:
            img_data = f.read()
        out_data = remove(img_data)
        with open(input_path, 'wb') as f:
            f.write(out_data)
    else:
        print("rembg required")

if __name__ == '__main__':
    for i in range(1, 7):
        in_path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}.png"
        try:
            make_transparent(in_path)
            print(f"Success for icon {i}")
        except Exception as e:
            print(f"Failed for icon {i}: {e}")
