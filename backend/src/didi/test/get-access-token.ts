import { generateMD5, getCurrentTimestamp, objectToQueryString } from "./didi-md5.utils.js";
import { RequestParams } from "./request-params.interface.js";

async function getAccessToken(timestamp: number): Promise<string> {
  const apiUrl = 'https://api.es.xiaojukeji.com/river/Auth/authorize';

  const baseAccessTokenParams: RequestParams = {
    client_id: '1b0d3f0e043fe4c74a3f3af6befed501',
    client_secret: '3da5460301c266cc617b08e65a77cce7',
    grant_type: 'client_credentials',
    phone: '13816381763',
    timestamp,
  };

  // sign to generate md5
  try {
    const baseAccessTokenParamsMD5 = {
      ...baseAccessTokenParams,
      sign_key: '12fcAABA936132B5c2f6',
    };

    const sign = generateMD5(objectToQueryString(baseAccessTokenParamsMD5));
    console.log('signForAccessToken:', sign, '\n', 'currentTimestamp:\n', timestamp);

    const baseAccessTokenParamsWithSign = {
      ...baseAccessTokenParams,
      sign,
    }

    console.log('=== API 测试 ===');
    console.log('请求 URL:', apiUrl);
    console.log('请求参数:', JSON.stringify(baseAccessTokenParamsWithSign, null, 2));

    // 发送post请求
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(baseAccessTokenParamsWithSign),
    });

    const responseData = await response.json();
    console.log('响应数据:', JSON.stringify(responseData, null, 2));

    if (response.ok) {
      console.log('请求成功');
    } else {
      console.log('请求失败');
    }
    return responseData.access_token;
  } catch (error) {
    console.error('请求错误:', error);
    throw error;
  }
  
}

export { getAccessToken };
