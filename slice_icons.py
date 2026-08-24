import os
from PIL import Image

try:
    from rembg import remove
    REMBG_AVAILABLE = True
except ImportError:
    REMBG_AVAILABLE = False
    print("rembg import failed")

def slice_and_process(input_path, output_dir):
    img = Image.open(input_path).convert("RGBA")
    width, height = img.size
    
    # 2 rows, 3 columns
    tile_w = width // 3
    tile_h = height // 2
    
    count = 1
    for row in range(2):
        for col in range(3):
            left = col * tile_w
            top = row * tile_h
            right = left + tile_w
            bottom = top + tile_h
            
            tile = img.crop((left, top, right, bottom))
            out_path = os.path.join(output_dir, f"icon-{count}-dark.png")
            
            if REMBG_AVAILABLE:
                print(f"Processing icon {count} with rembg...")
                import io
                buf = io.BytesIO()
                tile.save(buf, format='PNG')
                out_data = remove(buf.getvalue())
                with open(out_path, 'wb') as f:
                    f.write(out_data)
            else:
                tile.save(out_path)
                
            print(f"Saved {out_path}")
            count += 1

if __name__ == '__main__':
    in_path = r"C:\Users\HP\Downloads\2nd image.png"
    out_dir = r"c:\Users\HP\Downloads\adgorithm\adgorithm\assets"
    slice_and_process(in_path, out_dir)
