from django.urls import path
from . import views


urlpatterns = [
    path('status/', views.clientListCreateView.as_view()),
    
]