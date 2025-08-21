export async function addTask(task) {

    const userId = localStorage.getItem("user_id");

  const response = await fetch('http://localhost:8080/task', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: task.title,
      description: task.description,
      asignUser: userId,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || response.statusText)
  }

  return await response.json()
}