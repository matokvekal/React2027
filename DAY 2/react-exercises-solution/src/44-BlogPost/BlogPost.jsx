/*
 * 44-BlogPost  ·  Likes, comments and bookmark with useReducer   ✅ SOLUTION
 * ------------------------------------------------------------------
 * What we learn: Manage several related values with one 'useReducer': all the update logic lives in one pure reducer function.
 * Concepts: useReducer, actions and dispatch, pure reducer, switch
 *
 * Task:
 *   1. Write 'reducer(state, action)' with three cases: 'LIKE' (likes + 1), 'ADD_COMMENT' (add 'action.payload' to comments), 'TOGGLE_BOOKMARK'.
 *   2. Every case returns a new object ('{ ...state, ... }'). Add 'default: return state'.
 *   3. Use 'const [state, dispatch] = useReducer(reducer, initialState)', and make every button 'dispatch' its action.
 *
 * Expected result:
 *   - Like counts up, "Add comment" adds "Comment #1", "#2"…, Bookmark shows 🔖 next to the title.
 */
import { useReducer } from 'react';
import './BlogPost.css';

const initialState = { likes: 0, comments: [], isBookmarked: false };
function BlogPost() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="BlogPost">
      <h3>My first blog post {state.isBookmarked && '🔖'}</h3>
      <div className="BlogPost__actions">
        <button onClick={() => dispatch({ type: 'LIKE' })}>❤ Like ({state.likes})</button>
        <button
          onClick={() => dispatch({ type: 'ADD_COMMENT', payload: `Comment #${state.comments.length + 1}` })}
        >
          Add comment
        </button>
        <button onClick={() => dispatch({ type: 'TOGGLE_BOOKMARK' })}>
          {state.isBookmarked ? 'Remove bookmark' : 'Bookmark'}
        </button>
      </div>
      <ul>
        {state.comments.map((comment, index) => (
          <li key={index}>{comment}</li>
        ))}
      </ul>
    </div>
  );
}

function reducer(state, action) {
  switch (action.type) {
    case 'LIKE':
      return { ...state, likes: state.likes + 1 };
    case 'ADD_COMMENT':
      return { ...state, comments: [...state.comments, action.payload] };
    case 'TOGGLE_BOOKMARK':
      return { ...state, isBookmarked: !state.isBookmarked };
    default:
      return state;
  }
}


export default BlogPost;

/*
 * ===== TEACHER NOTES =====
 * **Solution:** a pure `reducer(state, action)` with a `switch` on `action.type`. Each case returns a NEW state object
 * (`{ ...state, likes: state.likes + 1 }`). The buttons only `dispatch({ type, payload })`.
 *
 * **React concepts:** `useReducer` = `useState` + all the update logic in one place. Good when several values change together
 * or there are many kinds of updates. This is the simple intro; 45-TaskBoard is a bigger task board.
 *
 * **Common mistakes:** mutating the state in the reducer (`state.likes++; return state;`) → no re-render;
 * forgetting `default: return state`.
 */
