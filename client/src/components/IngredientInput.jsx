import { useState } from 'react';

export default function IngredientInput({ onChange }) {
    const [text, setText] = useState('');
    const [list, setList] = useState([]);

    const addIngredient = () => {
        const val = text.trim().toLowerCase();
        if (val && !list.includes(val)) {
            const updated = [...list, val];
            setList(updated);
            onChange(updated);
        }
        setText('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            addIngredient();
        }
    };

    const removeAt = (idx) => {
        const updated = list.filter((_, i) => i !== idx);
        setList(updated);
        onChange(updated);
    };

    return (
        <div className="flex flex-wrap gap-2 border rounded p-2">
            {list.map((ing, idx) => (
                <span key={idx} className="flex items-center bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                    {ing}
                    <button
                        onClick={() => removeAt(idx)}
                        className="ml-1 text-red-500 hover:text-red-700"
                    >
                        &times;
                    </button>
                </span>
            ))}
            <input
                type="text"
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type ingredient and press Enter"
                className="flex-grow outline-none p-1"
            />
        </div>
    );
}
