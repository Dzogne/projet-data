from django.db import models
import uuid

# Create your models here.

class Client(models.Model):
    GENDER_CHOICES = (
    ('Male','Male'),
    ('Female','Female'))
    MARRIED_CHOICES = (
    ('Yes', 'Yes'), 
    ('No', 'No'))
    EDUCATION_CHOICES = (
    ('Graduate', 'Graduate'), 
    ('Not Graduate', 'Not Graduate'))
    SELF_EMPLOYED_CHOICES = (
    ('Yes', 'Yes'), 
    ('No', 'No'))
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    firstname = models.CharField(max_length=100)
    lastname = models.CharField(max_length=100)
    Dependents = models.IntegerField(default=0)
    ApplicantIncome = models.FloatField(default=0)
    CoapplicantIncome = models.FloatField(default=0)
    LoanAmount = models.FloatField(default=0)
    Loan_Amount_Term = models.IntegerField(default=0)
    Credit_History = models.IntegerField(default=0)
    Gender = models.CharField(max_length=10, choices=GENDER_CHOICES)
    Married = models.CharField(max_length=10, choices=MARRIED_CHOICES)
    Education = models.CharField(max_length=20, choices=EDUCATION_CHOICES)
    Self_Employed = models.CharField(max_length=10, choices=SELF_EMPLOYED_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.firstname} {self.lastname}"

