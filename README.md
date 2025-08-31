curl -X POST http://localhost:3000/createTask \
                                      -H "Content-Type: application/json" \
                                      -d '{"title":"MyTask","description":"Do something"}'

// Update a task
curl -X POST http://localhost:3000/updateTask \
 -H "Content-Type: application/json" \
 -d '{"title":"MyTask", "updateField" : "description", "newFieldValue": "Do anything"}'

// Set Complete
curl -X POST http://localhost:3000/setComplete \
 -H "Content-Type: application/json" \
 -d '{"title":"MyTask"}'

