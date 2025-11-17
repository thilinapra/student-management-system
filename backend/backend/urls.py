from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from students.views import StudentViewSet
from django.http import HttpResponse

# Step 1: Create a router
router = routers.DefaultRouter()
router.register(r'students', StudentViewSet, basename='student')

# Optional: a simple home page
def home(request):
    return HttpResponse("<h1>Welcome to Student Management API</h1>")

# Step 2: Define URL patterns
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),  # API endpoints
    path('', home),                      # Root URL
]
