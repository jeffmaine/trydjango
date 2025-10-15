"""
URL configuration for trydjango project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path

from trydjango.views import (BlogListCreate, ProjectDetail, ProjectListCreate, 
    NyxcipherDetail, NyxcipherCertification, NyxcipherEducation,
    NyxcipherExperience, HomeView, ProjectsView, AboutView, BlogsView , ContactView
)
urlpatterns = [
    path('admin/', admin.site.urls),
    path("projects_api/", ProjectListCreate.as_view(), name="project-list-create"),
    path("projects_api/<int:pk>/", ProjectDetail.as_view(), name="project-detail"),
    path("blogs_api/", BlogListCreate.as_view(), name="blog-list-create"),
    path("experience/", NyxcipherExperience.as_view(), name="experience-list-create"),
    path("education/", NyxcipherEducation.as_view(), name="education-list-create"),
    path("certifications/", NyxcipherCertification.as_view(), name="certification-list-create"),
    path("nyxcipher/", NyxcipherDetail.as_view(), name="nyxcipher-detail"),
    path("", HomeView.as_view(), name="home"),
    path("about/", AboutView.as_view(), name="about"),
    path("projects/", ProjectsView.as_view(), name="projects"),
    path("blogs/", BlogsView.as_view(), name="blog"),
    path("contact/", ContactView.as_view(), name="contact"),
]
