import { JSONFilePreset } from 'lowdb/node';
import { Low } from 'lowdb';
import { randomUUID } from 'node:crypto';

export type Todo = {
  id: string;
  task: string;
  done: boolean;
};

class TodosStore {
  private readonly filename: string;
  private db: Low<Todo[]> | null = null;

  constructor() {
    this.filename = './todos.json';
  }

  async ensureDatabaseIsInitialised() {
    if (!this.db) {
      this.db = await JSONFilePreset(this.filename, [] as Todo[]);
    }
  }

  async getTodos() {
    await this.ensureDatabaseIsInitialised();
    return structuredClone(this.db!.data);
  }

  async createNewTodo(todo: { task: string; done: boolean }) {
    await this.ensureDatabaseIsInitialised();
    const newTodo = {
      id: randomUUID(),
      task: todo.task,
      done: todo.done
    };
    this.db!.data.push(newTodo);
    await this.db!.write();
    return structuredClone(newTodo);
  }

  async toggleTodoDone(id: string) {
    await this.ensureDatabaseIsInitialised();
    const todo = this.db!.data.find((todo) => todo.id === id);

    if (todo) {
      todo.done = !todo.done;
      await this.db!.write();
      return true;
    }

    return false;
  }

  async deleteTodo(id: string) {
    await this.ensureDatabaseIsInitialised();
    this.db!.data = this.db!.data.filter((todo) => todo.id !== id);
    await this.db!.write();
  }
}

export const store = new TodosStore();
