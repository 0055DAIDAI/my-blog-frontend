<template>
    <div class="auth-layout">
        <img 
            v-if="bgImage" 
            :src="bgImage" 
            alt="Auth Background" 
            class="layout-bg-image" 
        />
        
        <div class="layout-overlay"></div>

        <div class="content-wrapper">
            <slot></slot>
        </div>
    </div>
</template>

<script setup lang="ts">
// 定义属性，允许使用者传入背景图片的路径
defineProps<{
    bgImage?: string; // 可选，如果没传，页面就是纯色兜底
}>();
</script>

<style lang="scss" scoped>
/* 整个布局的全屏配置 */
.auth-layout {
    position: fixed;
    inset: 0;
    overflow: hidden;
    background-color: var(--bg-secondary);

    // 对全屏背景图片的绝对定位和居中铺满处理
    .layout-bg-image {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover; /* 保持比例裁剪铺满 */
        object-position: center;
        z-index: 1; /* 它是最底层的 */
    }

    // 遮罩层，让白色卡片更易读
    .layout-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.4); /* 半透明黑色 */
        z-index: 2; /* 遮罩层在图片之上 */
    }

    // 内容区域的全屏居中魔法
    .content-wrapper {
        position: relative;
        z-index: 3; /* 内容层级最高，在遮罩层和图片之上 */
        width: 100%;
        height: 100%;
        
        // 使用 Flexbox 实现水平和垂直居中
        display: flex;
        justify-content: center; /* 水平居中 */
        align-items: center; /* 垂直居中 */
    }
}
</style>