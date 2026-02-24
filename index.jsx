import React from "react";
const Test = () => {
  // from https://react.dev/reference/eslint-plugin-react-hooks/lints/exhaustive-deps
  useEffect(() => {
    console.log(count);
  }, []); // Missing 'count'

  // ❌ Missing prop
  useEffect(() => {
    fetchUser(userId);
  }, []); // Missing 'userId'

  // ❌ Incomplete dependencies
  useMemo(() => {
    return items.sort(sortOrder);
  }, [items]); // Missing 'sortOrder'

  //from https://react.dev/reference/eslint-plugin-react-hooks/lints/rules-of-hooks
  // ✅ `use` can be conditional
  if (shouldFetch) {
    const data = use(fetchPromise);
  }

  // ✅ `use` can be in loops
  for (const promise of promises) {
    results.push(use(promise));
  }
};

// from https://react.dev/reference/eslint-plugin-react-hooks/lints/component-hook-factories
// ❌ Factory function creating components
function createComponent(defaultValue) {
  return function Component() {
    // ...
  };
}

// ❌ Component defined inside component
function Parent() {
  function Child() {
    // ...
  }

  return <Child />;
}

// ❌ Hook factory function
function createCustomHook(endpoint) {
  return function useData() {
    // ...
  };
}

// https://react.dev/reference/eslint-plugin-react-hooks/lints/error-boundaries
// ❌ Try/catch won't catch render errors
function Parent2() {
  try {
    return <ChildComponent />; // If this throws, catch won't help
  } catch (error) {
    return <div>Error occurred</div>;
  }
}

// https://react.dev/reference/eslint-plugin-react-hooks/lints/globals

// ❌ Global counter
let renderCount = 0;
function Component() {
  renderCount++; // Mutating global
  return <div>Count: {renderCount}</div>;
}

// ❌ Modifying window properties
function Component2({ userId }) {
  window.currentUser = userId; // Global mutation
  return <div>User: {userId}</div>;
}

// ❌ Global array push
const events = [];
function Component3({ event }) {
  events.push(event); // Mutating global array
  return <div>Events: {events.length}</div>;
}

// ❌ Cache manipulation
const cache = {};
function Component4({ id }) {
  if (!cache[id]) {
    cache[id] = fetchData(id); // Modifying cache during render
  }
  return <div>{cache[id]}</div>;
}

//immutability https://react.dev/reference/eslint-plugin-react-hooks/lints/immutability
// ❌ Array push mutation
function Component5() {
  const [items, setItems] = useState([1, 2, 3]);

  const addItem = () => {
    items.push(4); // Mutating!
    setItems(items); // Same reference, no re-render
  };
}

// ❌ Object property assignment
function Component6() {
  const [user, setUser] = useState({ name: "Alice" });

  const updateName = () => {
    user.name = "Bob"; // Mutating!
    setUser(user); // Same reference
  };
}

// ❌ Sort without spreading
function Component7() {
  const [items, setItems] = useState([3, 1, 2]);

  const sortItems = () => {
    setItems(items.sort()); // sort mutates!
  };
}

//https://react.dev/reference/eslint-plugin-react-hooks/lints/preserve-manual-memoization
// ❌ Missing dependencies in useMemo
function Component9({ data, filter }) {
  const filtered = useMemo(
    () => data.filter(filter),
    [data], // Missing 'filter' dependency
  );

  return <List items={filtered} />;
}

// ❌ Missing dependencies in useCallback
function Component10({ onUpdate, value }) {
  const handleClick = useCallback(() => {
    onUpdate(value);
  }, [onUpdate]); // Missing 'value'

  return <button onClick={handleClick}>Update</button>;
}

// Purity https://react.dev/reference/eslint-plugin-react-hooks/lints/purity

// ❌ Math.random() in render
function Component11() {
  const id = Math.random(); // Different every render
  return <div key={id}>Content</div>;
}

// ❌ Date.now() for values
function Component12() {
  const timestamp = Date.now(); // Changes every render
  return <div>Created at: {timestamp}</div>;
}

//refs https://react.dev/reference/eslint-plugin-react-hooks/lints/refs

// ❌ Reading ref during render
function Component13() {
  const ref = useRef(0);
  const value = ref.current; // Don't read during render
  return <div>{value}</div>;
}

// ❌ Modifying ref during render
function Component14({ value }) {
  const ref = useRef(null);
  ref.current = value; // Don't modify during render
  return <div />;
}

// set state in effect https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-effect

// ❌ Synchronous setState in effect
function Component15({ data }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(data); // Extra render, use initial state instead
  }, [data]);
}

// ❌ Setting loading state synchronously
function Component16() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true); // Synchronous, causes extra render
    fetchData().then(() => setLoading(false));
  }, []);
}

// ❌ Transforming data in effect
function Component17({ rawData }) {
  const [processed, setProcessed] = useState([]);

  useEffect(() => {
    setProcessed(rawData.map(transform)); // Should derive in render
  }, [rawData]);
}

// ❌ Deriving state from props
function Component18({ selectedId, items }) {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setSelected(items.find((i) => i.id === selectedId));
  }, [selectedId, items]);
}

// https://react.dev/reference/eslint-plugin-react-hooks/lints/set-state-in-render
// ❌ Unconditional setState directly in render
function Component19({ value }) {
  const [count, setCount] = useState(0);
  setCount(value); // Infinite loop!
  return <div>{count}</div>;
}

// https://react.dev/reference/eslint-plugin-react-hooks/lints/static-components

// ❌ Component defined inside component
function Parent5() {
  const ChildComponent = () => {
    // New component every render!
    const [count, setCount] = useState(0);
    return <button onClick={() => setCount(count + 1)}>{count}</button>;
  };

  return <ChildComponent />; // State resets every render
}

// ❌ Dynamic component creation
function Parent6({ type }) {
  const Component =
    type === "button" ? () => <button>Click</button> : () => <div>Text</div>;

  return <Component />;
}

//https://react.dev/reference/eslint-plugin-react-hooks/lints/unsupported-syntax

// ❌ Using eval in component
function Component20({ code }) {
  const result = eval(code); // Can't be analyzed
  return <div>{result}</div>;
}

// ❌ Dynamic property access with eval
function Component22({ propName }) {
  const value = eval(`props.${propName}`);
  return <div>{value}</div>;
}

// https://react.dev/reference/eslint-plugin-react-hooks/lints/use-memo
// ❌ No return value
function Component23({ data }) {
  const processed = useMemo(() => {
    data.forEach((item) => console.log(item));
    // Missing return!
  }, [data]);

  return <div>{processed}</div>; // Always undefined
}
