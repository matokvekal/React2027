import './App.css';
import Exercise from './_shared/Exercise.jsx';
import FirstComponent from './01-FirstComponent-V/FirstComponent.jsx';
import JsxExpressions from './02-JsxExpressions-V/JsxExpressions.jsx';
import PageLayout from './03-PageLayout-V/PageLayout.jsx';
import StyledBoxes from './04-StyledBoxes/StyledBoxes.jsx';
import CssModules from './05-CssModules-V/CssModules.jsx';
import StatusList from './06-StatusList/StatusList.jsx';
import FlexNavbar from './07-FlexNavbar-V/FlexNavbar.jsx';
import FlexCards from './08-FlexCards/FlexCards.jsx';
import StyledButtons from './09-StyledButtons/StyledButtons.jsx';
import Blob from './10-Blob-V/Blob.jsx';
import BlobButton from './11-BlobButton/BlobButton.jsx';
import UserCard from './12-UserCard/UserCard.jsx';
import StatusMessage from './13-StatusMessage/StatusMessage.jsx';
import EventHandling from './14-EventHandling-V/EventHandling.jsx';
import List from './15-List-V/List.jsx';
import ProductList from './16-ProductList/ProductList.jsx';
import InStockProducts from './17-InStockProducts/InStockProducts.jsx';
import Categories from './18-Categories/Categories.jsx';
import Counter from './19-Counter-V/Counter.jsx';
import RandomNumber from './20-RandomNumber/RandomNumber.jsx';
import Hide from './21-Hide/Hide.jsx';
import LastClick from './22-LastClick/LastClick.jsx';
import Record from './23-Record/Record.jsx';
import FavoriteNumber from './24-FavoriteNumber/FavoriteNumber.jsx';
import ColorButtons from './25-ColorButtons/ColorButtons.jsx';
import Toggle from './26-Toggle/Toggle.jsx';
import Mirror from './27-Mirror-V/Mirror.jsx';
import FullName from './28-FullName/FullName.jsx';
import President from './29-President/President.jsx';
import YayValidator from './30-YayValidator/YayValidator.jsx';
import ProfileForm from './31-ProfileForm-V/ProfileForm.jsx';
import RegexValidator from './32-RegexValidator/RegexValidator.jsx';
import FormikForm from './33-FormikForm/FormikForm.jsx';
import Filter from './34-Filter-V/Filter.jsx';
import Tasks from './35-Tasks-V/Tasks.jsx';
import Remover from './36-Remover/Remover.jsx';
import EmployeesTable from './37-EmployeesTable-V/EmployeesTable.jsx';
import FunctionalUpdates from './38-FunctionalUpdates-V/FunctionalUpdates.jsx';
import StateBatching from './39-StateBatching/StateBatching.jsx';
import ImmutableTodos from './40-ImmutableTodos-V/ImmutableTodos.jsx';
import NestedProfile from './41-NestedProfile/NestedProfile.jsx';
import CartTotal from './42-CartTotal/CartTotal.jsx';
import SmartParagraph from './43-SmartParagraph/SmartParagraph.jsx';
import BlogPost from './44-BlogPost/BlogPost.jsx';
import TaskBoard from './45-TaskBoard/TaskBoard.jsx';
import ColorPicker from './46-ColorPicker-V/ColorPicker.jsx';
import TemperatureConverter from './47-TemperatureConverter/TemperatureConverter.jsx';
import Composition from './48-Composition/Composition.jsx';
import TodoSplit from './49-TodoSplit/TodoSplit.jsx';
import RerenderDemo from './50-RerenderDemo/RerenderDemo.jsx';
import KeyedInputs from './51-KeyedInputs/KeyedInputs.jsx';
import InfiniteLoop from './52-InfiniteLoop/InfiniteLoop.jsx';
import PureRender from './53-PureRender/PureRender.jsx';
import DocumentTitle from './54-DocumentTitle/DocumentTitle.jsx';
import Clock from './55-Clock-V/Clock.jsx';
import EffectDependencies from './56-EffectDependencies/EffectDependencies.jsx';
import EffectLoops from './57-EffectLoops/EffectLoops.jsx';
import Timer from './58-Timer/Timer.jsx';
import WindowListeners from './59-WindowListeners/WindowListeners.jsx';
import StaleClosure from './60-StaleClosure/StaleClosure.jsx';
import StrictModeEffects from './61-StrictModeEffects/StrictModeEffects.jsx';
import Users from './62-Users-V/Users.jsx';
import FetchOnClick from './63-FetchOnClick/FetchOnClick.jsx';
import Weather from './64-Weather-V/Weather.jsx';
import RequestStates from './65-RequestStates/RequestStates.jsx';
import AbortFetch from './66-AbortFetch/AbortFetch.jsx';
import RaceCondition from './67-RaceCondition/RaceCondition.jsx';
import RefDom from './68-RefDom-V/RefDom.jsx';
import RefValues from './69-RefValues-V/RefValues.jsx';
import DebounceSearch from './70-DebounceSearch/DebounceSearch.jsx';
import DebounceEffect from './71-DebounceEffect/DebounceEffect.jsx';
import ThrottleMouse from './72-ThrottleMouse/ThrottleMouse.jsx';
import MemoChild from './73-MemoChild-V/MemoChild.jsx';
import MemoCallback from './74-MemoCallback/MemoCallback.jsx';
import UseMemoExpensive from './75-UseMemoExpensive-V/UseMemoExpensive.jsx';
import UseMemoReference from './76-UseMemoReference/UseMemoReference.jsx';
import MemoComparison from './77-MemoComparison/MemoComparison.jsx';
import CustomHookIntro from './78-CustomHookIntro-V/CustomHookIntro.jsx';
import DebounceHookDemo from './79-DebounceHookDemo-V/DebounceHookDemo.jsx';
import LocalStorageDemo from './80-LocalStorageDemo/LocalStorageDemo.jsx';
import UseFetchDemo from './81-UseFetchDemo/UseFetchDemo.jsx';
import ProductSearch from './82-ProductSearch/ProductSearch.jsx';
import PersistentTodos from './83-PersistentTodos/PersistentTodos.jsx';
import LapStopwatch from './84-LapStopwatch/LapStopwatch.jsx';
import UsersDashboard from './85-UsersDashboard/UsersDashboard.jsx';

