# React Exercises

React 19 + Vite. 85 exercises, from basic to advanced.

Each exercise is a box on one long scrollable page. The box shows a number and a name, for example **19-Hide**.
The code of that exercise is in the folder with the same name: `src/19-Hide/Hide.jsx`.

1. Open the file of the exercise.
2. Read the comment at the top: what we learn, the task, and the expected result.
3. Find the `TODO` comments and write the missing code.
4. Save: Vite reloads the page.

## Run

```bash
npm install
npm run dev      # open the printed URL (usually http://localhost:5173)
```

A box that crashes shows the error inside the box only. Fix the code and press ↺ at the top right of the box.

## Exercises

| Box / folder | Task | File |
|---|---|---|
| 01-FirstComponent | Create your first component and use it twice | `src/01-FirstComponent/FirstComponent.jsx` |
| 02-JsxExpressions | Show data inside JSX with { } expressions | `src/02-JsxExpressions/JsxExpressions.jsx` |
| 03-PageLayout | Split one page into small components | `src/03-PageLayout/PageLayout.jsx` |
| 04-StyledBoxes | Style boxes with inline style and className | `src/04-StyledBoxes/StyledBoxes.jsx` |
| 05-CssModules | Fix the CSS class collision with CSS Modules | `src/05-CssModules/CssModules.jsx` |
| 06-StatusList | Give each order a class by its status | `src/06-StatusList/StatusList.jsx` |
| 07-FlexNavbar | Build a navbar with Flexbox | `src/07-FlexNavbar/FlexNavbar.jsx` |
| 08-FlexCards | Make a responsive row of cards | `src/08-FlexCards/FlexCards.jsx` |
| 09-StyledButtons | Style the buttons with styled-components | `src/09-StyledButtons/StyledButtons.jsx` |
| 10-Blob | Show the logo only when showLogo is true | `src/10-Blob/Blob.jsx` |
| 11-BlobButton | Add a button that shows / hides the logo | `src/11-BlobButton/BlobButton.jsx` |
| 12-UserCard | Read props and give them default values | `src/12-UserCard/UserCard.jsx` |
| 13-StatusMessage | Render a different message for each status | `src/13-StatusMessage/StatusMessage.jsx` |
| 14-EventHandling | Fix the buttons that fire at the wrong time | `src/14-EventHandling/EventHandling.jsx` |
| 15-List | Render the items as a list with map | `src/15-List/List.jsx` |
| 16-ProductList | Render the products with stable keys | `src/16-ProductList/ProductList.jsx` |
| 17-InStockProducts | Show only in-stock products, sorted by price | `src/17-InStockProducts/InStockProducts.jsx` |
| 18-Categories | Render categories with their products inside | `src/18-Categories/Categories.jsx` |
| 19-Counter | Make the button increase the counter | `src/19-Counter/Counter.jsx` |
| 20-RandomNumber | Show a random number from 1 to 100 | `src/20-RandomNumber/RandomNumber.jsx` |
| 21-Hide | Click the button → the text disappears forever | `src/21-Hide/Hide.jsx` |
| 22-LastClick | Show which button was clicked last | `src/22-LastClick/LastClick.jsx` |
| 23-Record | Show the time of the last click | `src/23-Record/Record.jsx` |
| 24-FavoriteNumber | Click a number → write it in the blue box | `src/24-FavoriteNumber/FavoriteNumber.jsx` |
| 25-ColorButtons | Click a color → paint the TEXT in it | `src/25-ColorButtons/ColorButtons.jsx` |
| 26-Toggle | Show / hide the blue circle on every click | `src/26-Toggle/Toggle.jsx` |
| 27-Mirror | Mirror the input into the blue box | `src/27-Mirror/Mirror.jsx` |
| 28-FullName | Green for a full name, red if not | `src/28-FullName/FullName.jsx` |
| 29-President | Click a president → show his full name | `src/29-President/President.jsx` |
| 30-YayValidator | Turn the input green when it contains “yay” | `src/30-YayValidator/YayValidator.jsx` |
| 31-ProfileForm | Build a form with one state object | `src/31-ProfileForm/ProfileForm.jsx` |
| 32-RegexValidator | Validate email, phone and password with regex | `src/32-RegexValidator/RegexValidator.jsx` |
| 33-FormikForm | Build a validated form with Formik + Yup | `src/33-FormikForm/FormikForm.jsx` |
| 34-Filter | Filter the list as you type | `src/34-Filter/Filter.jsx` |
| 35-Tasks | Add tasks to the list | `src/35-Tasks/Tasks.jsx` |
| 36-Remover | Click an item → remove it | `src/36-Remover/Remover.jsx` |
| 37-EmployeesTable | Delete and sort the employees table | `src/37-EmployeesTable/EmployeesTable.jsx` |
| 38-FunctionalUpdates | Make “+3” really add 3 | `src/38-FunctionalUpdates/FunctionalUpdates.jsx` |
| 39-StateBatching | Count the renders: one per click | `src/39-StateBatching/StateBatching.jsx` |
| 40-ImmutableTodos | Fix add, toggle and remove without mutating | `src/40-ImmutableTodos/ImmutableTodos.jsx` |
| 41-NestedProfile | Update a nested object without mutating | `src/41-NestedProfile/NestedProfile.jsx` |
| 42-CartTotal | Fix the cart total that goes out of sync | `src/42-CartTotal/CartTotal.jsx` |
| 43-SmartParagraph | Toggle between the short and the full paragraph | `src/43-SmartParagraph/SmartParagraph.jsx` |
| 44-BlogPost | Likes, comments and bookmark with useReducer | `src/44-BlogPost/BlogPost.jsx` |
| 45-TaskBoard | Manage the task board with useReducer | `src/45-TaskBoard/TaskBoard.jsx` |
| 46-ColorPicker | Tell the parent which color was picked | `src/46-ColorPicker/ColorPicker.jsx` |
| 47-TemperatureConverter | Keep °C and °F in sync | `src/47-TemperatureConverter/TemperatureConverter.jsx` |
| 48-Composition | Build wrappers that render their children | `src/48-Composition/Composition.jsx` |
| 49-TodoSplit | Split the todo list into small components | `src/49-TodoSplit/TodoSplit.jsx` |
| 50-RerenderDemo | Stop the children from re-rendering | `src/50-RerenderDemo/RerenderDemo.jsx` |
| 51-KeyedInputs | Fix the notes that jump to the wrong person | `src/51-KeyedInputs/KeyedInputs.jsx` |
| 52-InfiniteLoop | Fix the “Too many re-renders” crash | `src/52-InfiniteLoop/InfiniteLoop.jsx` |
| 53-PureRender | Make the render pure | `src/53-PureRender/PureRender.jsx` |
| 54-DocumentTitle | Show the counter in the browser tab title | `src/54-DocumentTitle/DocumentTitle.jsx` |
| 55-Clock | Show a live clock that ticks every second | `src/55-Clock/Clock.jsx` |
| 56-EffectDependencies | Fix the chat room that never reconnects | `src/56-EffectDependencies/EffectDependencies.jsx` |
| 57-EffectLoops | Stop the two useEffect infinite loops | `src/57-EffectLoops/EffectLoops.jsx` |
| 58-Timer | Build a timer: Play / Pause / Reset | `src/58-Timer/Timer.jsx` |
| 59-WindowListeners | Remove the window listeners on unmount | `src/59-WindowListeners/WindowListeners.jsx` |
| 60-StaleClosure | Fix the counter and auto-save stuck on old values | `src/60-StaleClosure/StaleClosure.jsx` |
| 61-StrictModeEffects | Make the effect survive StrictMode | `src/61-StrictModeEffects/StrictModeEffects.jsx` |
| 62-Users | Fetch the users and list their names | `src/62-Users/Users.jsx` |
| 63-FetchOnClick | Load the products when the button is clicked | `src/63-FetchOnClick/FetchOnClick.jsx` |
| 64-Weather | Find the hottest and the coldest day | `src/64-Weather/Weather.jsx` |
| 65-RequestStates | Show Loading, Error, Empty and Success | `src/65-RequestStates/RequestStates.jsx` |
| 66-AbortFetch | Cancel the request with AbortController | `src/66-AbortFetch/AbortFetch.jsx` |
| 67-RaceCondition | Always show the user that was clicked last | `src/67-RaceCondition/RaceCondition.jsx` |
| 68-RefDom | Focus and scroll with useRef | `src/68-RefDom/RefDom.jsx` |
| 69-RefValues | Keep a value between renders with useRef | `src/69-RefValues/RefValues.jsx` |
| 70-DebounceSearch | Search only after the user stops typing | `src/70-DebounceSearch/DebounceSearch.jsx` |
| 71-DebounceEffect | Debounce the search with useEffect | `src/71-DebounceEffect/DebounceEffect.jsx` |
| 72-ThrottleMouse | Update the mouse position at most every 200 ms | `src/72-ThrottleMouse/ThrottleMouse.jsx` |
| 73-MemoChild | Skip the useless re-render with React.memo | `src/73-MemoChild/MemoChild.jsx` |
| 74-MemoCallback | Fix memo with useCallback | `src/74-MemoCallback/MemoCallback.jsx` |
| 75-UseMemoExpensive | Stop the slow calculation on every keystroke | `src/75-UseMemoExpensive/UseMemoExpensive.jsx` |
| 76-UseMemoReference | Keep the same array between renders | `src/76-UseMemoReference/UseMemoReference.jsx` |
| 77-MemoComparison | Compare with and without memo | `src/77-MemoComparison/MemoComparison.jsx` |
| 78-CustomHookIntro | Write useToggle and useCounter | `src/78-CustomHookIntro/CustomHookIntro.jsx` |
| 79-DebounceHookDemo | Write a useDebounce hook | `src/79-DebounceHookDemo/DebounceHookDemo.jsx` |
| 80-LocalStorageDemo | Write a useLocalStorage hook | `src/80-LocalStorageDemo/LocalStorageDemo.jsx` |
| 81-UseFetchDemo | Write a useFetch hook | `src/81-UseFetchDemo/UseFetchDemo.jsx` |
| 82-ProductSearch | Build a product search page | `src/82-ProductSearch/ProductSearch.jsx` |
| 83-PersistentTodos | Build a todo app that survives a reload | `src/83-PersistentTodos/PersistentTodos.jsx` |
| 84-LapStopwatch | Build a stopwatch with laps | `src/84-LapStopwatch/LapStopwatch.jsx` |
| 85-UsersDashboard | Build a users dashboard | `src/85-UsersDashboard/UsersDashboard.jsx` |
