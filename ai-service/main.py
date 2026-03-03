from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
import io
import json

app = FastAPI(title="Jumpstart AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load YOLOv8 model once at startup
model = None

def get_model():
    global model
    if model is None:
        try:
            from ultralytics import YOLO
            model = YOLO("yolov8n.pt")  # Downloads automatically on first run
            print("✅ YOLOv8 model loaded")
        except Exception as e:
            print(f"❌ Failed to load YOLO model: {e}")
            raise
    return model


# Ecommerce product name/description templates based on detected class
PRODUCT_TEMPLATES = {
    # Electronics & accessories
    "cell phone": {
        "name": "Premium Wireless Smartphone",
        "description": "Stay connected with this sleek, high-performance smartphone. Features a vivid display, fast processor, and long-lasting battery life. Perfect for work, entertainment, and staying in touch with loved ones."
    },
    "laptop": {
        "name": "Ultra-Slim Portable Laptop",
        "description": "Power through your workday with this lightweight, high-performance laptop. Ideal for professionals and students who need speed, portability, and reliability in one package."
    },
    "keyboard": {
        "name": "Ergonomic Mechanical Keyboard",
        "description": "Elevate your typing experience with this precision-crafted mechanical keyboard. Designed for comfort and performance, it's perfect for gamers, programmers, and everyday power users."
    },
    "mouse": {
        "name": "Precision Wireless Mouse",
        "description": "Navigate with ease using this ultra-precise wireless mouse. Features smooth glide, responsive buttons, and ergonomic design for long hours of comfortable use."
    },
    "remote": {
        "name": "Universal Smart Remote Control",
        "description": "Take control of your home entertainment system with this intuitive universal remote. Compatible with a wide range of devices, it simplifies your viewing experience."
    },
    "tv": {
        "name": "Ultra HD Smart Television",
        "description": "Immerse yourself in stunning 4K visuals with this premium smart TV. Stream your favorite content, enjoy vibrant colors, and experience cinema-quality sound from the comfort of your home."
    },
    "clock": {
        "name": "Modern Analog Wall Clock",
        "description": "Add a touch of elegance to any room with this beautifully crafted wall clock. Precise timekeeping meets timeless design, making it the perfect accent piece for home or office."
    },
    # Clothing & accessories
    "tie": {
        "name": "Classic Silk Necktie",
        "description": "Make a lasting impression with this premium silk necktie. Its refined pattern and luxurious feel make it the ideal accessory for business meetings, formal events, and special occasions."
    },
    "backpack": {
        "name": "Durable Multi-Compartment Backpack",
        "description": "Carry everything you need in style with this spacious, durable backpack. Multiple compartments keep you organized, while padded straps ensure all-day comfort. Perfect for school, travel, or daily commutes."
    },
    "handbag": {
        "name": "Elegant Leather Handbag",
        "description": "Elevate your look with this sophisticated leather handbag. Thoughtfully designed with ample space and stylish details, it's the perfect companion for any occasion."
    },
    "suitcase": {
        "name": "Premium Hardshell Travel Luggage",
        "description": "Travel in style and security with this sleek hardshell suitcase. Spinner wheels, TSA-approved lock, and spacious interior make it the ultimate travel companion."
    },
    "umbrella": {
        "name": "Windproof Compact Travel Umbrella",
        "description": "Stay dry in any weather with this reliable, windproof umbrella. Its compact design fits easily in any bag, making it perfect for commuters and travelers alike."
    },
    # Food & kitchen
    "bottle": {
        "name": "Insulated Stainless Steel Water Bottle",
        "description": "Stay hydrated on the go with this premium insulated water bottle. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and eco-friendly — your perfect daily companion."
    },
    "cup": {
        "name": "Ceramic Coffee Mug",
        "description": "Start your day right with this beautifully crafted ceramic mug. Ergonomic handle, generous capacity, and microwave-safe design make it the perfect morning companion."
    },
    "wine glass": {
        "name": "Crystal Clear Wine Glass Set",
        "description": "Enhance your dining experience with this elegant wine glass. Crafted from premium crystal glass for superior clarity and taste. Perfect for entertaining guests or enjoying a quiet evening in."
    },
    "bowl": {
        "name": "Artisan Ceramic Serving Bowl",
        "description": "Serve in style with this handcrafted ceramic bowl. Its versatile design makes it ideal for salads, soups, fruits, and more. A beautiful addition to any kitchen or dining table."
    },
    "fork": {
        "name": "Stainless Steel Cutlery Fork",
        "description": "Dine in style with this premium stainless steel fork. Polished finish, balanced weight, and durable construction make it the perfect addition to your tableware collection."
    },
    "knife": {
        "name": "Professional Chef's Kitchen Knife",
        "description": "Slice, dice, and chop like a pro with this precision-crafted kitchen knife. High-carbon stainless steel blade delivers razor-sharp performance, perfect for both professional chefs and home cooks."
    },
    "spoon": {
        "name": "Stainless Steel Serving Spoon",
        "description": "Serve your culinary creations with elegance. This durable stainless steel spoon features a classic design, comfortable grip, and easy-clean finish — a kitchen essential."
    },
    "banana": {
        "name": "Fresh Organic Bananas",
        "description": "Enjoy nature's perfect snack with these fresh, organically grown bananas. Naturally sweet, energy-packed, and rich in potassium — perfect for breakfast, snacking, or smoothies."
    },
    "apple": {
        "name": "Crisp Fresh Apples",
        "description": "Bite into freshness with these crisp, naturally sweet apples. Packed with vitamins and fiber, they make the perfect healthy snack for any time of day."
    },
    "orange": {
        "name": "Juicy Navel Oranges",
        "description": "Brighten your day with these sun-ripened, vitamin C-rich oranges. Perfect for fresh juice, snacking, or adding a burst of flavor to your favorite recipes."
    },
    "pizza": {
        "name": "Artisan Stone-Baked Pizza",
        "description": "Experience authentic Italian flavor with this expertly crafted artisan pizza. Made with premium ingredients, hand-stretched dough, and baked to golden perfection."
    },
    "hot dog": {
        "name": "Classic Beef Hot Dog",
        "description": "Savor the all-American taste of this premium beef hot dog. Perfectly seasoned, juicy, and delicious — ideal for BBQs, quick meals, or satisfying any craving."
    },
    "sandwich": {
        "name": "Gourmet Deli Sandwich",
        "description": "Satisfy your appetite with this freshly prepared gourmet sandwich. Stacked with premium ingredients between artisan bread, it's the perfect meal for any time of day."
    },
    "cake": {
        "name": "Decadent Celebration Cake",
        "description": "Make every moment special with this beautifully crafted celebration cake. Rich flavors, moist layers, and stunning decoration make it the centerpiece of any occasion."
    },
    "donut": {
        "name": "Glazed Artisan Donut",
        "description": "Indulge in the perfect treat with this freshly made artisan donut. Light, fluffy, and coated in delicious glaze — a delightful pick-me-up for any time of day."
    },
    # Furniture & home
    "chair": {
        "name": "Ergonomic Office Chair",
        "description": "Work comfortably for hours with this premium ergonomic office chair. Adjustable height, lumbar support, and breathable mesh back provide optimal comfort and posture support."
    },
    "couch": {
        "name": "Modern Sectional Sofa",
        "description": "Transform your living space with this stylish, ultra-comfortable sectional sofa. Premium upholstery, deep cushions, and elegant design create the perfect centerpiece for modern living."
    },
    "bed": {
        "name": "Luxury Platform Bed Frame",
        "description": "Create your dream bedroom with this sleek platform bed frame. Solid construction, elegant headboard, and minimalist design complement any bedroom aesthetic."
    },
    "dining table": {
        "name": "Solid Wood Dining Table",
        "description": "Gather family and friends around this beautifully crafted solid wood dining table. Its timeless design, durable construction, and generous surface make every meal a special occasion."
    },
    "potted plant": {
        "name": "Indoor Decorative Potted Plant",
        "description": "Bring nature indoors with this vibrant, low-maintenance potted plant. A natural air purifier and beautiful accent piece, it adds life and warmth to any living space or office."
    },
    "vase": {
        "name": "Artisan Ceramic Flower Vase",
        "description": "Display your favorite blooms in this elegantly crafted ceramic vase. Its sophisticated design and premium finish make it a stunning decorative piece on its own."
    },
    # Sports & outdoors
    "sports ball": {
        "name": "Professional Sports Ball",
        "description": "Take your game to the next level with this high-performance sports ball. Precision-crafted for optimal grip, bounce, and durability — suitable for players of all skill levels."
    },
    "tennis racket": {
        "name": "Professional Tennis Racket",
        "description": "Ace your game with this precision-engineered tennis racket. Lightweight carbon frame, optimal string tension, and comfortable grip deliver power and control on every shot."
    },
    "skateboard": {
        "name": "Pro Street Skateboard Deck",
        "description": "Hit the streets with this professional-grade skateboard. Built for tricks, cruising, and everything in between — crafted with premium maple wood and smooth bearings."
    },
    "surfboard": {
        "name": "Performance Surfboard",
        "description": "Ride the waves in style with this high-performance surfboard. Carefully shaped for optimal speed and maneuverability, perfect for surfers looking to take their skills to the next level."
    },
    "skis": {
        "name": "All-Mountain Performance Skis",
        "description": "Conquer any slope with these versatile all-mountain skis. Precision-engineered for speed, control, and stability — ideal for intermediate to advanced skiers."
    },
    # Vehicles & transport
    "bicycle": {
        "name": "Urban Commuter Bicycle",
        "description": "Navigate the city effortlessly with this stylish urban bicycle. Lightweight frame, smooth gear shifts, and comfortable saddle make your daily commute enjoyable and eco-friendly."
    },
    "car": {
        "name": "Premium Scale Model Car",
        "description": "A meticulously detailed collector's scale model car. Precision-cast metal body, authentic paint finish, and fine interior details make this a prized piece for any automotive enthusiast."
    },
    "truck": {
        "name": "Heavy-Duty Scale Model Truck",
        "description": "A highly detailed scale replica of a classic heavy-duty truck. Features authentic cab design, realistic details, and premium finish — the perfect collectible for transport enthusiasts."
    },
    "motorcycle": {
        "name": "Classic Motorcycle Scale Model",
        "description": "Add this beautifully crafted motorcycle model to your collection. Every detail is faithfully reproduced, from the chrome accents to the authentic paint work — a true collector's piece."
    },
    # Stationery & office
    "book": {
        "name": "Premium Hardcover Journal",
        "description": "Capture your thoughts, ideas, and memories in this beautifully bound hardcover journal. Acid-free pages, lay-flat binding, and elegant cover design make it the perfect companion for writers and dreamers."
    },
    "scissors": {
        "name": "Professional Stainless Steel Scissors",
        "description": "Cut with precision and ease using these high-quality stainless steel scissors. Sharp blades, comfortable grip, and durable construction make them essential for crafting, office use, and more."
    },
    "toothbrush": {
        "name": "Soft Bristle Premium Toothbrush",
        "description": "Achieve a brighter, healthier smile with this dentist-recommended toothbrush. Ultra-soft bristles, ergonomic handle, and precision-angled head ensure thorough cleaning and gentle care."
    },
    "teddy bear": {
        "name": "Plush Classic Teddy Bear",
        "description": "Give the gift of comfort and joy with this soft, cuddly teddy bear. Made with premium plush fabric and filled with love — the perfect companion for children and collectors alike."
    },
}

FALLBACK_TEMPLATE = {
    "name": "Premium Quality Product",
    "description": "A high-quality, carefully crafted product designed to meet your everyday needs. Built with attention to detail and superior materials, it offers exceptional value and lasting performance."
}


def generate_product_info(detected_classes: list[str]) -> dict:
    """Generate product name and description based on detected YOLO classes."""
    for cls in detected_classes:
        cls_lower = cls.lower()
        if cls_lower in PRODUCT_TEMPLATES:
            return PRODUCT_TEMPLATES[cls_lower]

    # Try partial match
    for cls in detected_classes:
        cls_lower = cls.lower()
        for key in PRODUCT_TEMPLATES:
            if key in cls_lower or cls_lower in key:
                return PRODUCT_TEMPLATES[key]

    return FALLBACK_TEMPLATE


@app.get("/")
def root():
    return {"status": "Jumpstart AI Service is running", "version": "1.0.0"}


@app.post("/generate-product/")
async def generate_product(image: UploadFile = File(...)):
    """
    Accept an image, run YOLOv8 object detection,
    then generate an ecommerce product name and description.
    """
    # Validate file type
    if not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    try:
        # Read image
        image_bytes = await image.read()
        pil_image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        # Run YOLOv8 detection
        yolo = get_model()
        results = yolo(pil_image, verbose=False)

        # Extract detected class names
        detected_classes = []
        for result in results:
            if result.boxes is not None and len(result.boxes) > 0:
                for box in result.boxes:
                    class_id = int(box.cls[0])
                    class_name = result.names[class_id]
                    confidence = float(box.conf[0])
                    if confidence > 0.3:  # Only confident detections
                        detected_classes.append(class_name)

        print(f"Detected classes: {detected_classes}")

        # Generate product info
        product_info = generate_product_info(detected_classes)

        return {
            "name": product_info["name"],
            "description": product_info["description"],
            "detected_objects": list(set(detected_classes))
        }

    except Exception as e:
        print(f"Error processing image: {e}")
        raise HTTPException(status_code=500, detail=f"Error processing image: {str(e)}")
