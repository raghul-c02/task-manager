from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# In-memory storage for tasks
tasks = []
task_id = 1

# Home route - renders HTML page
@app.route('/')
def index():
    return render_template('index.html')

# Get all tasks
@app.route('/tasks', methods=['GET'])
def get_tasks():
    return jsonify(tasks)

# Add new task
@app.route('/tasks', methods=['POST'])
def add_task():
    global task_id
    data = request.get_json()
    new_task = {
        "id": task_id,
        "title": data['title'],
        "completed": False
    }
    tasks.append(new_task)
    task_id += 1
    return jsonify(new_task)

# Toggle task completion
@app.route('/tasks/<int:id>', methods=['PUT'])
def update_task(id):
    for task in tasks:
        if task['id'] == id:
            task['completed'] = not task['completed']
            return jsonify(task)
    return jsonify({"error": "Task not found"}), 404

# Delete a task
@app.route('/tasks/<int:id>', methods=['DELETE'])
def delete_task(id):
    global tasks
    tasks = [task for task in tasks if task['id'] != id]
    return jsonify({"message": "Deleted"})

if __name__ == '__main__':
    app.run(debug=True)
