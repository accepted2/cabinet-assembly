from django.test import TestCase

# Create your tests here.


class PlannerPageTests(TestCase):
    def test_planner_page(self):
        response = self.client.get('/planner/')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'planner-app/index.html')
        self.assertContains(response, '3D-планировщик')
