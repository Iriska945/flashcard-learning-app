import os
from PIL import Image

image_path = "/Users/ramil/.gemini/antigravity/brain/bece6db6-66b0-4641-9c93-3bff6826d3ad/.user_uploaded/media__1784650403782.jpg"
output_dir = "/Users/ramil/.gemini/antigravity/scratch/flashcard-learning/public/avatars"

os.makedirs(output_dir, exist_ok=True)

img = Image.open(image_path)
width, height = img.size

# The image is a 5x2 grid. Let's slice it into 5 columns and 2 rows.
col_width = width // 5
row_height = height // 2

count = 1
for row in range(2):
    for col in range(5):
        left = col * col_width
        upper = row * row_height
        right = left + col_width
        lower = upper + row_height
        
        # Crop the avatar
        avatar = img.crop((left, upper, right, lower))
        # Save as PNG
        avatar.save(os.path.join(output_dir, f"{count}.png"))
        count += 1

print("Done cropping 10 avatars!")
