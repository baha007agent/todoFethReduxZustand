import { useEffect, useState } from 'react';
import { usePostsStore } from '../usePostsStore';
import useToDoStore from '../useToDoStore';

export default function Users() {
  const { posts, fethPostsZus } = usePostsStore();

  const [text, setText] = useState('');
  const { todos, addTodo } = useToDoStore();

  const handleAdd = () => {
    if (!text.trim()) return;

    addTodo(text);
    setText('');
  };

  useEffect(() => {
    fethPostsZus();
  }, []);

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="todo"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>add</button>
        <ul>
          {todos.map((todo) => (
            <li>{todo}</li>
          ))}
        </ul>
      </div>
      {/* {posts.map((item) => (
        <p style={{ color: 'red' }} key={item.id}>
          {item.name}
        </p>
      ))} */}
    </div>
  );
}
