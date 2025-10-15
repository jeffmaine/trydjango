from django.db import models
from django.utils import timezone


class Project(models.Model):
    title = models.CharField(max_length=200, unique=True, db_index=True)
    description = models.TextField()
    tech_stack = models.CharField(max_length=255, blank=True, null=True)  # e.g. "Python,Django,Docker"
    github_url = models.URLField(max_length=255, blank=True, null=True)
    live_url = models.URLField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField(default=timezone.now, editable=False)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "projects"

    def __str__(self):
        return self.title


class Blog(models.Model):
    title = models.CharField(max_length=255, db_index=True, unique=True)
    url = models.URLField(max_length=255, unique=True, blank=True, null=True, db_index=True)
    description = models.TextField()
    tags = models.JSONField(default=list, blank=True)  # requires PostgreSQL or Django 3.1+
    read_time = models.CharField(max_length=50, default="5 min read")
    date_published = models.DateTimeField(default=timezone.now)

    class Meta:
        db_table = "blogs"

    def __str__(self):
        return self.title


class Nyxcipher(models.Model):
    name = models.CharField(max_length=255)
    bio = models.TextField()
    background = models.TextField()
    philosophy = models.TextField()
    email = models.EmailField(blank=True, null=True)
    github_url = models.URLField(blank=True, null=True)
    linkedin_url = models.URLField(blank=True, null=True)
    twitter_url = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        db_table = "nyxcipher"

    def __str__(self):
        return self.name


class Experience(models.Model):
    start_year = models.IntegerField()
    end_year = models.CharField(max_length=20, blank=True, null=True)  # allows "Present" or numeric year
    role = models.CharField(max_length=255)
    nyxcipher = models.ForeignKey(Nyxcipher, related_name="experience", on_delete=models.CASCADE)

    class Meta:
        db_table = "experiences"

    def __str__(self):
        return f"{self.role} ({self.start_year} - {self.end_year or 'Present'})"


class Education(models.Model):
    degree = models.CharField(max_length=255)
    institution = models.CharField(max_length=255)
    year = models.IntegerField()
    nyxcipher = models.ForeignKey(Nyxcipher, related_name="education", on_delete=models.CASCADE)

    class Meta:
        db_table = "educations"

    def __str__(self):
        return f"{self.degree} - {self.institution} ({self.year})"


class Certification(models.Model):
    name = models.CharField(max_length=255)
    issuer = models.CharField(max_length=255)
    year = models.IntegerField()
    url = models.URLField(blank=True, null=True)
    nyxcipher = models.ForeignKey(Nyxcipher, related_name="certifications", on_delete=models.CASCADE)

    class Meta:
        db_table = "certifications"

    def __str__(self):
        return f"{self.name} - {self.issuer}"
