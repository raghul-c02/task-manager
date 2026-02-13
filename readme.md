Task Manager Application:

Overview:

This is a simple Task Manager web application built using Python (Flask) for the backend and HTML, CSS, JavaScript for the frontend.

The application allows users to:

* Add new tasks
* View all tasks
* Mark tasks as completed
* Delete tasks


The frontend communicates with the backend using Fetch API, so tasks can be updated without refreshing the page.

How to Run the Application:
* Make sure Python 3 is installed on the system.
* Install Flask if not already installed:
* pip install flask



project-folder/
│
├─ app.py
├─ templates/
│   └─ index.html
├─ static/
│   ├─ stylee.css
│   └─ scropt.js
└─ launch.json  


Run the Flask server:

* python app.py


Open  web browser and go to:

http://127.0.0.1:5000


Now add tasks, mark them as completed, and delete tasks.


Technologies Used:

* Backend: Python, Flask
* Frontend: HTML, CSS, JavaScript
* Storage: In-memory Python list

Difficulties Faced:

* Handling frontend-backend communication with Fetch API
* Updating the task list dynamically without page refresh
* Managing task IDs in memory for updates and deletions
* Ensuring checkbox state and strikethrough text remain synced with backend