<template>
  <div class="home-fusion">
    <div class="bento-grid">
      
      <!-- 1. 终端交互区 (占 2x2) -->
      <div class="bento-item terminal-block span-2x2" @click="focusTerminal">
        <div class="mac-header">
          <span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span>
          <span class="window-title">admin@star-blog:~</span>
        </div>
        
        <div class="terminal-body">
          <!-- 上半部分：自动打印的系统介绍 -->
          <p class="cmd"><span class="prompt">➜</span> <span class="typing">whoami</span></p>
          <p class="output highlight">星辰站长 (Starfall)</p>
          <p class="output">> 前端开发者 / 创作者 / 游戏玩家</p>
          <br>
          <p class="cmd"><span class="prompt">➜</span> <span class="typing" style="animation-delay: 2s;">cat current_status.txt</span></p>
          <p class="output fade-in" style="animation-delay: 3.5s;">> [█▓▒░] 正在爆肝毕业论文第三至五章...</p>
          <p class="output fade-in" style="animation-delay: 3.8s;">> [████] Vue3 博客前台重构 100%</p>
          <br>
          
          <!-- 👇 核心升级：真实的交互式搜索行 -->
          <div class="cmd-input-wrapper fade-in" style="animation-delay: 4.5s;">
            <span class="prompt">➜</span>
            <span class="path">~/search</span>
            <span class="dollar">$</span>
            <input 
              ref="terminalInput"
              v-model="searchQuery" 
              @keyup.enter="handleSearch"
              type="text" 
              class="terminal-input" 
              placeholder="输入关键词进行全站搜索... (按 Enter 执行)" 
              autocomplete="off"
            />
          </div>
        </div>
      </div>

      <!-- 2. 星轨导航区 (占 2x1) -->
      <div class="bento-item constellation-block span-2x1">
        <div class="block-label">// SYSTEM_NAVIGATION</div>
        <div class="star-map">
          <svg class="star-lines" width="100%" height="100%">
            <line x1="20%" y1="50%" x2="50%" y2="20%" />
            <line x1="50%" y1="20%" x2="80%" y2="50%" />
            <line x1="80%" y1="50%" x2="50%" y2="80%" />
            <line x1="50%" y1="80%" x2="20%" y2="50%" />
          </svg>
          <div class="star-node top-node" @click="$router.push('/tech')"><div class="star"></div><span class="label">技术探索</span></div>
          <div class="star-node left-node" @click="$router.push('/')"><div class="star core"></div><span class="label">星辰核心</span></div>
          <div class="star-node right-node" @click="$router.push('/project')"><div class="star"></div><span class="label">项目空间</span></div>
          <div class="star-node bottom-node" @click="$router.push('/life')"><div class="star"></div><span class="label">碎碎念</span></div>
        </div>
      </div>

      <!-- 3. 数据状态区 (占 1x1) -->
      <div class="bento-item status-block span-1x1">
        <div class="block-label">// SERVER_STATUS</div>
        <div class="status-content">
          <div class="status-row"><span class="key">UPTIME</span><span class="val green">99.9%</span></div>
          <div class="status-row"><span class="key">ARTICLES</span><span class="val">42</span></div>
          <div class="status-row"><span class="key">MOOD</span><span class="val orange">☕ Caffeine</span></div>
        </div>
      </div>

      <!-- 4. 最新动态 JSON 区 (占 1x1) -->
      <div class="bento-item json-block span-1x1" @click="$router.push('/life')">
        <div class="block-label">// LATEST_LOG.json</div>
        <pre class="json-code">
{
  <span class="json-key">"type"</span>: <span class="json-str">"life"</span>,
  <span class="json-key">"action"</span>: <span class="json-str">"gaming"</span>,
  <span class="json-key">"target"</span>: <span class="json-str">"Honkai: Star Rail"</span>,
  <span class="json-key">"status"</span>: <span class="json-str">"Relic farming complete"</span>
}</pre>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const searchQuery = ref('');
const terminalInput = ref<HTMLInputElement | null>(null);

// 点击终端空白处，自动聚焦到输入框
const focusTerminal = () => {
  if (terminalInput.value) {
    terminalInput.value.focus();
  }
};

// 按下 Enter 键执行搜索
const handleSearch = () => {
  const query = searchQuery.value.trim();
  if (!query) return;
  
  // 这里可以做很多极客玩法，比如输入指令清空屏幕等
  if (query.toLowerCase() === 'clear') {
    searchQuery.value = '';
    alert('屏幕已清空 (彩蛋测试)');
    return;
  }

  // 正常跳转到搜索结果页 (假设你以后会建一个 /search 路由)
  // router.push({ path: '/search', query: { q: query } });
  
  // 目前先用弹窗演示效果
  alert(`正在全站检索关键词: ${query}\n(跳转逻辑已在代码中注释)`);
  searchQuery.value = ''; // 搜索完清空输入框
};
</script>

