
export const createTodo = async (req: Request, res: Response) => {
    const todo = req.body;
    try {
        const result = await todoService.createTodo(todo);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}