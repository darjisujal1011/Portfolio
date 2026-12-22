from flask import render_template

from data import projects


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

    @app.route("/project/<name>")
    def project(name):

        return render_template(
            "project.html",
            project=projects[name]
        )