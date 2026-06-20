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
    currentFilter: 'all',
    currentPriority: 'all'
  },
  getters: {
    filteredTodos: (state) => {
      let filtered = state.todos
      switch (state.currentFilter) {
        case 'active':
          state.todos.filter(t => !t.completed)
          break
        case 'completed':
          state.todos.filter(t => t.completed)
          break
        default:
          state.todos
          break
      }
      if (state.currentPriority !== 'all') {
        filtered = filtered.filter(t => t.priority === state.currentPriority)
      }
      return filtered
    },
    totalCount: (state) => state.todos.length,
    activeCount: (state) => state.todos.filter(t => !t.completed).length
  },
  mutations: {
    ADD_TODO(state, { text, priority = 'medium' }) {
      state.todos.push({
        id: Date.now(),
        text,
        completed: false,
        priority: priority
      }),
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
    },
    SET_PRIORITY_FILTER(state, priority) {
      state.currentPriority = priority
    }
  },
  actions: {
    addTodo({ commit }, { text, priority = 'medium' }) {
      const trimmed = text.trim()
      if (trimmed) {
        commit('ADD_TODO', { text: trimmed, priority })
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
    },
    setPriorityFilter({ commit }, priority) {
      commit("SET_PRIORITY_FILTER", priority)
    }
  }
})
