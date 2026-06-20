<template>
  <div class="container">
    <h1>待办事项</h1>
    <div id="search">
      <input type="text" placeholder="输入新任务" id="input-search" v-model="inputText" @keyup.enter="handleAdd" />
      <div class="priority-setting"><select v-model="newPriority">
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select></div>
      <button id="addbtn" @click="handleAdd">添加</button>
    </div>
    <div id="filter-btn">
      <button id="all-event" :class="{ active: currentFilter === 'all' }" @click="setFilter('all')">全部</button>
      <button id="incomplete" :class="{ active: currentFilter === 'active' }" @click="setFilter('active')">未完成</button>
      <button id="completed" :class="{ active: currentFilter === 'completed' }"
        @click="setFilter('completed')">已完成</button>
      <select v-model="currentPriority" @change="onPriorityChange" class="priority-filter">
        <option value="all">所有优先级</option>
        <option value="high">高</option>
        <option value="medium">中</option>
        <option value="low">低</option>
      </select>
    </div>
    <div id="task-list">
      <div v-for="item in filteredTodos" :key="item.id" class="form-search">
        <span class="priority-dot" :class="item.priority || 'medium'"></span>
        <input type="checkbox" class="todo-checkbox" :checked="item.completed" @change="toggleTodo(item.id)" />
        <span class="todo-text" :class="{ completed: item.completed }" @dblclick="startEdit(item)">{{ item.text
        }}</span>
        <button class="delete-btn" @click="deleteTodo(item.id)">删除</button>
      </div>
    </div>
    <div id="count-content">
      <span>共<span>{{ totalCount }}</span>个任务</span>
      <span><span>{{ activeCount }}</span>个未完成</span>
      <button id="clear-btn" @click="clearCompleted">清除已完成</button>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'HomeView',
  data() {
    return {
      inputText: '',
      newPriority: 'medium',
      currentPriority:'all'
    }
  },
  computed: {
    ...mapState(['todos', 'currentFilter', 'currentPriority']),
    ...mapGetters(['filteredTodos', 'totalCount', 'activeCount'])
  },
  methods: {
    ...mapActions(['deleteTodo', 'toggleTodo', 'clearCompleted', 'setFilter', 'updateTodo', 'setPriorityFilter']),
    onPriorityChange() {
      this.setPriorityFilter(this.currentPriority)
    },
    handleAdd() {
      const text = this.inputText.trim()
      if (!text) {
        alert('输入文本内容')
        return
      }
      this.$store.dispatch('addTodo', { text: this.inputText, priority: this.newPriority })
      this.inputText = ''
      this.newPriority = 'medium'
    },
    startEdit(item) {
      const newText = prompt('编辑任务内容', item.text)
      if (newText !== null && newText.trim() !== '') {
        this.updateTodo({ id: item.id, text: newText.trim() })
      }
    }
  }
}
</script>

<style scoped>
.container {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  max-width: 600px;
  margin: 40px auto;
  padding: 30px;
  background-color: white;
  border-radius: 24px;
  font-family: "苹方";
}

h1 {
  text-align: center;
}

#search {
  display: flex;
  justify-content: center;
  gap: 10px;
}

#input-search {
  padding: 12px;
  border-radius: 10px;
  border: 2px solid #ddd;
}

#input-search:focus {
  border-color: #667eea;
  outline: none;
}

select {
  border: 2px solid #ddd;
  color: #666;
  height: 100%;
  border-radius: 10px;
}

#addbtn {
  width: 80px;
  border-radius: 10px;
  background-color: #667eea;
  color: white;
  border: none;
  cursor: pointer;
}

#addbtn:hover {
  background-color: #5a67d8;
  transform: translateY(-2px);
}

#filter-btn {
  display: flex;
  gap: 30px;
  justify-content: center;
  margin-top: 15px;
  padding: 20px;
  border-radius: 10px;
}

#filter-btn .active {
  background-color: #667eea;
  color: #ffffff;
  border-radius: 10px;
  border: none;
  width: 60px;
  height: 40px;
  cursor: pointer;
}

#filter-btn .active:hover {
  transform: translateY(-2px);
  background-color: #5a67d8;
}

#filter-btn .active:focus {
  background-color: #667eea;
  color: #ffffff;
}

.priority-dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 10px;
  flex-shrink: 0;
}

.priority-dot.high {
  background-color: #ff6b6b;
}

.priority-dot.medium {
  background-color: #ffd93d;
}

.priority-dot.low {
  background-color: #6bcb77;
}

#all-event,
#incomplete,
#completed {
  border-radius: 10px;
  background-color: #f0f0f0;
  color: #666;
  border: none;
  width: 60px;
  height: 40px;
  cursor: pointer;
}

#incomplete:hover,
#completed:hover,
#all-event:hover:not(.active) {
  background-color: #ddd;
  color: #666;
}

.priority-filter {
  padding: 8px 12px;
  border-radius: 10px;
  border: 2px solid #ddd;
  background-color: #f0f0f0;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  outline: none;
}

.priority-filter:focus {
  border-color: #667eea;
}

#task-list {
  padding: 0;
  max-width: 500px;
  margin: 0 auto;
}

.form-search {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f8f9fa;
  margin-bottom: 20px;
  padding: 16px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border-radius: 10px;
  transition: all 0.3s ease;
}

.form-search:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
}

.todo-checkbox {
  margin-right: 12px;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  cursor: pointer;
}

.todo-checkbox:checked {
  accent-color: #667eea;
}

.todo-text {
  line-height: 1.4;
  flex: 1;
  cursor: pointer;
}

.completed {
  text-decoration: line-through;
  color: #999;
  padding: 6px 12px;
}

.delete-btn {
  background-color: #ff6b6b;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  border: none;
  padding: 6px 12px;
}

.delete-btn:hover {
  background-color: #ee5a5a;
}

#count-content {
  color: #666;
  padding: 15px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #eee;
  margin-top: 20px;
  font-size: 14px;
}

#clear-btn {
  border: 1px solid #ddd;
  color: #666;
  padding: 6px 12px;
  border-radius: 10px;
  cursor: pointer;
  background-color: transparent;
  transition: all 0.3s;
  font-size: 13px;
}

#clear-btn:hover {
  border: 1px solid #ff6b6b;
  color: #ff6b6b;
  background-color: rgba(255, 107, 107, 0.05);
}

@media (max-width: 500px) {
  .container {
    margin: 20px;
    padding: 20px;
  }

  #search {
    flex-direction: column;
    gap: 10px;
  }

  .priority-setting {
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .priority-setting select {
    width: 30%;
    text-align: center;
  }

  #addbtn {
    width: 100%;
    height: 40px;
  }

  #filter-btn {
    flex-wrap: wrap;
    gap: 15px;
  }

  .filter-btn {
    width: 70px;
    font-size: 14px;
  }

  .priority-filter {
    width: 100%;
  }

  #count-content {
    font-size: 14px;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
  }
}
</style>
