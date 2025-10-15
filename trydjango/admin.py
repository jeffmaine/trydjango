from django.contrib import admin
from .models import Project, Education, Experience, Certification, Blog, Nyxcipher


class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "tech_stack", "github_url", "live_url", "updated_at")
    search_fields = ("title", "tech_stack")
    list_filter = ("created_at", "updated_at")
    ordering = ("-created_at",)

admin.site.register(Project, ProjectAdmin)

class EducationAdmin(admin.ModelAdmin):
    list_display = ("degree", "institution", "year", "nyxcipher")
    search_fields = ("degree", "institution")
    list_filter = ("year",)
    ordering = ("-year",)

admin.site.register(Education, EducationAdmin)


class ExperienceAdmin(admin.ModelAdmin):
    list_display = ("start_year", "role")
    search_fields = ("role",)
    list_filter = ("start_year", "end_year")
    ordering = ("-start_year",)

admin.site.register(Experience, ExperienceAdmin)

class CertificationAdmin(admin.ModelAdmin):
    list_display = ("name", "issuer", "year")
    search_fields = ("name", "issuer")
    list_filter = ("year",)
    ordering = ("-year",)

admin.site.register(Certification, CertificationAdmin)


class BlogAdmin(admin.ModelAdmin):
    list_display = ("title", "date_published")
    search_fields = ("title",)
    list_filter = ("date_published",)
    ordering = ("date_published",)

admin.site.register(Blog, BlogAdmin)

class NyxCipherAdmin(admin.ModelAdmin):
    list_display = ("name", "github_url", "created_at")

admin.site.register(Nyxcipher, NyxCipherAdmin)