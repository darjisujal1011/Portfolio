from flask import Flask
from routes import register_routes

app = Flask(__name__)

app.secret_key = "portfolio_secret_key"

register_routes(app)

if __name__ == "__main__":
    app.run(debug=True)

from flask import render_template


# =========================
# ALL PROJECTS DATA
# =========================

projects = {

    "facetrack": {

        "title": "FaceTrack Attendance System",

        "subtitle":
        "AI-powered face recognition attendance system built using Flask, OpenCV and SQLite.",

        "image": "images/projects/attendance.png",

        "tech": [

            "Python",

            "Flask",

            "OpenCV",

            "SQLite"

        ],

        "description":

        """
        FaceTrack is an AI-powered face recognition attendance system.

        The system allows administrators to register students,
        recognize faces using a camera and automatically record
        attendance in the database.

        It includes student registration, face recognition,
        attendance history and an admin dashboard.
        """

    },


    "timetable": {

        "title": "Time Table Generator",

        "subtitle":
        "Automated college timetable generation system designed to simplify timetable management.",

        "image": "images/projects/timetable.png",

        "tech": [

            "Java",

            "HTML",

            "CSS",

            "JavaScript"

        ],

        "description":

        """
        Time Table Generator is a software system designed
        to automatically generate college timetables.

        It helps manage subjects, teachers, classrooms and
        time slots efficiently.
        """

    },


    "portfolio": {

        "title": "Personal Portfolio",

        "subtitle":
        "Modern personal portfolio website showcasing my skills, projects and experience.",

        "image": "images/projects/portfolio.png",

        "tech": [

            "HTML",

            "CSS",

            "JavaScript",

            "Flask"

        ],

        "description":

        """
        This is my personal developer portfolio website.

        It showcases my skills, projects, education and
        development experience.
        """

    }

}


# =========================
# REGISTER ALL ROUTES
# =========================

def register_routes(app):


    # =========================
    # HOME PAGE
    # =========================

    @app.route("/")

    def home():

        return render_template(

            "index.html",

            projects=projects

        )


    # =========================
    # ALL PROJECTS PAGE
    # =========================

    @app.route("/projects")

    def all_projects():

        return render_template(

            "all_projects.html",

            projects=projects

        )


    # =========================
    # PROJECT DETAILS PAGE
    # =========================

    @app.route("/project/<key>")

    def project_details(key):


        project = projects.get(key)


        if project is None:

            return "Project Not Found", 404


        return render_template(

            "project_details.html",

            project=project

        )