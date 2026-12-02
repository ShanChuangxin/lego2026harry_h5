<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Toast } from 'vant'
import vueQr from 'vue-qr/src/packages/vue-qr.vue'
import { getUserInfoAPI, withdrawAPI, clearDrawInfoAPI } from '@/apis/user'
import type { UserInfo } from '@/types/user'
// import { configH5ToMp } from '@/utils/wechatLibrary';



// 定义用户信息
let auth_code = ""
const userInfo = ref<UserInfo>()

// 定义qrcode相关信息
const qrCode = ref('1024ART1024ART1024ART')
// const qrCodeSize = ref(107.5)
const qrCodeSize = ref(150)
const qrCodeMargin = ref(0)
const flowStatus = ref('0')

const route = useRoute()
const loadUserInfo = async () => {
    console.log("获取的参数信息为：", route.query);
    if (route.query.authCode) {

        auth_code = route.query.authCode as string
        console.log("auth_code: ", auth_code)
        const res = await getUserInfoAPI({ auth_code})           
        console.log(res)
        if (res.data.errcode == 0) {
            userInfo.value = res.data.data
            qrCode.value = res.data.data!.qr_code!
            flowStatus.value = res.data.data!.flow_status!

            // 开启允许抽奖
            isAdminDraw = true;

            // 状态记录
            if ('0' == res.data.data!.flow_status) { // 首次进入
                // pageNum.value = 0 // 跳转到首页面
                pageNum.value = 1   // 有Landing Page了不需要首页了
            } else {
                isHideDraw.value = true;    // 遮盖抽奖按钮
                pageNum.value = 1 // 跳转到抽奖页面
                isLuckyDog.value = res.data.data!.draw_status!    // 更新抽奖结果状态
                qrCode.value = res.data.data!.qr_code!    // 更新二维码信息
                isShowDrawResult.value = true;  // 显示抽奖结果弹窗
            }
        } else {
            Toast(res.data.errmsg)
        }
    } else {
        Toast("参数不正确，请重新扫描太阳码进入~")
    }
}

onMounted(() => loadUserInfo())

// 抽奖结果相关
const isShowDrawResult = ref(false) // 是否显示中奖弹窗
const isLuckyDog = ref(false)   // 是否中奖，默认不中奖
// const luckyDrawInfo = ref('个人二维码')   // 中奖结果信息
// 关掉抽奖弹窗
function linkToH5() {
    // window.location.href = "https://legotrademark.chic-mkt.com/index?open_id=oVw8JtxOQq2_pdoxJPzesjzvTn84#/"; // 可能要做openid的拼接
    window.location.href = "https://news.lego.cn/legotrademark"; // 可能要做openid的拼接
}

// debug
// 清除用户抽奖信息
const clearDrawInfo = async () => {
    return; // 关闭清除用户抽奖信息功能
    console.log("清除用户信息中..")
    const res = await clearDrawInfoAPI({ user_id: userInfo.value.user_id })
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
        <div class="slogan"></div>
        <div class="qr-bg">
            <div class="qrcode-area">
                <vue-qr :text="qrCode" :size="qrCodeSize" :margin="qrCodeMargin"></vue-qr>
            </div>
        </div>
        <div class="statement"></div>
        <img 
            class="foot"
            src="https://www.mbcstyle.cn/projects/static/lego2026harry/foot-bar.png" 
            alt=""
        />

        <!-- 抽奖页面 -->
        <!-- <div v-show="pageNum == 1" class="draw-page">
            
            <div class="tips"></div>
            
            <div class="result-container" v-show="isShowDrawResult" @click="clearDrawInfo">
                <div class="result-bg">

                    <div class="lucky-dog" v-if="isLuckyDog" @click.stop>
                        <div class="qrcode-container">
                            <div class="qrcode-area">
                                <vue-qr :text="qrCode" :size="qrCodeSize" :margin="qrCodeMargin"></vue-qr>
                            </div>
                        </div>
                    </div>
                    
                    <div class="not-lucky-dog" v-else @click.stop>
                        <div class="navigate" @click="linkToH5"></div>
                    </div> 
                </div>
                
                
            </div>
        </div> -->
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


    // 抽奖界面的设计
    .draw-page {
        position: absolute;
        top: 0rem;
        left: 0rem;
        width: 100%;
        height: 100%;

        .tips {
            position:absolute;
            margin-left: 50%;
            transform: translateX(-50%);
            top: 6.4rem;
            width: 3.4333rem;
            height: .8466rem;
            background: url("https://www.mbcstyle.cn/projects/static/ciie2026lego/抽奖文字操作提示.png") top center no-repeat;
            background-size: 100% 100%;

        }

        // 抽奖结果容器
        .result-container {
            position: absolute;
            top: 0rem;
            left: 0rem;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, .7);    // 注意，不能用opacity，会影响到子元素也有透明度的
            display: flex;
            justify-content: center;
            align-items: center;
            .result-bg {
                width: 3.9066rem;
                height: 4.0133rem;
                background: url("https://www.mbcstyle.cn/projects/static/ciie2026lego/弹窗背景.png") top center no-repeat;
                background-size: 100% 100%;
                display: flex;
                justify-content: center;
                align-items: center;

                // 中奖弹窗
                .lucky-dog {
                    width: 1.8266rem;
                    height: 2.4533rem;
                    background: url("https://www.mbcstyle.cn/projects/static/ciie2026lego/恭喜中奖.png") top center no-repeat;
                    background-size: 100% 100%;
                    z-index: 1;
                
                    .qrcode-container {
                        margin-top: .73rem;
                        margin-left: .22rem;
                        // background-color: black;

                        // .qrcode-area {
                        //     width: 1.4rem;
                        //     height: 1.4rem;
                        //     background-color: white;
                        //     opacity: 1;
                        //     display: flex;
                        //     align-items: center;
                        //     justify-content: center;
                        // }

                    }
                }

                // 未中奖弹窗
                .not-lucky-dog {
                    width: 2.0266rem;
                    height: .48rem;
                    background: url("https://www.mbcstyle.cn/projects/static/ciie2026lego/谢谢参与.png") top center no-repeat;
                    background-size: 100% 100%;
                    .navigate {
                        position: absolute;
                        top: 2.25rem;
                        margin-left: 50%;
                        transform: translateX(-50%);
                        width: 2.1rem;
                        height: .8rem;
                    }
                }
            }
            
        }




    }
}
</style>
