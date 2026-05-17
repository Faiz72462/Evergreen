from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'products', views.ProductViewSet)
router.register(r'testimonials', views.TestimonialViewSet)
router.register(r'awards', views.AwardViewSet)
router.register(r'gallery', views.GalleryViewSet)
router.register(r'stats', views.BrandStatViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('contact/', views.ContactSubmissionView.as_view(), name='contact'),
    path('newsletter/', views.NewsletterView.as_view(), name='newsletter'),
]
