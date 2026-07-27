from PIL import Image

img = Image.open('logo.png').convert('RGBA')
width, height = img.size
pixels = img.load()

min_x = width
min_y = height
max_x = 0
max_y = 0

for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        luminance = r/3.0 + g/3.0 + b/3.0
        if luminance > 10:
            if x < min_x: min_x = x
            if x > max_x: max_x = x
            if y < min_y: min_y = y
            if y > max_y: max_y = y

if min_x <= max_x and min_y <= max_y:
    pad = 20
    min_x = max(0, min_x - pad)
    max_x = min(width - 1, max_x + pad)
    min_y = max(0, min_y - pad)
    max_y = min(height - 1, max_y + pad)
    
    img = img.crop((min_x, min_y, max_x + 1, max_y + 1))

width, height = img.size
pixels = img.load()

for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        intensity = max(r, max(g, b))
        alpha = int(min(255, intensity * (255.0 / 50.0)))
        pixels[x, y] = (r, g, b, alpha)

size = max(width, height)
square = Image.new('RGBA', (size, size), (0,0,0,0))
offset_x = (size - width) // 2
offset_y = (size - height) // 2
square.paste(img, (offset_x, offset_y))

square.thumbnail((256, 256))
square.save('logo.png')
print("Logo fixed!")
