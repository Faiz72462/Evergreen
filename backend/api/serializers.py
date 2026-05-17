from rest_framework import serializers
from .models import (
    Product, Testimonial, Award, GalleryImage,
    ContactSubmission, NewsletterSubscription, BrandStat
)


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'short_description',
            'image', 'image_url', 'category', 'weight', 'price',
            'is_featured', 'order'
        ]


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = ['id', 'customer_name', 'location', 'quote', 'rating', 'avatar']


class AwardSerializer(serializers.ModelSerializer):
    class Meta:
        model = Award
        fields = ['id', 'title', 'subtitle', 'year', 'icon']


class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = ['id', 'title', 'image', 'image_url', 'category']


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = ['id', 'name', 'email', 'subject', 'message']


class NewsletterSubscriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscription
        fields = ['id', 'email']


class BrandStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = BrandStat
        fields = ['id', 'label', 'value', 'suffix', 'description']
