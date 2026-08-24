import sys
from PIL import Image

def restore_white_bg(path):
    img = Image.open(path).convert("RGBA")
    # Create a new white image of the same size
    white_bg = Image.new("RGBA", img.size, (255, 255, 255, 255))
    # Paste the image on the white background, using the image's alpha as mask
    white_bg.paste(img, (0, 0), img)
    # Convert to RGB to drop alpha channel, then save
    white_bg.convert("RGB").save(path, "PNG")

if __name__ == '__main__':
    for i in range(1, 7):
        path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}.png"
        print(f"Restoring {path}")
        try:
            restore_white_bg(path)
            print(f"Success for {path}")
        except Exception as e:
            print(f"Failed for {path}: {e}")
