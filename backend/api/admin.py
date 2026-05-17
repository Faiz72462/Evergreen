from django.contrib import admin
from django.utils.html import format_html
from .models import (
    Product, Testimonial, Award, GalleryImage,
    ContactSubmission, NewsletterSubscription, BrandStat
)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'weight', 'is_featured', 'order', 'image_preview']
    list_filter = ['category', 'is_featured']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    list_editable = ['order', 'is_featured']

    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="50" height="50" style="object-fit:cover;border-radius:8px;" />', obj.image.url)
        return '-'
    image_preview.short_description = 'Preview'


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['customer_name', 'location', 'rating', 'is_active', 'order']
    list_filter = ['is_active', 'rating']
    search_fields = ['customer_name', 'quote']
    list_editable = ['is_active', 'order']


@admin.register(Award)
class AwardAdmin(admin.ModelAdmin):
    list_display = ['title', 'year', 'icon', 'order']
    list_editable = ['order']


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'order', 'image_preview']
    list_filter = ['category']
    list_editable = ['order']

    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" width="80" height="50" style="object-fit:cover;border-radius:8px;" />', obj.image.url)
        return '-'
    image_preview.short_description = 'Preview'


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'created_at', 'is_read']
    list_filter = ['is_read', 'created_at']
    search_fields = ['name', 'email', 'subject', 'message']
    list_editable = ['is_read']
    readonly_fields = ['name', 'email', 'subject', 'message', 'created_at']


@admin.register(NewsletterSubscription)
class NewsletterSubscriptionAdmin(admin.ModelAdmin):
    list_display = ['email', 'subscribed_at', 'is_active']
    list_filter = ['is_active']
    search_fields = ['email']


@admin.register(BrandStat)
class BrandStatAdmin(admin.ModelAdmin):
    list_display = ['label', 'value', 'suffix', 'order']
    list_editable = ['value', 'suffix', 'order']
