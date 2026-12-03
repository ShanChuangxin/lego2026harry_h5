
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Toast } from 'vant'
import vueQr from 'vue-qr/src/packages/vue-qr.vue'
import { getUserInfoAPI, clearCheckInfoAPI } from '@/apis/user'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// 二维码内容：默认使用固定二维码
const qrCode = ref('1024ART')

// 二维码配置
const qrCodeSize = ref(150)
const qrCodeMargin = ref(0)

// 页面初始化状态
const loading = ref(true)

// 生成随机字符串
function getRandom(length = 10, type = 0): string {
    const digits = '0123456789'
    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'

    let seed = digits

    if (type === 1) {
        seed = letters
    } else if (type === 2) {
        seed = digits + letters
    }

    let result = ''

    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * seed.length)
        result += seed[index]
    }

    return result
}

// 生成新的 UserId
function createUserId(): string {
    return Date.now().toString(36) + getRandom(8, 2)
}

// 初始化用户二维码
const loadUserInfo = async () => {
    loading.value = true

    try {
        // 1. 读取本地持久化 UserId
        const localUserId = userStore.getUserId()

        // 2. 如果本地已经存在 UserId，直接生成二维码
        if (localUserId) {
            qrCode.value = localUserId

            console.log('读取本地 UserId：', localUserId)
            console.log('直接加载已有二维码')

            return
        }

        // 3. 本地没有 UserId，生成新的 UserId
        const newUserId = createUserId()

        console.log('本地没有 UserId，生成新的：', newUserId)

        // 4. 向服务器同步 UserId
        const res = await getUserInfoAPI({
            user_id: newUserId
        })

        // 5. 判断服务器同步结果
        if (res.data.errcode === 0) {

            // 同步成功：保存到 Pinia（插件自动持久化）
            userStore.setUserId(newUserId)

            // 绘制新 UserId 对应的二维码
            qrCode.value = newUserId

            console.log('服务器同步成功')
            console.log('UserId 已持久化')
            console.log('加载个人二维码：', newUserId)

        } else {

            // 同步失败：使用固定二维码
            qrCode.value = '1024ART'

            console.log('服务器同步失败：', res.data.errmsg)

            Toast('网络不佳，请稍后重试')
        }

    } catch (error) {

        // 请求异常：使用固定二维码
        qrCode.value = '1024ART'

        console.error('UserId 初始化异常：', error)

        Toast('网络不佳，请稍后重试')

    } finally {
        loading.value = false
    }
}

// 页面加载
onMounted(() => {
    loadUserInfo()
})


// debug
// 清除用户抽奖信息
const clearDrawInfo = async () => {
    // return; // 关闭清除用户抽奖信息功能
    console.log("清除用户信息中..")
    const res = await clearCheckInfoAPI({ user_id: qrCode.value })
    console.log(res)
    if (res.data.errcode == 0) {
        console.log("清除成功")
        // luckyDrawInfo.value = "个人二维码"
        Toast("用户抽奖信息清除成功！")
    } else {
        Toast(res.data.errmsg)
        console.log("清除失败")
    }
}

</script>

<template>
    <div class="page-body">
        <!-- 通用内容 -->
        <div class="logo-container">
            <img 
                class="logo-bg"    
                src="https://www.mbcstyle.cn/projects/static/lego2026harry/logo.png" 
                alt=""
            />
        </div>
        <div class="slogan" @click="clearDrawInfo"></div>
        <div class="qr-bg">
            <div class="qrcode-area">
                <vue-qr v-if="!loading" :text="qrCode" :size="qrCodeSize" :margin="qrCodeMargin"></vue-qr>
            </div>
        </div>
        <div class="statement"></div>
        <img 
            class="foot"
            src="https://www.mbcstyle.cn/projects/static/lego2026harry/foot-bar.png" 
            alt=""
        />
    </div>

</template>

<style lang="scss" scoped>
.page-body {

    // 通用设计
    position: absolute;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: url("https://www.mbcstyle.cn/projects/static/lego2026harry/bg.jpg") top center no-repeat;
    background-size: cover;

    // logo加主题
    .logo-container {
        width: 100%;
        .logo-bg {
            display: block;
            width: 100%;
            height: auto;
        }
        // position: absolute;
        // margin-left: 50%;
        // transform: translateX(-50%);
        // width: .62rem;
        // height: .6266rem;
        // background: url("https://www.mbcstyle.cn/projects/static/ciie2026lego/logo.jpg") top center no-repeat;
        // background-size: 100% 100%;
    }

    // 标题
    .slogan {
        position: absolute;
        top: 2.8rem;
        margin-left: 50%;
        transform: translateX(-50%);
        width: 4.0333rem;
        height: .96rem;
        background: url("https://www.mbcstyle.cn/projects/static/lego2026harry/slogan.png") top center no-repeat;
        background-size: 100% 100%;
    }

    // 二维码背景
    .qr-bg {
        position: absolute;
        top: 4.2rem;
        margin-left: 50%;
        transform: translateX(-50%);
        width: 4.2rem;
        height: 4.58rem;
        background: url("https://www.mbcstyle.cn/projects/static/lego2026harry/qr-bg.png") top center no-repeat;
        background-size: 100% 100%;
        .qrcode-area {
            position: absolute;
            top: .858rem;
            left: .97rem;
            width: 2.15rem;
            height: 2.15rem;
            background-color: white;
            opacity: 1;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    }

    // 免责声明
    .statement {
        position: absolute;
        bottom: .4rem;
        margin-left: 50%;
        transform: translateX(-50%);
        width: 2.3533rem;
        height: .28rem;
        background: url("https://www.mbcstyle.cn/projects/static/lego2026harry/statement.png") top center no-repeat;
        background-size: 100% 100%;
    }

    // 底部
    .foot {
        position: fixed;
        bottom: 0;
        left: 0;
        width: 100%;
        height: auto;
        display: block;
        z-index: 999;
    }
}
</style>
