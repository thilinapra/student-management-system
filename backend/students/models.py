from django.db import models

# Create your models here.
class Student(models.Model):
    name = models.CharField(max_length=100)      # Student name
    age = models.PositiveIntegerField()          # Age
    grade = models.CharField(max_length=20)      # Grade or class
    email = models.EmailField(blank=True)        # Email (optional)

    def __str__(self):
        return f"{self.name} ({self.id})"
