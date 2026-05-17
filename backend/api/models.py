from django.db import models


class Product(models.Model):
    """Premium spice product."""
    CATEGORY_CHOICES = [
        ('masala', 'Masala Blends'),
        ('powder', 'Spice Powders'),
        ('whole', 'Whole Spices'),
        ('seeds', 'Seeds & Herbs'),
    ]

    name = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    short_description = models.CharField(max_length=300)
    image = models.ImageField(upload_to='products/', blank=True, null=True)
    image_url = models.CharField(max_length=500, blank=True, help_text="External image URL (fallback if no uploaded image)")
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='masala')
    weight = models.CharField(max_length=50, blank=True, default='100g')
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return self.name


class Testimonial(models.Model):
    """Customer testimonial."""
    customer_name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    quote = models.TextField()
    rating = models.PositiveIntegerField(default=5)
    avatar = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return f"{self.customer_name} - {self.location}"


class Award(models.Model):
    """Brand award or recognition."""
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=300)
    year = models.CharField(max_length=10)
    icon = models.CharField(max_length=50, default='trophy', help_text="Lucide icon name")
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.title} ({self.year})"


class GalleryImage(models.Model):
    """Gallery image."""
    CATEGORY_CHOICES = [
        ('macro', 'Macro Photography'),
        ('cooking', 'Cooking Scenes'),
        ('packaging', 'Packaging'),
        ('market', 'Market Scenes'),
    ]

    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to='gallery/', blank=True, null=True)
    image_url = models.CharField(max_length=500, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='macro')
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class ContactSubmission(models.Model):
    """Contact form submission."""
    name = models.CharField(max_length=200)
    email = models.EmailField()
    subject = models.CharField(max_length=300, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.subject}"


class NewsletterSubscription(models.Model):
    """Newsletter email subscription."""
    email = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.email


class BrandStat(models.Model):
    """Brand statistic for animated counters."""
    label = models.CharField(max_length=100)
    value = models.PositiveIntegerField()
    suffix = models.CharField(max_length=20, default='+')
    description = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.label}: {self.value}{self.suffix}"
