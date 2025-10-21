

export interface Todo {
    todoid: string;
    todo_name: string;
    description: string;
    due_date: string;
    userid: string;  
}

export interface NewTodo{
    todo_name: string;
    description: string;
    due_date: string;
    userid: string;
}

export interface UpdateTodo{
    todo_name?: string;
    description?: string;
    due_date?: string;
    userid?: string;
}