<style scoped>
/* 容器底色与布局 (保留原有) */
.home-fusion { min-height: calc(100vh - 64px); background-color: #0d1117; padding: 40px 20px; display: flex; justify-content: center; align-items: center; }
.bento-grid { width: 100%; max-width: 1000px; display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 180px; gap: 20px; }
.bento-item { background: #161b22; border: 1px solid #30363d; border-radius: 20px; padding: 24px; position: relative; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5); transition: transform 0.3s ease, border-color 0.3s; cursor: default; }
.bento-item:hover { border-color: #58a6ff; }
.span-2x2 { grid-column: span 2; grid-row: span 2; }
.span-2x1 { grid-column: span 2; grid-row: span 1; }
.span-1x1 { grid-column: span 1; grid-row: span 1; }
.block-label { position: absolute; top: 15px; left: 20px; font-size: 12px; color: #8b949e; font-family: monospace; }

/* 1. 终端区样式 (新增交互) */
.terminal-block { display: flex; flex-direction: column; padding: 0; background: #010409; cursor: text; /* 鼠标变成文本输入形状 */ }
.mac-header { background: #161b22; padding: 12px 15px; display: flex; align-items: center; gap: 8px; border-bottom: 1px solid #30363d; cursor: default; }
.dot { width: 12px; height: 12px; border-radius: 50%; }
.dot.red { background: #ff5f56; } .dot.yellow { background: #ffbd2e; } .dot.green { background: #27c93f; }
.window-title { margin-left: 10px; font-family: monospace; color: #8b949e; font-size: 13px; }
.terminal-body { padding: 20px; font-family: 'Fira Code', Consolas, monospace; font-size: 14px; line-height: 1.6; color: #c9d1d9; flex: 1; }
.prompt { color: #3fb950; margin-right: 8px; font-weight: bold; }
.highlight { color: #58a6ff; font-weight: bold; font-size: 18px; margin-top: 5px; }
.output { color: #8b949e; margin-left: 20px; }

/* 交互式输入框样式 */
.cmd-input-wrapper { display: flex; align-items: center; margin-top: 10px; }
.path { color: #79c0ff; font-weight: bold; }
.dollar { color: #d29922; margin: 0 8px; font-weight: bold; }
.terminal-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #c9d1d9;
  font-family: 'Fira Code', Consolas, monospace;
  font-size: 14px;
  caret-color: #c9d1d9; /* 光标颜色 */
}
.terminal-input::placeholder { color: #484f58; font-style: italic; }

/* 终端动画 */
.typing { display: inline-block; overflow: hidden; white-space: nowrap; border-right: 2px solid transparent; width: 0; animation: typing 1s steps(20, end) forwards; }
.fade-in { opacity: 0; animation: fadeIn 0.5s forwards; }
@keyframes typing { from { width: 0 } to { width: 100% } }
@keyframes fadeIn { to { opacity: 1 } }

/* 星轨与其余板块保持原有样式... */
.constellation-block { display: flex; align-items: center; justify-content: center; cursor: pointer;}
.star-map { position: relative; width: 100%; height: 100%; margin-top: 20px;}
.star-lines { position: absolute; inset: 0; z-index: 1; }
.star-lines line { stroke: #30363d; stroke-width: 2; transition: 0.3s; }
.constellation-block:hover .star-lines line { stroke: #58a6ff; opacity: 0.3; }
.star-node { position: absolute; z-index: 2; display: flex; flex-direction: column; align-items: center; transition: 0.3s; }
.star-node:hover { transform: translate(-50%, -50%) scale(1.1); }
.star { width: 12px; height: 12px; border-radius: 50%; background: #8b949e; transition: 0.3s; box-shadow: 0 0 10px rgba(0,0,0,0); }
.star.core { width: 18px; height: 18px; background: #58a6ff; box-shadow: 0 0 15px rgba(88, 166, 255, 0.4); }
.star-node:hover .star { background: #fff; box-shadow: 0 0 15px rgba(255,255,255,0.8); }
.label { margin-top: 8px; font-size: 12px; color: #8b949e; transition: 0.3s; }
.star-node:hover .label { color: #fff; }
.top-node { top: 20%; left: 50%; } .left-node { top: 50%; left: 20%; } .right-node { top: 50%; left: 80%; } .bottom-node { top: 80%; left: 50%; }

.status-content { margin-top: 30px; display: flex; flex-direction: column; gap: 15px; font-family: monospace; }
.status-row { display: flex; justify-content: space-between; border-bottom: 1px dashed #30363d; padding-bottom: 5px; }
.key { color: #8b949e; } .val { color: #c9d1d9; font-weight: bold; } .val.green { color: #3fb950; } .val.orange { color: #d29922; }

.json-block { cursor: pointer; }
.json-code { margin-top: 30px; font-family: monospace; font-size: 13px; color: #c9d1d9; line-height: 1.6; }
.json-key { color: #79c0ff; } .json-str { color: #a5d6ff; }

@media (max-width: 768px) {
  .bento-grid { grid-template-columns: 1fr; grid-auto-rows: minmax(180px, auto); }
  .span-2x2, .span-2x1 { grid-column: span 1; }
  .terminal-block { min-height: 300px; }
  .constellation-block { min-height: 200px; }
}
</style>