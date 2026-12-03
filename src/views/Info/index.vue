
<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'

// 百度统计 ID
const BAIDU_TONGJI_ID = '5531d203ad6c66c7fd4cf7ee6227813e'

// 动态加载百度统计
onMounted(() => {
    // 初始化百度统计队列
    const win = window as any
    win._hmt = win._hmt || []

    // 避免重复加载统计脚本
    const scriptId = 'baidu-tongji-script'

    if (!document.getElementById(scriptId)) {
        const hm = document.createElement('script')

        hm.id = scriptId
        hm.src = `https://hm.baidu.com/hm.js?${BAIDU_TONGJI_ID}`
        hm.async = true

        const firstScript = document.getElementsByTagName('script')[0]

        if (firstScript?.parentNode) {
            firstScript.parentNode.insertBefore(hm, firstScript)
        } else {
            document.head.appendChild(hm)
        }
    }
})
</script>

<template>
    <div class="page-body">
        <div class="image-viewer">
            <img
                class="long-image"
                src="https://www.mbcstyle.cn/projects/static/lego2026harry/rule.jpg"
                alt="长图"
            />
        </div>
    </div>
</template>

<style lang="scss" scoped>
.page-body {
    position: absolute;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background-color: black;

    /* 页面查看器 */
    .image-viewer {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow-y: auto;
        overflow-x: hidden;
        background: #fff;

        /* 移动端平滑滚动 */
        -webkit-overflow-scrolling: touch;

        /* 长图 */
        .long-image {
            display: block;
            width: 100%;
            height: auto;
            max-width: 100%;
            margin: 0;
            padding: 0;
        }
    }
}
</style>
