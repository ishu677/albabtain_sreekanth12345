import {
  combineReducers,
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";
import { Endpoints, BASE_URL } from "../../services/apiConstant";
import {
  PostApi,
  DeleteApi,
  PatchApi,
  GetApi,
  formPatchApi,
} from "../../services/RpcHelper";
import { PREF_TOKEN, getPreferences } from "../../utils/PreferencesManager";
import { Card } from "react-native-paper";

const {
  GET_CITIES,
  GET_STATES,
  GET_STATES_REGISTER,
  GET_CITY_REGISTER,
  VEHICLE_TYPES,
  GET_CATEGORIES,
  GET_SERVICES,
  APP_INFO,
  TYRE_WIDTH,
  MAKE,
  PAGE_DATA,
  GET_USER_PROFILE,
  CART,
  GET_CANCEL_REASONS,
  contactusServices
} = Endpoints;

/************************************* Get Cities ***********************************/
export const getCities: any = createAsyncThunk("getCities", async (lang: string) => {
  const response: any = await GetApi(`${BASE_URL}${GET_CITIES}?lang=${lang}`, "");

  let data = [];
  if (response && response.status == true) {
    data = await response?.data;
  }
  return data;
});

/************************************* Get States ***********************************/
export const getStates: any = createAsyncThunk("getStates", async (lang: string) => {
  const token = await getPreferences(PREF_TOKEN);
  const config: any = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {},
  };
  const response: any = await GetApi(`${BASE_URL}${GET_STATES}?lang=${lang}`, config);
  let data = [];
  if (response && response.status == true) {
    data = await response?.data;
  }
  return data;
}
);

/************************************* getStatesRegister ***********************************/
export const getStatesRegister: any = createAsyncThunk("getStatesRegister", async (lang: string) => {
  console.log('check==>',lang);
  const token = await getPreferences(PREF_TOKEN);
  const config: any = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {},
  };
  const response: any = await GetApi(`${BASE_URL}${GET_STATES_REGISTER}?lang=${lang}`, config);
  let data = [];
  if (response && response.status == true) {
    data = await response?.data;
  }
  return data;
}
);

/************************************* getCityRegister ***********************************/
export const getCityRegister: any = createAsyncThunk("getCityRegister", async (id: any, lng: any) => {
  // console.log('check==>',`${BASE_URL}${GET_CITY_REGISTER}/${id}?lang=${lng}`);
  
  const token = await getPreferences(PREF_TOKEN);
  const config: any = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {},
  };
  // `${BASE_URL}${step_tracker(data?.lang, data?.order_id)}`,
  const response: any = await GetApi(`${BASE_URL}${GET_CITY_REGISTER}/${id}?lang=${lng}`, config);
  let data = [];
  if (response && response.status == true) {
    data = await response?.data;
  }
  return data;
}
);



