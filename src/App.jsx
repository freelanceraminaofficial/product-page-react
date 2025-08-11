import React, { useState } from "react";
import { create, createStore } from "zustand";

const App = () => {
  // Counter
  const [count, setCount] = useState(0);
  // Togglr button
  const [isOn, setIsOn] = useState(false);
  // Name input
  const [name, setName] = useState("");
  // Number input
  const [age, setAge] = useState(18);
  // Color picker
  const [color, setColor] = useState("#ffffff");
  // Show/hide password
  const [showPassword, setShowPassword] = useState(false);
  // Search query
  const [search, setSearch] = useState("");
  // Modal open/close
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Language switch
  const [language, setLanguage] = useState("en");
  // Dark mode toggle
  const [darkMode, setDarkMode] = useState(false);

  const usePage = create((set) => ({
    page: 1,
    next: () => set((state) => ({ page: state.page + 1 })),
    prev: () => set((state) => ({ page: Math.max(1, state.page - 1) })),
  }));
};

const usePage = create((set) => ({
  page: 1,
  next: () => set((state) => ({ page: state.page + 1 })),
  prev: () => set((state) => ({ page: Math.max(1, state.page - 1) })),
}));

const useSearch = create((set) => ({
  query: "",
  setQuery: (q) => set({ query: q }),
}));

const useSearch = create((set) => ({
  query: "",
  setQuery: (q) => set({ query: q }),
}));

const useCart = create((set) => ({
  items: [],
  add: (item) => set((state) => ({ items: [...state.items, item] })),
  remove: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
}));

const initialState = { count: 0 };
const useStore = create((set) => ({
  ...initialState,
  reset: () => set(initialState),
}));

const useTheme = create((set) => ({
  dark: false,
  toggle: () => set((state) => ({ dark: !state.dark })),
}));

const useThemes = create((set) => ({
  dark: false,
  toggle: () => set((state) => ({ dark: !state.dark })),
}));

const useAuth = create((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}));

const useModal = create((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));

const useNotification = create((set) => ({
  message: "",
  show: () => set({ message: msg }),
  clear: () => set({ message: "" }),
}));

const useForm = create((set) => ({
  fields: { name: "", email: "" },
  updateField: (key, value) =>
    set((state) => ({ fields: { ...state.fields, [key]: value } })),
}));

const useLang = create((set) => ({
  lang: "en",
  setLang: (lang) => set({ lang }),
}));

const useScroll = create((set) => ({
  scrollY: 0,
  updateScroll: (y) => set({ scrollY: y }),
}));

const useDrag = create((set) => ({
  position: { x: 0, y: 0 },
  update: (x, y) => set({ position: { x, y } }),
}));

const useMenu = create((set) => ({
  open: false,
  toggle: () => set((state) => ({ open: !state.open })),
}));

const useSocket = create(
  (set = {
    message: [],
    addMessage: (msg) => set((state) => ({ message: [...state.message, msg] })),
  })
);

const useStepper = create((set) => ({
  step: 1,
  next: () => set((state) => ({ step: state.step + 1 })),
  prev: () => set((state) => ({ step: state.step - 1 })),
}));

const useToast = create((set) => ({
  toasts: [],
  addToast: (msg) =>
    set((state) => ({ toasts: [...state.toasts, { id: Date.now(), msg }] })),
}));

export const counterStore = createStore(() => ({ count: 0 }));

export default App;
