# Task API

## Get all tasks
```bash
curl http://localhost:3000/api/tasks
```

## Create Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json"  \
  -d '{"title":"Créer une config Docker","description":"Task description"}'
```

## Get Single Task
## Update Task
## Toggle Task Completion
## Delete Task
 