/*
 * Every exercise is one box on the page.
 *   number = the folder name under src/  (so "go solve 19-Hide" means src/19-Hide/)
 *   task   = ONE short line shown in the box. The full explanation is the comment at the top of the exercise file.
 *
 * To add an exercise: create src/NN-MyExercise/MyExercise.jsx, import it here, and add one more <Exercise>.
 */
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>React Exercises</h1>
        <span className="App-badge">Solution</span>
      </header>
      <div className="exercises">

        {/* ================= 1. Components and JSX ================= */}
        <h2 className="section-title">Components and JSX</h2>
        <Exercise number="01-FirstComponent-V" task="Create your first component and use it twice">
          <FirstComponent />
        </Exercise>
        <Exercise number="02-JsxExpressions-V" task="Show data inside JSX with { } expressions">
          <JsxExpressions />
        </Exercise>
        <Exercise number="03-PageLayout-V" task="Split one page into small components">
          <PageLayout />
        </Exercise>

        {/* ================= 2. CSS, CSS Modules and Flexbox ================= */}
        <h2 className="section-title">CSS, CSS Modules and Flexbox</h2>
        <Exercise number="04-StyledBoxes" task="Style boxes with inline style and className">
          <StyledBoxes />
        </Exercise>
        <Exercise number="05-CssModules-V" task="Fix the CSS class collision with CSS Modules">
          <CssModules />
        </Exercise>
        <Exercise number="06-StatusList" task="Give each order a class by its status">
          <StatusList />
        </Exercise>
        <Exercise number="07-FlexNavbar-V" task="Build a navbar with Flexbox">
          <FlexNavbar />
        </Exercise>
        <Exercise number="08-FlexCards" task="Make a responsive row of cards">
          <FlexCards />
        </Exercise>
        <Exercise
          number="09-StyledButtons"
          task="Style the buttons with styled-components"
          deprecated="styled-components is in maintenance mode (no new features). Use CSS Modules (05) instead."
        >
          <StyledButtons />
        </Exercise>

        {/* ================= 3. Props and Events ================= */}
        <h2 className="section-title">Props and Events</h2>
        <Exercise number="10-Blob-V" task="Show the logo only when showLogo is true">
          <Blob />
        </Exercise>
        <Exercise number="11-BlobButton" task="Add a button that shows / hides the logo">
          <BlobButton />
        </Exercise>
        <Exercise number="12-UserCard" task="Read props and give them default values">
          <UserCard />
        </Exercise>
        <Exercise number="13-StatusMessage" task="Render a different message for each status">
          <StatusMessage />
        </Exercise>
        <Exercise number="14-EventHandling-V" task="Fix the buttons that fire at the wrong time">
          <EventHandling />
        </Exercise>

        {/* ================= 4. Lists, Map, Filter and Keys ================= */}
        <h2 className="section-title">Lists, Map, Filter and Keys</h2>
        <Exercise number="15-List-V" task="Render the items as a list with map">
          <List />
        </Exercise>
        <Exercise number="16-ProductList" task="Render the products with stable keys">
          <ProductList />
        </Exercise>
        <Exercise number="17-InStockProducts" task="Show only in-stock products, sorted by price">
          <InStockProducts />
        </Exercise>
        <Exercise number="18-Categories" task="Render categories with their products inside">
          <Categories />
        </Exercise>

        {/* ================= 5. useState and State Management ================= */}
        <h2 className="section-title">useState and State Management</h2>
        <Exercise number="19-Counter-V" task="Make the button increase the counter">
          <Counter />
        </Exercise>
        <Exercise number="20-RandomNumber" task="Show a random number from 1 to 100">
          <RandomNumber />
        </Exercise>
        <Exercise number="21-Hide" task="Click the button → the text disappears forever">
          <Hide />
        </Exercise>
        <Exercise number="22-LastClick" task="Show which button was clicked last">
          <LastClick />
        </Exercise>
        <Exercise number="23-Record" task="Show the time of the last click">
          <Record />
        </Exercise>
        <Exercise number="24-FavoriteNumber" task="Click a number → write it in the blue box">
          <FavoriteNumber />
        </Exercise>
        <Exercise number="25-ColorButtons" task="Click a color → paint the TEXT in it">
          <ColorButtons />
        </Exercise>
        <Exercise number="26-Toggle" task="Show / hide the blue circle on every click">
          <Toggle />
        </Exercise>
        <Exercise number="27-Mirror-V" task="Mirror the input into the blue box">
          <Mirror />
        </Exercise>
        <Exercise number="28-FullName" task="Green for a full name, red if not">
          <FullName />
        </Exercise>
        <Exercise number="29-President" task="Click a president → show his full name">
          <President />
        </Exercise>
        <Exercise number="30-YayValidator" task="Turn the input green when it contains “yay”">
          <YayValidator />
        </Exercise>
        <Exercise number="31-ProfileForm-V" task="Build a form with one state object">
          <ProfileForm />
        </Exercise>
        <Exercise number="32-RegexValidator" task="Validate email, phone and password with regex">
          <RegexValidator />
        </Exercise>
        <Exercise
          number="33-FormikForm"
          task="Build a validated form with Formik + Yup"
          deprecated="Formik is no longer actively maintained. Use controlled inputs (31, 32) or React Hook Form."
        >
          <FormikForm />
        </Exercise>
        <Exercise number="34-Filter-V" task="Filter the list as you type">
          <Filter />
        </Exercise>
        <Exercise number="35-Tasks-V" task="Add tasks to the list">
          <Tasks />
        </Exercise>
        <Exercise number="36-Remover" task="Click an item → remove it">
          <Remover />
        </Exercise>
        <Exercise number="37-EmployeesTable-V" task="Delete and sort the employees table">
          <EmployeesTable />
        </Exercise>
        <Exercise number="38-FunctionalUpdates-V" task="Make “+3” really add 3">
          <FunctionalUpdates />
        </Exercise>
        <Exercise number="39-StateBatching" task="Count the renders: one per click">
          <StateBatching />
        </Exercise>
        <Exercise number="40-ImmutableTodos-V" task="Fix add, toggle and remove without mutating">
          <ImmutableTodos />
        </Exercise>
        <Exercise number="41-NestedProfile" task="Update a nested object without mutating">
          <NestedProfile />
        </Exercise>
        <Exercise number="42-CartTotal" task="Fix the cart total that goes out of sync">
          <CartTotal />
        </Exercise>
        <Exercise number="43-SmartParagraph" task="Toggle between the short and the full paragraph">
          <SmartParagraph />
        </Exercise>
        <Exercise number="44-BlogPost" task="Likes, comments and bookmark with useReducer">
          <BlogPost />
        </Exercise>
        <Exercise number="45-TaskBoard" task="Manage the task board with useReducer">
          <TaskBoard />
        </Exercise>

        {/* ================= 6. Component Communication ================= */}
        <h2 className="section-title">Component Communication</h2>
        <Exercise number="46-ColorPicker-V" task="Tell the parent which color was picked">
          <ColorPicker />
        </Exercise>
        <Exercise number="47-TemperatureConverter" task="Keep °C and °F in sync">
          <TemperatureConverter />
        </Exercise>
        <Exercise number="48-Composition" task="Build wrappers that render their children">
          <Composition />
        </Exercise>
        <Exercise number="49-TodoSplit" task="Split the todo list into small components">
          <TodoSplit />
        </Exercise>

        {/* ================= 7. Rendering and Component Lifecycle ================= */}
        <h2 className="section-title">Rendering and Component Lifecycle</h2>
        <Exercise number="50-RerenderDemo" task="Stop the children from re-rendering">
          <RerenderDemo />
        </Exercise>
        <Exercise number="51-KeyedInputs" task="Fix the notes that jump to the wrong person">
          <KeyedInputs />
        </Exercise>
        <Exercise number="52-InfiniteLoop" task="Fix the “Too many re-renders” crash">
          <InfiniteLoop />
        </Exercise>
        <Exercise number="53-PureRender" task="Make the render pure">
          <PureRender />
        </Exercise>

        {/* ================= 8. useEffect and Cleanup ================= */}
        <h2 className="section-title">useEffect and Cleanup</h2>
        <Exercise number="54-DocumentTitle" task="Show the counter in the browser tab title">
          <DocumentTitle />
        </Exercise>
        <Exercise number="55-Clock-V" task="Show a live clock that ticks every second">
          <Clock />
        </Exercise>
        <Exercise number="56-EffectDependencies" task="Fix the chat room that never reconnects">
          <EffectDependencies />
        </Exercise>
        <Exercise number="57-EffectLoops" task="Stop the two useEffect infinite loops">
          <EffectLoops />
        </Exercise>
        <Exercise number="58-Timer" task="Build a timer: Play / Pause / Reset">
          <Timer />
        </Exercise>
        <Exercise number="59-WindowListeners" task="Remove the window listeners on unmount">
          <WindowListeners />
        </Exercise>
        <Exercise number="60-StaleClosure" task="Fix the counter and auto-save stuck on old values">
          <StaleClosure />
        </Exercise>
        <Exercise number="61-StrictModeEffects" task="Make the effect survive StrictMode">
          <StrictModeEffects />
        </Exercise>

        {/* ================= 9. Fetch and REST API ================= */}
        <h2 className="section-title">Fetch and REST API</h2>
        <Exercise number="62-Users-V" task="Fetch the users and list their names">
          <Users />
        </Exercise>
        <Exercise number="63-FetchOnClick" task="Load the products when the button is clicked">
          <FetchOnClick />
        </Exercise>
        <Exercise number="64-Weather-V" task="Find the hottest and the coldest day">
          <Weather />
        </Exercise>
        <Exercise number="65-RequestStates" task="Show Loading, Error, Empty and Success">
          <RequestStates />
        </Exercise>
        <Exercise number="66-AbortFetch" task="Cancel the request with AbortController">
          <AbortFetch />
        </Exercise>
        <Exercise number="67-RaceCondition" task="Always show the user that was clicked last">
          <RaceCondition />
        </Exercise>

        {/* ================= 10. useRef ================= */}
        <h2 className="section-title">useRef</h2>
        <Exercise number="68-RefDom-V" task="Focus and scroll with useRef">
          <RefDom />
        </Exercise>
        <Exercise number="69-RefValues-V" task="Keep a value between renders with useRef">
          <RefValues />
        </Exercise>

        {/* ================= 11. Debounce and Throttle ================= */}
        <h2 className="section-title">Debounce and Throttle</h2>
        <Exercise number="70-DebounceSearch" task="Search only after the user stops typing">
          <DebounceSearch />
        </Exercise>
        <Exercise number="71-DebounceEffect" task="Debounce the search with useEffect">
          <DebounceEffect />
        </Exercise>
        <Exercise number="72-ThrottleMouse" task="Update the mouse position at most every 200 ms">
          <ThrottleMouse />
        </Exercise>

        {/* ================= 12. Memoization and Performance ================= */}
        <h2 className="section-title">Memoization and Performance</h2>
        <Exercise number="73-MemoChild-V" task="Skip the useless re-render with React.memo">
          <MemoChild />
        </Exercise>
        <Exercise number="74-MemoCallback" task="Fix memo with useCallback">
          <MemoCallback />
        </Exercise>
        <Exercise number="75-UseMemoExpensive-V" task="Stop the slow calculation on every keystroke">
          <UseMemoExpensive />
        </Exercise>
        <Exercise number="76-UseMemoReference" task="Keep the same array between renders">
          <UseMemoReference />
        </Exercise>
        <Exercise number="77-MemoComparison" task="Compare with and without memo">
          <MemoComparison />
        </Exercise>

        {/* ================= 13. Custom Hooks ================= */}
        <h2 className="section-title">Custom Hooks</h2>
        <Exercise number="78-CustomHookIntro-V" task="Write useToggle and useCounter">
          <CustomHookIntro />
        </Exercise>
        <Exercise number="79-DebounceHookDemo-V" task="Write a useDebounce hook">
          <DebounceHookDemo />
        </Exercise>
        <Exercise number="80-LocalStorageDemo" task="Write a useLocalStorage hook">
          <LocalStorageDemo />
        </Exercise>
        <Exercise number="81-UseFetchDemo" task="Write a useFetch hook">
          <UseFetchDemo />
        </Exercise>

        {/* ================= 14. Advanced Combined Exercises ================= */}
        <h2 className="section-title">Advanced Combined Exercises</h2>
        <Exercise number="82-ProductSearch" task="Build a product search page">
          <ProductSearch />
        </Exercise>
        <Exercise number="83-PersistentTodos" task="Build a todo app that survives a reload">
          <PersistentTodos />
        </Exercise>
        <Exercise number="84-LapStopwatch" task="Build a stopwatch with laps">
          <LapStopwatch />
        </Exercise>
        <Exercise number="85-UsersDashboard" task="Build a users dashboard">
          <UsersDashboard />
        </Exercise>
      </div>
    </div>
  );
}

export default App;
