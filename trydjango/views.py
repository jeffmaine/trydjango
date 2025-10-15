
from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.renderers import TemplateHTMLRenderer
from rest_framework.request import Request
from rest_framework.views import APIView
from rest_framework import status



from trydjango.models import Blog, Certification, Education, Experience, Nyxcipher, Project
from trydjango.serializers import BlogSerializer, CertificationSerializer, EducationSerializer, ExperienceSerializer, NyxcipherSerializer, ProjectSerializer



class ProjectListCreate(APIView):
    def get(self, request: Request):
        limit = request.query_params.get("limit")
        projects = Project.objects.all().order_by("-created_at")
        if limit and limit.isdigit():
            projects = projects[:int(limit)]
        serializer = ProjectSerializer(projects, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request: Request):
        serializer = ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    

class ProjectDetail(APIView):
    def get_object(self, pk):
        try:
            return Project.objects.get(pk=pk)
        except Project.DoesNotExist:
            return None

    def get(self, request: Request, pk):
        project = self.get_object(pk)
        if not project:
            return Response(status=status.HTTP_404_NOT_FOUND)
        serializer = ProjectSerializer(project)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request, pk):
        project = self.get_object(pk)
        if not project:
            return Response(status=status.HTTP_404_NOT_FOUND)

        serializer = ProjectSerializer(project, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_202_ACCEPTED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request: Request, pk):
        project = self.get_object(pk)
        if not project:
            return Response(status=status.HTTP_404_NOT_FOUND)
        project.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class BlogListCreate(APIView):
    def get(self, request: Request):
        limit = request.query_params.get("limit")
        blogs = Blog.objects.all().order_by("-date_published")
        if limit and limit.isdigit():
            blogs = blogs[:int(limit)]
        serializer = BlogSerializer(blogs, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def post(self, request: Request):
        serializer = BlogSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    


class NyxcipherDetail(APIView):
    def get(self, request: Request):
        try:
            nyxcipher = Nyxcipher.objects.first()
            if not nyxcipher:
                return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
            serializer = NyxcipherSerializer(nyxcipher)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
    def post(self, request: Request):
        if Nyxcipher.objects.exists():
            return Response({"detail": "Nyxcipher profile already exists."}, status=status.HTTP_400_BAD_REQUEST)
        serializer = NyxcipherSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

    def put(self, request: Request):
        try:
            nyxcipher = Nyxcipher.objects.first()
            if not nyxcipher:
                return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
            serializer = NyxcipherSerializer(nyxcipher, data=request.data)
            if serializer.is_valid():
                serializer.save()
                return Response(serializer.data, status=status.HTTP_202_ACCEPTED)
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        


class NyxcipherExperience(APIView):
    def get(self, request: Request):
        try:
            nyxcipher = Nyxcipher.objects.prefetch_related('experiences').first()
            if not nyxcipher:
                return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
            experiences = nyxcipher.experience.all().order_by('-start_year')
            serializer = NyxcipherSerializer(nyxcipher)
            data = serializer.data
            data['experiences'] = [
                {
                    'start_year': exp.start_year,
                    'end_year': exp.end_year,
                    'role': exp.role
                } for exp in experiences
            ]
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

    def post(self, requests: Request):
        nyxcipher = Nyxcipher.objects.first()
        if not nyxcipher:
            return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
        data = ExperienceSerializer(data=requests.data)
        if data.is_valid():
            data.save(nyxcipher=nyxcipher)
            return Response(data.data, status=status.HTTP_201_CREATED)
        return Response(data.errors, status=status.HTTP_400_BAD_REQUEST)
    

    def put(self, request: Request, pk):
        try:
            experience = Experience.objects.get(pk=pk)
        except Experience.DoesNotExist:
            return Response({"detail": "Experience not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = ExperienceSerializer(experience, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class NyxcipherEducation(APIView):
    def get(self, request: Request):
        try:
            nyxcipher = Nyxcipher.objects.prefetch_related('educations').first()
            if not nyxcipher:
                return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
            education = nyxcipher.education.all().order_by('-start_year')
            serializer = NyxcipherSerializer(nyxcipher)
            data = serializer.data
            data['educations'] = [
                {
                    'degree': edu.degree,
                    'institution': edu.institution,
                    'year': edu.year
                } for edu in education
            ]
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

    def post(self, requests: Request):
        nyxcipher = Nyxcipher.objects.first()
        if not nyxcipher:
            return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
        data = EducationSerializer(data=requests.data)
        if data.is_valid():
            data.save(nyxcipher=nyxcipher)
            return Response(data.data, status=status.HTTP_201_CREATED)
        return Response(data.errors, status=status.HTTP_400_BAD_REQUEST)
    

    def put(self, request: Request, pk):
        try:
            eductation = Education.objects.get(pk=pk)
        except Education.DoesNotExist:
            return Response({"detail": "Education not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = EducationSerializer(eductation, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

        
class NyxcipherCertification(APIView):
    def get(self, request: Request):
        try:
            nyxcipher = Nyxcipher.objects.prefetch_related('certifications').first()
            if not nyxcipher:
                return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
            certifications = nyxcipher.certifications.all().order_by('-start_year')
            serializer = NyxcipherSerializer(nyxcipher)
            data = serializer.data
            data['certifications'] = [
                {
                    'name': certificate.degree,
                    'issuer': certificate.institution,
                    'year': certificate.year,
                    'url': certificate.url
                } for certificate in certifications
            ]
            return Response(data, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"detail": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        

    def post(self, requests: Request):
        nyxcipher = Nyxcipher.objects.first()
        if not nyxcipher:
            return Response({"detail": "Nyxcipher profile not found."}, status=status.HTTP_404_NOT_FOUND)
        data = CertificationSerializer(data=requests.data)
        if data.is_valid():
            data.save(nyxcipher=nyxcipher)
            return Response(data.data, status=status.HTTP_201_CREATED)
        return Response(data.errors, status=status.HTTP_400_BAD_REQUEST)
    

    def put(self, request: Request, pk):
        try:
            eductation = Certification.objects.get(pk=pk)
        except Certification.DoesNotExist:
            return Response({"detail": "Certification not found."}, status=status.HTTP_404_NOT_FOUND)

        serializer = CertificationSerializer(eductation, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    




class HomeView(APIView):
    renderer_classes = [TemplateHTMLRenderer]

    def get(self, request: Request):
        nyxcipher = Nyxcipher.objects.first()
        if not nyxcipher:
            pass  

        recent_projects = Project.objects.all()[:3]
        return Response(
            {'recent_projects': recent_projects},
            template_name="index.html"
        )
    

class ProjectsView(APIView):
    renderer_classes = [TemplateHTMLRenderer]

    def get(self, request: Request):
        projects = Project.objects.all().order_by("-created_at")
        return Response(
            {'projects': projects},
            template_name="projects.html"
        )
    

class AboutView(APIView):
    renderer_classes = [TemplateHTMLRenderer]

    def get(self, request: Request):
        nyxcipher = Nyxcipher.objects.first()
        if not nyxcipher:
            pass  

        experiences = Experience.objects.filter(nyxcipher=nyxcipher).order_by('-start_year')
        educations = Education.objects.filter(nyxcipher=nyxcipher).order_by('-year')
        certifications = Certification.objects.filter(nyxcipher=nyxcipher).order_by('-year')

        return Response(
            {
                'nyxcipher': nyxcipher,
                'experiences': experiences,
                'educations': educations,
                'certifications': certifications
            },
            template_name="about.html"
        )
    

class BlogsView(APIView):
    renderer_classes = [TemplateHTMLRenderer]

    def get(self, request: Request):
        blogs = Blog.objects.all().order_by("-date_published")
        return Response(
            {'blogs': blogs},
            template_name="blog.html"
        )
    
class ContactView(APIView):
    renderer_classes = [TemplateHTMLRenderer]

    def get(self, request: Request):
        return Response(
            {},
            template_name="contact.html"
        )