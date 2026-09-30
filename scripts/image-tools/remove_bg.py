import sys
from PIL import Image

def remove_white_bg(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    newData = []
    # Tolerance for "white"
    threshold = 240
    for item in datas:
        # item is (R, G, B, A)
        if item[0] > threshold and item[1] > threshold and item[2] > threshold:
            # Change white (or near white) to transparent
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)

    img.putdata(newData)
    img.save(output_path, "PNG")

if __name__ == '__main__':
    for i in range(1, 7):
        in_path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}.png"
        out_path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}.png"
        print(f"Processing {in_path}")
        try:
            remove_white_bg(in_path, out_path)
            print(f"Success for {in_path}")
        except Exception as e:
            print(f"Failed for {in_path}: {e}")
