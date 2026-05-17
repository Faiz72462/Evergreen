from django.core.management.base import BaseCommand
from api.models import Product, Testimonial, Award, GalleryImage, BrandStat


class Command(BaseCommand):
    help = 'Seed the database with initial EVERGREENSPICES data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding EVERGREENSPICES database...\n')

        # ── Products ──
        products = [
            {
                'name': 'Garam Masala',
                'slug': 'garam-masala',
                'description': 'Our signature Garam Masala is a masterfully crafted blend of the finest whole spices — cardamom, cinnamon, cloves, black pepper, and bay leaves — slowly toasted and stone-ground to perfection. This aromatic blend captures centuries of Indian culinary tradition.',
                'short_description': 'A masterful blend of premium whole spices, stone-ground to perfection.',
                'image_url': '/images/garam_masala.png',
                'category': 'masala',
                'weight': '100g',
                'price': 249.00,
                'is_featured': True,
                'order': 1,
            },
            {
                'name': 'Biryani Masala',
                'slug': 'biryani-masala',
                'description': 'Crafted for the king of rice dishes, our Biryani Masala combines saffron, mace, nutmeg, and a secret blend of 18 spices. Each grain of rice comes alive with the rich, layered flavors that define an authentic Indian biryani.',
                'short_description': 'An exquisite 18-spice blend crafted for the perfect biryani experience.',
                'image_url': '/images/biryani_masala.png',
                'category': 'masala',
                'weight': '100g',
                'price': 299.00,
                'is_featured': True,
                'order': 2,
            },
            {
                'name': 'Korma Masala',
                'slug': 'korma-masala',
                'description': 'A luxurious blend featuring cashews, poppy seeds, coconut, and aromatic spices that create the rich, creamy depth of a royal Korma. Perfect for creating restaurant-quality curries at home.',
                'short_description': 'A royal blend with cashews and aromatic spices for creamy, rich curries.',
                'image_url': '/images/korma_masala.png',
                'category': 'masala',
                'weight': '100g',
                'price': 279.00,
                'is_featured': True,
                'order': 3,
            },
            {
                'name': 'Turmeric Powder',
                'slug': 'turmeric-powder',
                'description': 'Sourced from the fertile lands of Erode, our premium Turmeric Powder boasts the highest curcumin content. Its vibrant golden hue and earthy warmth are the foundation of Indian cooking and Ayurvedic wellness.',
                'short_description': 'Premium Erode turmeric with the highest curcumin content.',
                'image_url': '/images/turmeric_powder.png',
                'category': 'powder',
                'weight': '200g',
                'price': 199.00,
                'is_featured': True,
                'order': 4,
            },
            {
                'name': 'Red Chili Powder',
                'slug': 'red-chili-powder',
                'description': 'Made from handpicked Guntur red chilies, sun-dried and stone-ground to release their intense color and balanced heat. Our Red Chili Powder delivers the perfect blend of fiery warmth and deep, smoky flavor.',
                'short_description': 'Handpicked Guntur chilies delivering intense color and balanced heat.',
                'image_url': '/images/red_chili_powder.png',
                'category': 'powder',
                'weight': '200g',
                'price': 179.00,
                'is_featured': True,
                'order': 5,
            },
            {
                'name': 'Coriander Powder',
                'slug': 'coriander-powder',
                'description': 'Our Coriander Powder is made from premium Rajasthani coriander seeds, slowly roasted and finely ground. It delivers a fresh, citrusy aroma with warm, nutty undertones — essential for every Indian kitchen.',
                'short_description': 'Finest Rajasthani coriander seeds, roasted and finely ground.',
                'image_url': '/images/coriander_powder.png',
                'category': 'powder',
                'weight': '200g',
                'price': 149.00,
                'is_featured': True,
                'order': 6,
            },
        ]

        for p in products:
            Product.objects.update_or_create(slug=p['slug'], defaults=p)
        self.stdout.write(self.style.SUCCESS(f'  - {len(products)} products seeded'))

        # ── Testimonials ──
        testimonials = [
            {
                'customer_name': 'Chef Rajeev Malhotra',
                'location': 'Mumbai, India',
                'quote': 'EVERGREENSPICES has transformed my kitchen. The Garam Masala is the most aromatic I have ever used — you can taste the difference in every dish.',
                'rating': 5,
                'order': 1,
            },
            {
                'customer_name': 'Sarah Mitchell',
                'location': 'London, UK',
                'quote': 'As someone who loves authentic Indian cooking, finding EVERGREENSPICES was a game-changer. The quality and freshness are unmatched by anything available in Europe.',
                'rating': 5,
                'order': 2,
            },
            {
                'customer_name': 'Priya Sharma',
                'location': 'Delhi, India',
                'quote': 'My family has been using EVERGREENSPICES for three generations. Their commitment to purity and authentic taste keeps us coming back every time.',
                'rating': 5,
                'order': 3,
            },
            {
                'customer_name': 'David Chen',
                'location': 'Singapore',
                'quote': 'The Biryani Masala is absolutely incredible. It brings restaurant-quality flavor to my home cooking. Truly premium quality.',
                'rating': 5,
                'order': 4,
            },
            {
                'customer_name': 'Amara Okonkwo',
                'location': 'Dubai, UAE',
                'quote': 'From the packaging to the aroma that fills the room when you open the jar — everything about EVERGREENSPICES screams premium quality.',
                'rating': 5,
                'order': 5,
            },
        ]

        for t in testimonials:
            Testimonial.objects.update_or_create(
                customer_name=t['customer_name'], defaults=t
            )
        self.stdout.write(self.style.SUCCESS(f'  - {len(testimonials)} testimonials seeded'))

        # ── Awards ──
        awards = [
            {
                'title': 'Best Spice Brand 2025',
                'subtitle': 'Awarded for exceptional quality and consistency in spice production across all product lines.',
                'year': '2025',
                'icon': 'trophy',
                'order': 1,
            },
            {
                'title': 'Global Taste Excellence',
                'subtitle': 'Recognized for outstanding flavor profiles and authentic taste that meets international culinary standards.',
                'year': '2024',
                'icon': 'award',
                'order': 2,
            },
            {
                'title': 'Premium Export Quality Award',
                'subtitle': 'Honored for maintaining the highest quality standards in spice exports to over 20 countries worldwide.',
                'year': '2024',
                'icon': 'star',
                'order': 3,
            },
        ]

        for a in awards:
            Award.objects.update_or_create(title=a['title'], defaults=a)
        self.stdout.write(self.style.SUCCESS(f'  - {len(awards)} awards seeded'))

        # ── Gallery Images ──
        gallery_images = [
            {
                'title': 'The Art of Spice Blending',
                'image_url': '/images/gallery_1.png',
                'category': 'macro',
                'order': 1,
            },
            {
                'title': 'Traditional Indian Cooking',
                'image_url': '/images/gallery_2.png',
                'category': 'cooking',
                'order': 2,
            },
            {
                'title': 'Heritage Spice Markets',
                'image_url': '/images/about_market.png',
                'category': 'market',
                'order': 3,
            },
            {
                'title': 'Premium Spice Collection',
                'image_url': '/images/hero_bg.png',
                'category': 'packaging',
                'order': 4,
            },
        ]

        for g in gallery_images:
            GalleryImage.objects.update_or_create(title=g['title'], defaults=g)
        self.stdout.write(self.style.SUCCESS(f'  - {len(gallery_images)} gallery images seeded'))

        # ── Brand Stats ──
        stats = [
            {'label': 'Years Experience', 'value': 25, 'suffix': '+', 'description': 'Decades of spice mastery', 'order': 1},
            {'label': 'Spice Products', 'value': 100, 'suffix': '+', 'description': 'Curated spice collection', 'order': 2},
            {'label': 'Countries Served', 'value': 20, 'suffix': '+', 'description': 'Global premium delivery', 'order': 3},
            {'label': 'Happy Customers', 'value': 50000, 'suffix': '+', 'description': 'Worldwide spice lovers', 'order': 4},
        ]

        for s in stats:
            BrandStat.objects.update_or_create(label=s['label'], defaults=s)
        self.stdout.write(self.style.SUCCESS(f'  - {len(stats)} brand stats seeded'))

        self.stdout.write(self.style.SUCCESS('\nDatabase seeded successfully!'))
