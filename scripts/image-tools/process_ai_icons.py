import os
import glob
from rembg import remove
from PIL import Image

def process_ai_icon(input_path, output_path):
    print(f"Processing {input_path} -> {output_path}")
    with open(input_path, 'rb') as f:
        img_data = f.read()
    
    out_data = remove(img_data)
    with open(output_path, 'wb') as f:
        f.write(out_data)

if __name__ == '__main__':
    brain_dir = r"C:\Users\HP\.gemini\antigravity-ide\brain\9537e62a-2ff9-4ead-bf0f-220ecd4ce2d2"
    assets_dir = r"c:\Users\HP\Downloads\adgorithm\adgorithm\assets"
    
    mapping = {
        1: ("icon_1_content_*.png", "icon_content_*.png"),
        2: ("icon_2_ai_*.png", "icon_ai_*.png"),
        3: ("icon_3_branding_*.png", "icon_branding_*.png"),
        4: ("icon_4_growth_*.png", "icon_growth_*.png"),
        5: ("icon_5_research_*.png", "icon_research_*.png"),
        6: ("icon_6_design_*.png", "icon_design_*.png")
    }
    
    for i in range(1, 7):
        new_pattern = os.path.join(brain_dir, mapping[i][0])
        old_pattern = os.path.join(brain_dir, mapping[i][1])
        
        matches = glob.glob(new_pattern)
        if not matches:
            matches = glob.glob(old_pattern)
            
        if matches:
            # use the latest
            input_file = sorted(matches)[-1]
            out_file = os.path.join(assets_dir, f"icon-{i}-dark.png")
            
            try:
                process_ai_icon(input_file, out_file)
            except Exception as e:
                print(f"Error on {i}: {e}")
        else:
            print(f"Could not find any source image for icon {i}")