export const getCityRegisters = async (reqData:any) => {
  // console.log('check==>',`${BASE_URL}${GET_CITY_REGISTER}/${reqData?.state_id}?lang=${reqData?.lang}`);
  try {
    const token = await getPreferences(PREF_TOKEN);
    const response: any = await GetApi(
      `${BASE_URL}${GET_CITY_REGISTER}/${reqData?.state_id}?lang=${reqData?.lang}`,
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
/************************************* Get Vehicle Types ***********************************/
export const getVehicleTypes: any = createAsyncThunk("getVehicleTypes",async (lang: string) => {  
    const response: any = await GetApi(`${BASE_URL}${VEHICLE_TYPES}?lang=${lang}`, "");
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Categories ***********************************/
export const getCategories: any = createAsyncThunk(
  "categories/getCategories",
  async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(`${BASE_URL}${GET_CATEGORIES}?lang=${lang}`,
      config
    );
    console.log('response==>',response);
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Services ***********************************/
export const getServices: any = createAsyncThunk(
  "services/getServices", async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(
      `${BASE_URL}${GET_SERVICES}?lang=${lang}`,
      config
    );
    console.log('res==>',response.data);
    
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

export const getContactServices: any = createAsyncThunk(
  "services/getContactServices",
  async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    console.log('contactServiceApi--->', `${BASE_URL}${contactusServices}?lang=${lang}`)
    const response: any = await GetApi(
      `${BASE_URL}${contactusServices}?lang=${lang}`,
      config
    );
    let data = [];
    if (response && response.status == true) {
      console.log('contactServiceResponse-', response);
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get App Info ***********************************/
export const getAppInfo: any = createAsyncThunk(
  "appInfo/getAppInfo",
  async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    console.log('token====>',token);
    
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };

    const response: any = await GetApi(
      `${BASE_URL}${APP_INFO}?lang=${lang}`,
      config
    );
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Tyre Width ***********************************/
export const getTyreWidth: any = createAsyncThunk(
  "tyreWidth/getTyreWidth",
  async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(
      `${BASE_URL}${TYRE_WIDTH}?lang=${lang}`,
      config
    );
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Make ***********************************/
export const getMake: any = createAsyncThunk(
  "make/getMake",
  async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(`${BASE_URL}${MAKE}?lang=${lang}`,config);    
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Page Data ***********************************/
export const getPageData1: any = createAsyncThunk(
  "pageData/getPageData",
  async (reqData: any) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(
      `${BASE_URL}${PAGE_DATA}?lang=${reqData.lang}&page_name=${reqData.page_name}`,
      config
    );
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Cart ***********************************/
export const getCartList: any = createAsyncThunk("cart/cartList",
 async (postData: any) => {
    const token = await getPreferences(PREF_TOKEN);
    const listBody ={
      lang:postData
    }    
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await PostApi(`${BASE_URL}${CART}?lang=${postData}`,listBody,config);


    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

/************************************* Get Cancel Reasons ***********************************/
export const getCancelReasons: any = createAsyncThunk(
  "orders/getCancelReasons",
  async (lang: string) => {
    const token = await getPreferences(PREF_TOKEN);
    const config: any = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params: {},
    };
    const response: any = await GetApi(
      `${BASE_URL}${GET_CANCEL_REASONS}?lang=${lang}`,
      config
    );
    let data = [];
    if (response && response.status == true) {
      data = await response?.data;
    }
    return data;
  }
);

const getStatesSlice = createSlice({
  name: "states",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getStates.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getStates.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getStates.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_STATES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});



const getStatesRegisterSlice = createSlice({
  name: "statesRegister",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getStatesRegister.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getStatesRegister.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getStatesRegister.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_STATES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});


const getCityRegisterSlice = createSlice({
  name: "cityRegister",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCityRegister.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getCityRegister.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getCityRegister.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_STATES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
})

const getCitiesSlice = createSlice({
  name: "cities",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCities.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getCities.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getCities.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_CITIES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getVehicleTypesSlice = createSlice({
  name: "vehicleTypes",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getVehicleTypes.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getVehicleTypes.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getVehicleTypes.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_VEHICLE_TYPES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getCategoriesSlice = createSlice({
  name: "categories",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCategories.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getCategories.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getCategories.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_CATEGORIES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getServicesSlice = createSlice({
  name: "services",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getServices.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getServices.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getServices.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_SERVICES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getContactServicesSlice = createSlice({
  name: "servicescontact",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getContactServices.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getContactServices.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getContactServices.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_SERVICES_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getAppInfoSlice = createSlice({
  name: "appInfo",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getAppInfo.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getAppInfo.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getAppInfo.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_APP_INFO_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getTyreWidthSlice = createSlice({
  name: "tyreWidth",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getTyreWidth.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getTyreWidth.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getTyreWidth.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_TYRE_WIDTH_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getMakeSlice = createSlice({
  name: "make",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getMake.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getMake.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getMake.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_MAKE_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getPageDataSlice = createSlice({
  name: "pageData",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getPageData1.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getPageData1.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getPageData1.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_PAGE_DATA_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getCartListSlice = createSlice({
  name: "cartList",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCartList.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getCartList.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getCartList.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_CART_LIST_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const getCancelReasonsSlice = createSlice({
  name: "tyreHeight",
  initialState: {
    data: [],
    isLoading: false,
    error: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCancelReasons.pending, (state) => {
      state.isLoading = true;
      state.error = "";
    });
    builder.addCase(getCancelReasons.fulfilled, (state, action) => {
      state.isLoading = false;
      state.data = action.payload;
      state.error = "";
    });
    builder.addCase(getCancelReasons.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action?.error?.message ? action?.error?.message : "";
    });
    builder.addCase("CLEAR_CANCEL_REASONS_SLICE", (state, action) => {
      state.isLoading = false;
      state.data = [];
    });
  },
});

const CommonReducer = combineReducers({
  states: getStatesSlice?.reducer,
  statesRegister: getStatesRegisterSlice?.reducer,
  cityRegister: getCityRegisterSlice?.reducer,
  cities: getCitiesSlice?.reducer,
  vehicleTypes: getVehicleTypesSlice?.reducer,
  categories: getCategoriesSlice?.reducer,
  services: getServicesSlice?.reducer,
  contactServices: getContactServicesSlice?.reducer,
  appInfo: getAppInfoSlice?.reducer,
  tyreWidth: getTyreWidthSlice?.reducer,
  make: getMakeSlice?.reducer,
  pageData: getPageDataSlice?.reducer,
  cartList: getCartListSlice?.reducer,
  cancelReasons: getCancelReasonsSlice?.reducer,
});

export default CommonReducer;
