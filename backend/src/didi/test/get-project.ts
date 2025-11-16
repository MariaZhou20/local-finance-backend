import { getAccessToken } from "./get-access-token.js";
import { generateMD5, getCurrentTimestamp, objectToQueryString } from "./didi-md5.utils.js";
import { RequestParams } from "./request-params.interface.js"

async function getProjectInfo() {
    const apiUrl = 'https://api.es.xiaojukeji.com/river/BudgetCenter/get'

    const timestamp = getCurrentTimestamp();
    const baseGetProjectInfoParams: RequestParams = {
        client_id: '1b0d3f0e043fe4c74a3f3af6befed501',
        timestamp,
        company_id: '1125959164057847',
        type: 2,
        length: 3,
        offset: 0,
    }

    const accessToken = await getAccessToken(timestamp);
    const baseGetProjectInfoParamsMD5 = {
        ...baseGetProjectInfoParams,
        sign_key: '12fcAABA936132B5c2f6',
        access_token: accessToken,
    }

    const sign = generateMD5(objectToQueryString(baseGetProjectInfoParamsMD5));
    const baseGetProjectInfoParamsWithSign = {
        ...baseGetProjectInfoParams,
        sign,
        access_token: accessToken,
    }

    console.log('请求参数:', JSON.stringify(baseGetProjectInfoParamsWithSign));

    const queryString = objectToQueryString(baseGetProjectInfoParamsWithSign);
    const url = `${apiUrl}?${queryString}`;
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
    });
    const responseData = await response.json();
    console.log('响应数据:', JSON.stringify(responseData, null, 2));

    if (response.ok) {
        console.log('请求成功');
    } else {
        console.log('请求失败');
    }
}

getProjectInfo();
