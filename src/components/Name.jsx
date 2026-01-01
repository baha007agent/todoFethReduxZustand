import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fethPosts } from '../postsSlice';
import { addTodo } from '../todoRuduxSlice';

export default function Name() {
  const data = useSelector((state) => state.posts.data);
  const list = useSelector((state) => state.todo.list);

  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    dispath(addTodo(text));
    setText('');
  };

  const dispath = useDispatch();

  useEffect(() => {
    dispath(fethPosts());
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
          {list.map((todo) => (
            <li>{todo}</li>
          ))}
        </ul>
      </div>
      {data.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
}
