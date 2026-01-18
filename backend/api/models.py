from django.db import models
from django.contrib.auth.models import User

class Trainer(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    specialization = models.CharField(max_length=100)
    certification = models.CharField(max_length=200)
    experience_years = models.IntegerField(default=0)

    def __str__(self):
        return self.user.username

class Client(models.Model):
    trainer = models.ForeignKey(Trainer, on_delete=models.SET_NULL, null=True, related_name='clients')
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=15)
    goal = models.CharField(max_length=255) # e.g., "Weight Loss", "Muscle Gain"
    joined_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Session(models.Model):
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='sessions')
    date = models.DateTimeField()
    duration_minutes = models.IntegerField(default=60)
    notes = models.TextField(blank=True)
    is_completed = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.client.name} - {self.date}"
