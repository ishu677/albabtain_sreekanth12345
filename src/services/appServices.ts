import { BASE_URL, Endpoints } from "./apiConstant";
import { PREF_TOKEN, getPreferences } from "../utils/PreferencesManager";
import { PostApi, DeleteApi, PatchApi, GetApi } from "./RpcHelper";
import { Modal } from "react-native-paper";
import { ProgressImage } from "../components";
import { ProgressBarAndroidBase } from "react-native";
import axios from "axios";

const {
  UPDATE_PROFILE,
  CONTACT_US,
  PAGE_DATA,
  CATEGORIES_BRANDS,
  FAQ_CATEGORY,
  FAQ,
  GET_CITIES,
  ADD_ADDRESS,
  EDIT_ADDRESS,
  DELETE_ADDRESS,
  GET_PRODUCTS,
  TYRE_HEIGHT,
  RIM_SIZE,
  MODAL,
  YEAR,
  CART_ADD_UPDATE,
  CHECKOUT_REVIEW,
  GET_BRANCHES,
  GET_TIME_SLOTS,
  CHECK_TIME_SLOTS,
  ORDER_PLACE,
  ORDER_LIST,
  ORDER_DETAILS,
  CANCEL_ORDER,
  APPLY_COUPON,
  COUPON_LIST,
  CHANGE_MOBILE_NO,
  VERIFY_NEW_MOBILE_NO,
  FAQ_SEARCH_UPDATE,
  WALLET_HISTORY,
  UPDATE_F_SIGNATURE,
  LOGIN_F_SIGNATURE,
  TRACK_ORDER,
  GET_CHAT_LIST,
  GET_CURRENT_CHAT,
  PROMOTION_FOR_NEW_USER,
  NOTIFICATIONS,
  GIFT_CARD,
  step_tracker,
  rating_submit,
  promo_data,
  serviceslist,
  ATTACH_IMAGE,
  uploadImageChat,
  accountDelete,
  UPDATEAADRESS,
  MyOrderList,
  MyGlobalList,
  ADD_VEHICLE,
  vehiclesList,
  deleteVehicle,
  notify_submit,
  Send_Gift,
  My_Gift,
  reschedule
} = Endpoints;

