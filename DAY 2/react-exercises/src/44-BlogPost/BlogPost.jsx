/*
 * 44-BlogPost  ·  Likes, comments and bookmark with useReducer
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
import './BlogPost.css';

const initialState = { likes: 0, comments: [], isBookmarked: false };

function BlogPost() {
  // TODO 44-BlogPost: write a reducer (LIKE, ADD_COMMENT, TOGGLE_BOOKMARK) and use it with useReducer(reducer, initialState)
  const state = initialState;

  return (
    <div className="BlogPost">
      <h3>My first blog post {state.isBookmarked && '🔖'}</h3>
      <div className="BlogPost__actions">
        {/* TODO 44-BlogPost: every button dispatches an action */}
        <button>❤ Like ({state.likes})</button>
        <button>Add comment</button>
        <button>{state.isBookmarked ? 'Remove bookmark' : 'Bookmark'}</button>
      </div>
      <ul>
        {state.comments.map((comment, index) => (
          <li key={index}>{comment}</li>
        ))}
      </ul>
    </div>
  );
}

export default BlogPost;
