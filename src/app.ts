import express from "express";
import type { Response, Request } from "express";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req: any, res: any) => {
  res.send("Hello World!");
});

interface Task {
  description: string;
  isComplete: boolean;
}

// would be better if key was a unique id
const tasks: { [key: string]: Task } = {};

// is this the right terminology? 'findTask' -- what would be the right verb for this get task
// bug: no /
app.get("/findTask", (req: Request, res: Response) => {
  const title = req.query.title as string;

  if (!title) {
    return res
      .status(400)
      .json({ error: "Task's Title is required to find" });
  }

  // get the task by title
  if (!(tasks[title])) {
    return res
      .status(400)
      .json({ error: `Could not find task from title ${title}` });
  }

  // status
  res.send(`Task Name: ${title} : ${JSON.stringify(tasks[title])}`)
});

app.get("/showAllTasks", (req: Request, res: Response) => {
  let displayString = ''

  for (let [title, task] of Object.entries(tasks)) {
    let taskDone = task['isComplete'] ? '✅' : '❌'
    displayString += `Task Name: ${title} : ${task['description']} - ${taskDone}\n`
  }

  // status
  res.send(displayString)
});


// need to use post
app.post("/createTask", (req: Request, res: Response) => {
  const body = req.body;

  if (!body || !body.title || !body.description) {
    return res
      .status(400)
      .json({ error: "Title and description are required" });
  }

  const newTask: Task = { description: body.description, isComplete: false };
  tasks[body.title] = newTask;

  // status
  return res.status(201).json({
    message: "Task created successfully",
    title: body.title, // this is bad in case we decide to mutate body.title ?? is mutate the right word
    task: newTask,
  });
});

/**
 * Update a task, by specifying field one wishes to update
 * @constructor
 * @param {string} title - The title by which we will get the to-do
 * @param {object} updateField - The field one wishes to update
 * @param {string} newFieldValue - The field one wishes to update
 */
// We could also just specify the fields we want to update as a data object
// I think this is better, but more complex logic is involved. So we will leave this as is for now.
app.post("/updateTask", (req: Request, res: Response) => {
  const body = req.body;

  // there must be a better way to check all required params are supplied
  if (!(body && body.title && body.updateField && body.newFieldValue)) {
    return res
      .status(400)
      .json({
        error: "Title and update field and the new field value are required",
      });
  }

  // get the task by title
  if (!tasks[body.title]) {
    return res
      .status(400)
      .json({ error: `Could not find task from title ${body.title}` });
  }
  const title: string = body.title;
  (tasks[title] as any)[body.updateField] = body.newFieldValue;

  // status
  return res.status(201).json({
    message: "Task updated successfully",
    title: body.title, // this is bad in case we decide to mutate body.title ?? is mutate the right word
    task: tasks[title],
  });
});

/**
 * Mark a task as complete
 * @constructor
 * @param {string} title - The title we wish to set as done
 */
app.post("/setComplete", (req: Request, res: Response) => {
  const body = req.body;

  if (!(body || body.title)) {
    return res
      .status(400)
      .json({ error: "Task's Title is required to set as complete" });
  }

  // get the task by title
  if (!tasks[body.title]) {
    return res
      .status(400)
      .json({ error: `Could not find task from title ${body.title}` });
  }
  const title: string = body.title;
  (tasks[title] as any)["isComplete"] = true;

  // status
  return res.status(201).json({
    message: "Task set as complete successfully",
    title: body.title, // this is bad in case we decide to mutate body.title ?? is mutate the right word
    task: tasks[title],
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}. LOL`);
});
