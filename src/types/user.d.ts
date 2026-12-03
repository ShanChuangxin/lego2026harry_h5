


// 用户信息
export type UserInfo = {
    user_id?: string;
    qr_code?: string;
    verify_status?: boolean;
}

// 请求抽奖
export type RequestDraw = {
    user_id: string;
    // withdraw_type?: '1' | '2';
}

// 抽奖结果
export type ResposeDraw = {
    draw_result: boolean
    lucky_num: number;

}

// 已核销中奖人数
export type LuckyNum = {
    lucky_num: number;
}

// 核销结果
export type CheckResult = {
    check_status?: boolean;
    check_status_msg?: string;
    check_num?: number;
}