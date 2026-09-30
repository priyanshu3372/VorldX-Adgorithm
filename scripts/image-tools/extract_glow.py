import os
from PIL import Image

def black_to_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    pixels = img.load()
    width, height = img.size

    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            # Use the max of RGB as the alpha (brightness)
            alpha = max(r, g, b)
            
            if alpha == 0:
                pixels[x, y] = (0, 0, 0, 0)
            else:
                # Un-multiply the RGB by the new alpha to get the true color
                # (so when it's rendered with this alpha, it looks exactly like the original)
                new_r = min(255, int((r / alpha) * 255))
                new_g = min(255, int((g / alpha) * 255))
                new_b = min(255, int((b / alpha) * 255))
                
                # Boost alpha slightly to make glows more solid
                boosted_alpha = min(255, int(alpha * 1.2))
                
                pixels[x, y] = (new_r, new_g, new_b, boosted_alpha)

    img.save(output_path, "PNG")

if __name__ == '__main__':
    for i in range(1, 7):
        path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}.png"
        print(f"Processing {path}")
        try:
            black_to_transparent(path, path)
            print(f"Success for {path}")
        except Exception as e:
            print(f"Failed for {path}: {e}")
