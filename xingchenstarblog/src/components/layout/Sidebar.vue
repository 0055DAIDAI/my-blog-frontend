<!-- src/components/layout/Sidebar.vue -->
<template>
  <aside class="sidebar" :class="{ 'collapsed': isCollapsed }">
    <div class="toggle-btn" @click="$emit('toggle')">
      <img 
        src="https://api.iconify.design/material-symbols:menu-open-rounded.svg" 
        class="toggle-icon-img" 
      />
    </div>

    <div class="sidebar-content-wrapper" v-show="!isCollapsed">
      <div class="sidebar-header">
        <div class="logo-box">
          <!-- 动态展示当前专栏名称 -->
          <span class="logo-text">{{ seriesTitle }}</span>
        </div>
      </div>

      <nav class="sidebar-menu">
        <div v-for="group in menuGroups" :key="group.title" class="menu-group">
          <h3 class="group-title">{{ group.title }}</h3>
          <ul class="group-list">
            <li v-for="item in group.items" :key="item.path">
              <!-- 这里去掉了 router-link，改为触发事件，让父组件去加载文章内容 -->
              <div 
                class="menu-item" 
                :class="{ 'is-active': activePath === item.path }"
                @click="$emit('select-article', item.path)"
              >
                <div class="active-indicator"></div>
                <span class="item-text">{{ item.name }}</span>
              </div>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  </aside>
</template>

<script setup lang="ts">
// 定义传入的数据结构
interface MenuItem { name: string; path: string; }
interface MenuGroup { title: string; items: MenuItem[]; }

// 接收父组件传来的动态数据
defineProps<{ 
  isCollapsed: boolean;
  seriesTitle: string;
  menuGroups: MenuGroup[];
  activePath: string; // 当前选中的文章
}>();

// 定义向父组件发射的事件
defineEmits(['toggle', 'select-article']);
</script>

<style scoped>
.sidebar {
  width: 100%; height: 100%; background: var(--card-bg);
  border-right: 1px solid var(--border); position: relative;
  overflow: visible !important; transition: all 0.3s ease;
}
.toggle-btn {
  position: absolute; z-index: 999; top: 25px; width: 32px; height: 32px;
  background: var(--primary-color, #409eff); border-radius: 6px; display: flex;
  align-items: center; justify-content: center; cursor: pointer;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  left: 245px; 
}
.toggle-icon-img { width: 20px; height: 20px; filter: brightness(0) invert(1); transition: transform 0.3s ease; }
.collapsed .toggle-btn { left: 10px; transform: rotate(180deg); }
.sidebar-content-wrapper { width: 260px; overflow: hidden; height: 100%; display: flex; flex-direction: column;}
.sidebar-header { padding: 24px 20px; }
.logo-box { display: flex; align-items: center; font-weight: 700; color: var(--text-h); font-size: 18px;}
.sidebar-menu { flex: 1; overflow-y: auto; padding: 0 12px; }
.menu-group { margin-bottom: 24px; }
.group-title { padding: 0 12px; margin-bottom: 8px; font-size: 12px; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 1px; }
.menu-item {
  position: relative; display: flex; align-items: center; padding: 12px;
  color: var(--text); font-size: 14px; border-radius: 8px; transition: all 0.2s ease; cursor: pointer;
}
.menu-item:hover { background-color: rgba(64, 158, 255, 0.05); color: var(--primary-color, #409eff); }
.menu-item.is-active { background-color: rgba(64, 158, 255, 0.1); color: var(--primary-color, #409eff); font-weight: 600; }
.active-indicator {
  display: none; position: absolute; left: 0; width: 3px; height: 16px;
  background-color: var(--primary-color, #409eff); border-radius: 0 4px 4px 0;
}
.is-active .active-indicator { display: block; }
.sidebar-menu::-webkit-scrollbar { width: 4px; }
.sidebar-menu::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 10px; }
</style>