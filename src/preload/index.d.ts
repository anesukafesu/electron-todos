import { ElectronAPI } from '@electron-toolkit/preload';
import { Todo } from '../main/services/todos-store';

declare global {
  interface Window {
    electron: ElectronAPI;
    api: {
      getTodos: () => Promise<Todo[]>;
      createTodo: (todo: { task: string; done: boolean }) => Promise<Todo>;
      toggleDone: (id: string) => Promise<boolean>;
      deleteTodo: (id: string) => Promise<void>;
    };
  }
}
