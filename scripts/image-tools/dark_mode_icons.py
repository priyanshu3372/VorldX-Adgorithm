import os
from PIL import Image, ImageEnhance, ImageFilter, ImageChops

try:
    from rembg import remove
    REMBG_AVAILABLE = True
except ImportError:
    REMBG_AVAILABLE = False
    print("rembg import failed")

def create_premium_dark_icon(input_path, output_path):
    print(f"Processing {input_path} -> {output_path}")
    
    # 1. Remove Background perfectly using rembg
    if REMBG_AVAILABLE:
        with open(input_path, 'rb') as f:
            img_data = f.read()
        out_data = remove(img_data)
        temp_path = output_path + ".tmp.png"
        with open(temp_path, 'wb') as f:
            f.write(out_data)
        base_img = Image.open(temp_path).convert("RGBA")
        os.remove(temp_path)
    else:
        print("rembg required for perfect matting")
        return

    # 2. Enhance the base image (Sharpness, Contrast, Vibrancy)
    enhancer = ImageEnhance.Color(base_img)
    base_img = enhancer.enhance(1.2) # 20% more vibrant
    
    enhancer = ImageEnhance.Contrast(base_img)
    base_img = enhancer.enhance(1.15)
    
    enhancer = ImageEnhance.Sharpness(base_img)
    base_img = enhancer.enhance(1.5) # Sharpen edges
    
    # We will expand the canvas to allow room for the glow
    padding = 60
    canvas_size = (base_img.width + padding*2, base_img.height + padding*2)
    
    # 3. Create Natural Bloom (Blurred original colors)
    bloom_layer = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    bloom_layer.paste(base_img, (padding, padding), base_img)
    # Blur heavily for natural light scattering
    bloom_blurred = bloom_layer.filter(ImageFilter.GaussianBlur(25))
    
    # 4. Create Blue/Purple Ambient Glow (Backlight)
    # Extract alpha mask
    alpha_mask = bloom_layer.split()[3]
    ambient_layer = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    # We want a soft gradient. Let's create a solid purple/blue shape using the alpha mask
    ambient_solid = Image.new("RGBA", canvas_size, (99, 102, 241, 255)) # Indigo #6366F1
    ambient_layer.paste(ambient_solid, (0, 0), alpha_mask)
    # Blur it extremely heavily for an ambient outer glow
    ambient_blurred = ambient_layer.filter(ImageFilter.GaussianBlur(40))
    
    # Reduce ambient glow opacity so it's subtle (premium)
    ambient_data = ambient_blurred.load()
    for y in range(canvas_size[1]):
        for x in range(canvas_size[0]):
            r, g, b, a = ambient_data[x, y]
            if a > 0:
                ambient_data[x, y] = (r, g, b, int(a * 0.6))
                
    # 5. Create Subtle Cyan Rim Light Highlight
    # We can fake a rim light by taking the alpha mask, shifting it slightly, and subtracting
    rim_mask_base = Image.new("L", canvas_size, 0)
    rim_mask_base.paste(base_img.split()[3], (padding, padding))
    
    # Shifted mask (shifted down and right, so top and left edges get exposed)
    rim_mask_shifted = Image.new("L", canvas_size, 0)
    rim_mask_shifted.paste(base_img.split()[3], (padding + 3, padding + 3))
    
    # Difference to get the top-left edge
    rim_edge = ImageChops.difference(rim_mask_base, rim_mask_shifted)
    # Only keep the parts where base is solid but shifted is empty
    rim_mask = ImageChops.subtract(rim_mask_base, rim_mask_shifted)
    
    # Color the rim mask cyan (#06B6D4)
    rim_layer = Image.new("RGBA", canvas_size, (6, 182, 212, 255))
    rim_colored = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    rim_colored.paste(rim_layer, (0, 0), rim_mask)
    # Soften the rim light slightly
    rim_colored = rim_colored.filter(ImageFilter.GaussianBlur(1))
    
    # 6. Composite everything together
    # Order: Ambient Glow -> Natural Bloom -> Base Image -> Cyan Rim Light
    final_img = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    
    # Add ambient
    final_img = Image.alpha_composite(final_img, ambient_blurred)
    # Add bloom
    final_img = Image.alpha_composite(final_img, bloom_blurred)
    
    # Add base image
    base_canvas = Image.new("RGBA", canvas_size, (0, 0, 0, 0))
    base_canvas.paste(base_img, (padding, padding), base_img)
    final_img = Image.alpha_composite(final_img, base_canvas)
    
    # Add rim light
    final_img = Image.alpha_composite(final_img, rim_colored)
    
    # Save the final masterpiece
    final_img.save(output_path, "PNG")

if __name__ == '__main__':
    for i in range(1, 7):
        in_path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}.png"
        out_path = f"c:/Users/HP/Downloads/adgorithm/adgorithm/assets/icon-{i}-dark.png"
        try:
            create_premium_dark_icon(in_path, out_path)
            print(f"Success for icon {i}")
        except Exception as e:
            print(f"Failed for icon {i}: {e}")
