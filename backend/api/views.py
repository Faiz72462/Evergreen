from rest_framework import viewsets, generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import (
    Product, Testimonial, Award, GalleryImage,
    ContactSubmission, NewsletterSubscription, BrandStat
)
from .serializers import (
    ProductSerializer, TestimonialSerializer, AwardSerializer,
    GalleryImageSerializer, ContactSubmissionSerializer,
    NewsletterSubscriptionSerializer, BrandStatSerializer
)


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """Public read-only viewset for spice products."""
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        queryset = Product.objects.all()
        category = self.request.query_params.get('category')
        featured = self.request.query_params.get('featured')
        if category:
            queryset = queryset.filter(category=category)
        if featured:
            queryset = queryset.filter(is_featured=True)
        return queryset


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    """Public read-only viewset for testimonials."""
    queryset = Testimonial.objects.filter(is_active=True)
    serializer_class = TestimonialSerializer
    permission_classes = [AllowAny]


class AwardViewSet(viewsets.ReadOnlyModelViewSet):
    """Public read-only viewset for awards."""
    queryset = Award.objects.all()
    serializer_class = AwardSerializer
    permission_classes = [AllowAny]


class GalleryViewSet(viewsets.ReadOnlyModelViewSet):
    """Public read-only viewset for gallery images."""
    queryset = GalleryImage.objects.all()
    serializer_class = GalleryImageSerializer
    permission_classes = [AllowAny]


class BrandStatViewSet(viewsets.ReadOnlyModelViewSet):
    """Public read-only viewset for brand statistics."""
    queryset = BrandStat.objects.all()
    serializer_class = BrandStatSerializer
    permission_classes = [AllowAny]


class ContactSubmissionView(generics.CreateAPIView):
    """POST-only endpoint for contact form submissions."""
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {'message': 'Thank you for reaching out! We will get back to you soon.'},
            status=status.HTTP_201_CREATED
        )


class NewsletterView(generics.CreateAPIView):
    """POST-only endpoint for newsletter subscriptions."""
    queryset = NewsletterSubscription.objects.all()
    serializer_class = NewsletterSubscriptionSerializer
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {'message': 'Welcome to the EVERGREENSPICES family!'},
            status=status.HTTP_201_CREATED
        )
