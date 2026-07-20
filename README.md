# GradeTracker

## Student Academic Planner & GPA Calculator

GradeTracker is a web application developed to help students manage their academic records. It allows users to add courses, calculate GPA and CGPA, view academic standing, and track academic progress.

## Features

- Add and manage courses
- GPA Calculator
- CGPA Calculator
- Academic Standing
- GPA Progress Chart
- Course History

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Chart.js
- Docker
- Git & GitHub
- Nginx

## Project Structure


GradeTracker/
│── index.html
│── courses.html
│── calculator.html
│── history.html
│── about.html
│── index.css
│── index.js
│── home.js
│── calculator.js
│── history.js
│── Dockerfile
│── README.md


## Running the Project

### Run locally

Open index.html with Live Server in VS Code.

### Run with Docker

Build the image:

bash
docker build -t gradetracker .


Run the container:

bash
docker run -d -p 8080:80 gradetracker


Open:


http://localhost:8080


## Author

*Akudung Fatti Emmanuel*

GitHub: https://github.com/fatti-cyb