import {
  combineReducers,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { Endpoints, BASE_URL, encrypt_decryptKey } from "../../services/apiConstant";
import {
  PostApi,
  DeleteApi,
  PatchApi,
  GetApi,
  formPatchApi,
} from "../../services/RpcHelper";
import { PREF_TOKEN, getPreferences } from "../../utils/PreferencesManager";
import { decryptBody } from "../../helpers/AncryptDecrpt";
const { GET_USER_PROFILE, GET_ADDRESSES } = Endpoints;

/************************************* Get User Profile *************************************/
export const getUserProfile = createAsyncThunk("userProfile/getUserProfile",
  async (newToken: any) => {    
    let token = "";
    if (newToken == "" || newToken == null) {
      token = await getPreferences(PREF_TOKEN);
    } else {
      token = newToken;
    }
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(`${BASE_URL}${GET_USER_PROFILE}`,
      config
    );
    
    // Check if response has encrypted data before decrypting
    let decryptedResult;
    if (response.data?.encryptedData?.encrypted && response.data?.encryptedData?.iv) {
      decryptedResult = decryptBody(response.data.encryptedData.encrypted, encrypt_decryptKey, response.data.encryptedData.iv);
    } else {
      // If not encrypted, use data directly
      decryptedResult = response.data;
    }
    
    // console.log('decryptedResult==>',decryptedResult);
    // console.log("selected account data", decryptedResult);
    let data = [];
    if (response && response.status == true) {
      data = await decryptedResult;
    }
    return data;
  }
);

/************************************* Get User Addresses *************************************/
export const getAddresses = createAsyncThunk("user/getAddresses",async (lang: any) => {
    let token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };    
    const response: any = await GetApi(`${BASE_URL}${GET_ADDRESSES}?lang=${lang}`,config);
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

const getUserProfileSlice = createSlice({
  name: "userProfile",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getUserProfile.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getUserProfile.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getUserProfile.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_USER_PROFILE_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getAddressesSlice = createSlice({
  name: "addresses",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAddresses.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getAddresses.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getAddresses.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_ADDRESSES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const AccountReducer = combineReducers({
  userProfile: getUserProfileSlice?.reducer,
  addresses: getAddressesSlice?.reducer,
});

export default AccountReducer;