export const getPageData = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${PAGE_DATA}?lang=${reqData.lang}&page_name=${reqData.page_name}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getFaqCategory = async (lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${FAQ_CATEGORY}?lang=${lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getFaq = async (reqData: any) => {
  try {
    const response: any = await GetApi(
      `${BASE_URL}${FAQ}?lang=${reqData.lang}&category=${reqData.category}`,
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

export const faqSearchUpdateApi = async (data: any, lang: any) => {
  try {
    const response: any = await PostApi(
      `${BASE_URL}${FAQ_SEARCH_UPDATE}?lang=${lang}`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response.data;
  }
};

export const getCities = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${GET_CITIES}?lang=${reqData.lang}&state_id=${reqData.state_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getHeight = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${TYRE_HEIGHT}?lang=${reqData.lang}&width=${reqData.width}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getRimSize = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${RIM_SIZE}?lang=${reqData.lang}&width=${reqData.width}&height=${reqData.height}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getModal = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);

    const response: any = await GetApi(
      `${BASE_URL}${MODAL}?lang=${reqData.lang}&make=${reqData.make}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getYear = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${YEAR}?lang=${reqData.lang}&make=${reqData.make}&model=${reqData.model}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getCategoryBrands = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${CATEGORIES_BRANDS}?lang=${reqData.lang}&cat_id=${reqData.cat_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getProducts = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${GET_PRODUCTS}?lang=${reqData.lang}&product_type=${reqData.product_type
      }&f_width=${reqData && reqData.filterData && reqData && reqData.filterData.f_width
        ? reqData.filterData.f_width
        : ""
      }&f_height=${reqData && reqData.filterData && reqData && reqData.filterData.f_height
        ? reqData.filterData.f_height
        : ""
      }&f_rim=${reqData && reqData.filterData && reqData && reqData.filterData.f_rim
        ? reqData.filterData.f_rim
        : ""
      }&r_width=${reqData && reqData.filterData && reqData && reqData.filterData.r_width
        ? reqData.filterData.r_width
        : ""
      }&r_height=${reqData && reqData.filterData && reqData && reqData.filterData.r_height
        ? reqData.filterData.r_height
        : ""
      }&r_rim=${reqData && reqData.filterData && reqData && reqData.filterData.r_rim
        ? reqData.filterData.r_rim
        : ""
      }&make_id=${reqData && reqData.filterData && reqData && reqData.filterData.make
        ? reqData.filterData.make
        : ""
      }&modal_id=${reqData && reqData.filterData && reqData && reqData.filterData.modal
        ? reqData.filterData.modal
        : ""
      }&year=${reqData && reqData.filterData && reqData && reqData.filterData.year
        ? reqData.filterData.year
        : ""
      }&filters=${reqData?.brands}&search=${reqData?.search ? reqData?.search : ""
      }&page=${reqData.page}&sort_filter=${reqData.sort_filter}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    //debugger;
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getProductsOther = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const apiUrl = `${BASE_URL}${GET_PRODUCTS}?lang=${reqData.lang}&product_type=${reqData.product_type}&filters=${reqData?.brands}&search=${reqData?.search ? reqData?.search : ""}&page=${reqData.page}&sort_filter=${reqData.sort_filter}`;
    
    console.log('========================================');
    console.log('🌐 API SERVICE - getProductsOther');
    console.log('========================================');
    console.log('🔗 API URL:', apiUrl);
    console.log('📤 Query Parameters:');
    console.log('   - lang:', reqData.lang);
    console.log('   - product_type:', reqData.product_type);
    console.log('   - filters:', reqData?.brands);
    console.log('   - search:', reqData?.search || "");
    console.log('   - page:', reqData.page);
    console.log('   - sort_filter:', reqData.sort_filter);
    console.log('🔑 Has Token:', !!token);
    console.log('========================================');
    
    const response: any = await GetApi(apiUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    
    console.log('📥 API Service Response Received');
    console.log('   - Status:', response?.status);
    console.log('   - Has Data:', !!response?.data);
    if (response?.data) {
      console.log('   - Products Count:', response?.data?.products?.length || 0);
      console.log('   - Total Records:', response?.data?.total_records || 0);
    }
    console.log('========================================');
    
    return response;
  } catch (error: any) {
    console.error('========================================');
    console.error('❌ API SERVICE ERROR - getProductsOther');
    console.error('========================================');
    console.error('Error:', error);
    console.error('Error Message:', error?.message);
    console.error('Error Response:', error?.response);
    console.error('Error Data:', error?.data);
    console.error('========================================');
    return error.response ? error.response.data : error.data;
  }
};

export const getTimeSlots = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${GET_TIME_SLOTS}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};



export const checkTimeSlot = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(`${BASE_URL}${CHECK_TIME_SLOTS}?lang=${lang}`, data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const checkoutReview = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${CHECKOUT_REVIEW}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};


export const updateaAdressstatusAction = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${UPDATEAADRESS}`, data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};



export const placeOrder = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${ORDER_PLACE}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const orderList = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${ORDER_LIST}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};



export const myOrderList = async (lang: any, plateId: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    console.log('token==>', token);

    const response: any = await GetApi(`${BASE_URL}${MyOrderList}?lang=${lang}&reg_no=${plateId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const myGlobalList = async (lang: any, search: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${MyGlobalList}?lang=${lang}&search=${search}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const orderDetails = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${ORDER_DETAILS}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const cancelOrder = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${CANCEL_ORDER}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getBranches = async (reqData: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${GET_BRANCHES}?lang=${reqData.lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

// export const updateProfile = async (data: FormData) => {
//   console.log('formData==>',data);
//   try {
//     const token = await getPreferences(PREF_TOKEN);
//     const response: any = await PostApi(`${BASE_URL}${UPDATE_PROFILE}`, data, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     return response;
//   } catch (error: any) {
//     return error.response ? error.response.data : error.data;
//   }
// };

export const updateProfile = async (data: FormData) => {
  try {
    const token = await getPreferences(PREF_TOKEN);


    const response = await axios.post(`${BASE_URL}${UPDATE_PROFILE}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
};

export const addAddress = async (data: FormData, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(`${BASE_URL}${ADD_ADDRESS}?lang=${lang}`, data,
      // {
      //   headers: {
      //     Authorization: `Bearer ${token}`,
      //     "Content-Type": "multipart/form-data",
      //   },
      // }
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const updateAddress = async (data: FormData, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${EDIT_ADDRESS}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const deleteAddress = async (formData: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await DeleteApi(
      `${BASE_URL}${DELETE_ADDRESS}?lang=${lang}&address_id=${formData?.address_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const contactUs = async (data: {}) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(`${BASE_URL}${CONTACT_US}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const cartAction = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(`${BASE_URL}${CART_ADD_UPDATE}?lang=${lang}`, data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};



export const applyCoupon = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${APPLY_COUPON}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const couponList = async (lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${COUPON_LIST}?lang=${lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const appOtpApi = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${CHANGE_MOBILE_NO}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const verifyNewNumberApi = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${VERIFY_NEW_MOBILE_NO}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};
export const redeemPoints = async (data: any, lang: any) => {
  console.log(data);

  try {
    const token = await getPreferences(PREF_TOKEN);
    console.log(token, 'token');

    const response: any = await PostApi(
      `${BASE_URL}${'redeem-points'}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const redeemHistoryData = async (lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${My_Gift}??lang=${lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log('Gift list:- ', JSON.stringify(response))
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const walletHistoryApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${WALLET_HISTORY}??lang=${data?.lang}&type=${data?.type}&page=${data?.page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};
export const LoyalityDetails = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${'loyality-program'}??lang=${data?.lang}&user_id=${data?.user_id}&points=${data?.points}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};
export const getHistoryDataView = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${'membership-discount-detail'}??lang=${data?.lang}&membership_category_id=${data?.membership_category_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};
export const MembershipData = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${'membership-discount'}??lang=${data?.lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};
export const getGiftRedeem = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${'loyality-program-gift'}??lang=${data?.lang}&user_id=${data?.user_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const updateFingureSignatureApi = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${UPDATE_F_SIGNATURE}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const loginFingureSignatureApi = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${LOGIN_F_SIGNATURE}?lang=${lang}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const trackOrderApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${TRACK_ORDER}?lang=${data?.lang}&order_id=${data?.order_id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};
//http://albabtainauto.com:4001/api/chat/list?from_user=12&to_user=22
export const getChatListApi = async (data: any) => {
  try {
    // const token = await getPreferences(PREF_TOKEN);

    const response: any = await GetApi(`${GET_CHAT_LIST}?user_id=${data?.id}`, {
      headers: {
        //  "Content-Type": "application/json",
      },
    });
    //  debugger;
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getCurrentChatApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${GET_CURRENT_CHAT}?lang=${data?.lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getNewUserPromotionApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${PROMOTION_FOR_NEW_USER}?lang=${data?.lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log('Promotion data:- ', JSON.stringify(response));

    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getNotificationApi = async (data: any, page: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${NOTIFICATIONS}?lang=${data?.lang}&page=${page}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const stepTrackerApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${step_tracker(data?.lang, data?.order_id)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};


export const notifyStatusAction = async (data: any, lang: any) => {
  console.log('`${BASE_URL}${notify_submit(lang)}`==>', `${BASE_URL}${notify_submit(lang)}`);

  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(`${BASE_URL}${notify_submit(lang)}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};

export const submitRatingApi = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${rating_submit(lang)}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};

export const getPromoDataApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(`${BASE_URL}${promo_data(data?.lang)}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};
export const getGiftDataApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${GIFT_CARD}?lang=${data?.lang}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};

export const getServicesApi = async (data: any, lang: any) => {
  try {
    console.log(`${BASE_URL}${serviceslist(lang)}`, '`${BASE_URL}${serviceslist(lang)}`')
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${serviceslist(lang)}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};

// export const submitAttachForm = async (data: FormData) => {
//   try {
//     const token = await getPreferences(PREF_TOKEN);
//     const response: any = await PostApi(`${BASE_URL}${ATTACH_IMAGE}`, data, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     return response;
//   } catch (error: any) {
//     return error.response ? error.response.data : error.data;
//   }
// };

export const submitAttachForm = async (data: FormData) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response = await axios.post(`${BASE_URL}${ATTACH_IMAGE}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
};

// export const uploadImageForChat = async (data: FormData) => {
//   try {
//     console.log(`${uploadImageChat}`)
//     const token = await getPreferences(PREF_TOKEN);
//     const response: any = await PostApi(`${uploadImageChat}`, data, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });
//     console.log('response-upload-->',response)
//     return response;
//   } catch (error: any) {
//     return error.response ? error.response.data : error.data;
//   }
// };

export const uploadImageForChat = async (data: FormData) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response = await axios.post(`${uploadImageChat}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    return error.response.data;
  }
};
export const accountDeletionApi = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(
      `${BASE_URL}${accountDelete}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};


export const rescheduleAction = async (data: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await PostApi(`${BASE_URL}${reschedule}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};


export const addVehicleAction = async (data: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);

    const response: any = await PostApi(`${BASE_URL}${ADD_VEHICLE}?lang=${lang}`, data,
      {
        headers: {
          Authorization: `Bearer ${token}`
        },
      }
    );
    return response;
  } catch (error: any) {
    return error.response ? error.response.data : error.data;
  }
};

export const getVehicleListAction = async (lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(`${BASE_URL}${vehiclesList}?lang=${lang}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};


export const deleteVehicleAction = async (id: any, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(`${BASE_URL}${deleteVehicle}?lang=${lang}&vehicle_id=${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response;
  } catch (error: any) {
    console.log(error);
    return error.response ? error.response.data : error.data;
  }
};

export const sendGiftAction = async (data: {}, lang: any) => {
  try {
    const token = await getPreferences(PREF_TOKEN);

    const response: any = await PostApi(`${BASE_URL}${Send_Gift}?lang=${lang}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    console.log('Send Gift Payload:-', data, token)
    console.log('Send Gift api response:-', response)
    return response;
  } catch (error: any) {
    return error.response.data;
  }
};