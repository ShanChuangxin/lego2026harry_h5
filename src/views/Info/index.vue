<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Toast } from 'vant'
import gsap from 'gsap'
import { getUserInfoAPI, withdrawAPI, clearDrawInfoAPI } from '@/apis/user'
import type { UserInfo } from '@/types/user'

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

    // 通用设计
    position: absolute;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    // background: url("https://www.mbcstyle.cn/projects/lego/2025/images/bg.jpg") top center no-repeat;
    // background-size: cover;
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
