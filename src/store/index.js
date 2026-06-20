import { createStore } from 'vuex'

const STORAGE_KEY = 'todos-main'

function loadFromStorage() {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

function saveToStorage(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
}

export default createStore({
  state: {
    todos: loadFromStorage(),
    currentFilter: 'all'
  },
  getters: {
    filteredTodos: (state) => {
      switch (state.currentFilter) {
        case 'active':
          return state.todos.filter(t => !t.completed)
        case 'completed':
          return state.todos.filter(t => t.completed)
        default:
          return state.todos
      }
    },
    totalCount: (state) => state.todos.length,
    activeCount: (state) => state.todos.filter(t => !t.completed).length
  },
  mutations: {
    ADD_TODO(state, text) {
      state.todos.push({
        id: Date.now(),
        text,
        completed: false
      })
      saveToStorage(state.todos)
    },
    DELETE_TODO(state, id) {
      state.todos = state.todos.filter(t => t.id !== id)
      saveToStorage(state.todos)
    },
    TOGGLE_TODO(state, id) {
      const target = state.todos.find(t => t.id === id)
      if (target) {
        target.completed = !target.completed
      }
      saveToStorage(state.todos)
    },
    CLEAR_COMPLETED(state) {
      state.todos = state.todos.filter(t => !t.completed)
      saveToStorage(state.todos)
    },
    SET_FILTER(state, filter) {
      state.currentFilter = filter
    },
    UPDATE_TODO(state, { id, text }) {
      const target = state.todos.find(t => t.id === id)
      if (target) {
        target.text = text
      }
      saveToStorage(state.todos)
    }
  },
  actions: {
    addTodo({ commit }, text) {
      const trimmed = text.trim()
      if (trimmed) {
        commit('ADD_TODO', trimmed)
      }
    },
    deleteTodo({ commit }, id) {
      commit('DELETE_TODO', id)
    },
    toggleTodo({ commit }, id) {
      commit('TOGGLE_TODO', id)
    },
    clearCompleted({ commit }) {
      commit('CLEAR_COMPLETED')
    },
    setFilter({ commit }, filter) {
      commit('SET_FILTER', filter)
    },
    updateTodo({ commit }, payload) {
      commit('UPDATE_TODO', payload)
    }
  }
})
