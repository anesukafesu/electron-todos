<script lang="ts">
  import { onMount } from 'svelte';
  import { store as todosStore } from './stores/todos';

  let taskInput = '';

  export async function loadTodos() {
    const data = await window.api.getTodos();
    todosStore.set(data);
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    if (!taskInput) {
      return;
    }

    await window.api.createTodo({ task: taskInput, done: false });

    taskInput = '';

    loadTodos();
  }

  async function toggleDone(id: string) {
    await window.api.toggleDone(id);
    loadTodos();
  }

  async function deleteTodo(id: string) {
    await window.api.deleteTodo(id);
    loadTodos();
  }

  onMount(() => loadTodos());
</script>

<h1>Todo List</h1>
<form onsubmit={handleSubmit}>
  <input type="text" bind:value={taskInput} placeholder="Enter a todo..." />
</form>
<ul>
  {#each $todosStore as todo}
    <li>
      <span class={[{ done: todo.done }]}>{todo.task}</span>
      <div>
        <button onclick={() => toggleDone(todo.id)}>✅</button>
        <button onclick={() => deleteTodo(todo.id)}>🚮</button>
      </div>
    </li>
  {/each}
</ul>

<style>
  h1 {
    text-align: center;
    margin: 40px 0;
  }

  form {
    max-width: 380px;
    margin: 50px auto;
    display: flex;
  }

  input[type='text'] {
    border: none;
    background: inherit;
    font-size: 2rem;
    outline: none;
    color: white;
  }

  ul {
    max-width: 400px;
    margin: 0 auto;
    padding: 0 10px;
  }

  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: rgb(61, 61, 61);
    margin: 10px 0;
  }

  .done {
    text-decoration: line-through;
    color: gray;
    font-style: italic;
  }

  button {
    background-color: inherit;
    border: none;
    font-size: 1.5rem;
  }
</style>
