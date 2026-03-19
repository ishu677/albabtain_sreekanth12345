/* eslint-disable @typescript-eslint/no-shadow */
import axios from "axios";
import { BASE_URL, Endpoints, encrypt_decryptKey } from "./apiConstant";
import { PostApi, DeleteApi, PatchApi, GetApi } from "./RpcHelper";

const {
  SIGN_IN,
  SIGN_UP,
  FORGOT_PASSWORD,
  VERIFY_OTP,
  RESEND_OTP,
  UPDATE_PASSWORD,
  FAQ_SEARCH_UPDATE,
  hanldePlateNumbe,
  ADD_VEHICLE
} = Endpoints;
import { PREF_TOKEN, getPreferences, setPreferences } from "../utils/PreferencesManager";
import { decryptBody } from "../helpers/AncryptDecrpt";


export const loginApi = async (data: {}) => {
  try {
    console.log('Payload:-', data)
    const response: any = await PostApi(`${BASE_URL}${SIGN_IN}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const decryptedResult = decryptBody(response.data.encryptedData?.encrypted, encrypt_decryptKey, response.data.encryptedData.iv);
    let token: any = decryptedResult?.token;
    // console.log('encryptBodytoken==>', token);
    await setPreferences(PREF_TOKEN, token);

    return response;
  } catch (error: any) {
    console.log('loginerror-->',error);
    return error.response;
  }
};

export const hanldePlateNumbeAction = async (lang: any,plateId:any) => {
  try {
    const response: any = await GetApi(`${BASE_URL}${hanldePlateNumbe}?lang=${lang}&reg_no=${plateId}`,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};




export const signUpApi = async (data: {}) => {
  try {
    console.log('Signup Payload',data);
    
    const response: any = await PostApi(`${BASE_URL}${SIGN_UP}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error: any) {
    return error.response;
  }
};

export const forgetPasswordApi = async (data: {}) => {
  try {
    const response: any = await PostApi(`${BASE_URL}${FORGOT_PASSWORD}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error: any) {
    return error.response.data;
  }
};


export const verifyOtpApi = async (data: {}) => {
  try {
    const response: any = await PostApi(`${BASE_URL}${VERIFY_OTP}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error: any) {
    return error.response.data;
  }
};

export const resendOtpApi = async (data: {}) => {
  try {
    const response: any = await PostApi(`${BASE_URL}${RESEND_OTP}`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (error: any) {
    return error.response.data;
  }
};
export const resetPasswordApi = async (data: {}, token: string) => {
  try {
    // const response = await axios.post(`${BASE_URL}${UPDATE_PASSWORD}`, data, {
      const response: any = await PostApi(`${BASE_URL}${UPDATE_PASSWORD}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error: any) {
    return error.response.data;
  }
};

// export const logoutApi = async () => {
//   try {
//     let token: string = await getPreferences(PREF_TOKEN);
//     let data;
//     const config = {
//       headers: {
//         Authorization: `Bearer ${token}`,
//       },
//     };
//     const response: any = await DeleteApi(
//       `${BASE_URL}${SIGN_OUT}`,
//       data,
//       config
//     );
//     return response;
//   } catch (error: any) {
//     return error.response.data;
//   }
// };
